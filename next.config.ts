import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  poweredByHeader: false,
  // The VITE_* fallbacks keep the contact form working with existing hosting settings.
  env: {
    NEXT_PUBLIC_CONTACT_API: process.env.NEXT_PUBLIC_CONTACT_API ?? process.env.VITE_CONTACT_API ?? 'https://api.web3forms.com/submit',
    NEXT_PUBLIC_CONTACT_KEY: process.env.NEXT_PUBLIC_CONTACT_KEY ?? process.env.VITE_CONTACT_KEY ?? '',
  },
};

export default nextConfig;
