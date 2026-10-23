const Footer = () => (
  <footer className="border-t">
    <div className="mx-auto flex max-w-6xl flex-wrap justify-between gap-x-8 gap-y-2 px-4 py-8 text-muted-foreground sm:px-6">
      <p>ZipLinks, a link shortener with country routing.</p>
      <p>
        Built by{" "}
        <a
          href="https://github.com/ragav2005"
          className="font-semibold text-link underline underline-offset-4"
          target="_blank"
          rel="noopener noreferrer"
        >
          ragav2005
        </a>
      </p>
    </div>
  </footer>
);

export default Footer;
