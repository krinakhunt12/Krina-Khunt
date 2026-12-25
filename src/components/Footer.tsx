import BackToTop from './BackToTop';

const Footer = () => (
  <footer className="mt-24 border-t border-line bg-card">
    <div className="wrap flex flex-col gap-4 py-8 text-sm sm:flex-row sm:items-center sm:justify-between">
      <p>© {new Date().getFullYear()} Krina Khunt</p>
      <div className="flex gap-5 font-semibold">
        <a href="https://github.com/krinakhunt12" target="_blank" rel="noopener noreferrer">GitHub</a>
        <a href="https://www.linkedin.com/in/krinakhunt" target="_blank" rel="noopener noreferrer">LinkedIn</a>
        <a href="mailto:krinakhunt12@gmail.com">Email</a>
        <BackToTop />
      </div>
    </div>
  </footer>
);

export default Footer;
