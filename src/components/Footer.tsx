const Footer = () => (
  <footer className="border-t border-border py-6">
    <div className="container mx-auto px-4">
      <div className="flex flex-col md:flex-row items-center justify-between gap-3 text-sm text-muted-foreground">
        <p className="font-display text-foreground">Forneria da Vila</p>
        <div className="flex items-center gap-4">
          <a href="https://instagram.com/forneriadavila" target="_blank" rel="noopener noreferrer" className="hover:text-foreground transition-colors">Instagram</a>
          <a href="https://wa.me/5511999999999" target="_blank" rel="noopener noreferrer" className="hover:text-foreground transition-colors">WhatsApp</a>
        </div>
        <p>© {new Date().getFullYear()}</p>
      </div>
    </div>
  </footer>
);

export default Footer;
