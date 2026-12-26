# Datadog and SonarQube setup

Both are already wired into the code and stay off until you add your own keys.
Never write a real key into this file or any other file in git.

| Tool | What it does | Cost |
|---|---|---|
| SonarQube Cloud | Checks the code for bugs and security problems on every push | Free for public repositories |
| Datadog Logs | Records blocked requests, failed logins and errors in the API | Paid after the trial; check current pricing |
| Datadog RUM | Records browser errors and page speed | Paid after the trial; check current pricing |

---

## 1. SonarQube Cloud

1. Open <https://sonarcloud.io> and sign in with GitHub.
2. Press **+** → **Analyze new project** and choose `KrinaKhunt`.
3. In the project: **Administration → Analysis Method** → turn **Automatic Analysis** off.
4. **My Account → Security** → generate a token and copy it.
5. On GitHub: repository → **Settings → Secrets and variables → Actions → New repository secret**.
   Name `SONAR_TOKEN`, value: the token.
6. Compare the **Organization Key** and **Project Key** shown in SonarQube (project → Information)
   with `sonar-project.properties`. Change the file if they differ.
7. On GitHub: **Actions → SonarQube → Re-run all jobs**, or push any commit.

**Check it works:** the run is green, its scan step is not skipped, and results appear on sonarcloud.io.

| Problem | Fix |
|---|---|
| Scan step is skipped | `SONAR_TOKEN` is missing or misspelt |
| "You are running CI analysis while Automatic Analysis is enabled" | Do step 3 |
| "Project not found" | Do step 6 |

---

## 2. Datadog for the API (server side)

Do this one first: it is the security part.

1. Create an account at <https://www.datadoghq.com>. Note your **site**, shown by the address you log in at:

   | You log in at | `DATADOG_SITE` |
   |---|---|
   | app.datadoghq.com | `datadoghq.com` |
   | us3.datadoghq.com | `us3.datadoghq.com` |
   | us5.datadoghq.com | `us5.datadoghq.com` |
   | app.datadoghq.eu | `datadoghq.eu` |
   | ap1.datadoghq.com | `ap1.datadoghq.com` |

2. **Organization Settings → API Keys → New Key**. Copy it.
3. Cloudflare → your Worker → **Settings → Variables and Secrets** → add, both with type **Secret**:
   - `DATADOG_API_KEY`
   - `DATADOG_SITE`
4. In Datadog open **Logs** and search `service:krinakhunt-api`.

**Test it:** open `https://krinakhunt.in/stats` and type a wrong password. Within a few minutes you should
see `Statistics login failed`.

### What is logged

| Message | Meaning |
|---|---|
| `Statistics login failed` / `rate limited` | Someone is guessing the `/stats` password |
| `Turnstile failed: …` | A contact form request did not pass the bot check |
| `Contact check refused: …` / `Tracking refused: …` | Foreign origin, wrong method, too large or too many requests |
| `Turnstile secret is not set` | Setup is incomplete |
| `Statistics write failed` | The statistics database had an error |

IP addresses, message text, tokens and passwords are not sent.

### Suggested alert

**Monitors → New Monitor → Logs**, query `service:krinakhunt-api "Statistics login failed"`,
alert when there are more than 10 in 5 minutes, and notify your email.

---

## 3. Datadog for the browser (optional)

1. In Datadog: **Digital Experience → Add an application → JavaScript**.
2. Copy the **Client Token** and **Application ID**.
3. Cloudflare → your Worker → **Settings → Build → Variables and secrets** (the *build* section):
   - `NEXT_PUBLIC_DATADOG_CLIENT_TOKEN`
   - `NEXT_PUBLIC_DATADOG_APPLICATION_ID`
   - `NEXT_PUBLIC_DATADOG_SITE`
4. Deploy again. These values are built into the pages.
5. Open the site, press **Accept** on the cookie banner and click around.

The client token and application ID are public by design. The **API key** from section 2 is not:
never give it a `NEXT_PUBLIC_` name. Visitors who do not accept cookies are not recorded.

---

## Other security settings (Cloudflare dashboard)

- **Security → Bots → Bot Fight Mode**: blocks common bots. Test the site afterwards.
- **SSL/TLS → Edge Certificates → Always Use HTTPS**: on.
- Turn on two-factor sign-in for Cloudflare, GitHub and Datadog.
