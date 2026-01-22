export default function Footer() {
  return (
    <footer className="relative py-16 border-t border-border/30">
      <div className="container px-4">
        <div className="max-w-4xl mx-auto">
          {/* Logo / Brand */}
          <div className="text-center mb-12">
            <h3 className="font-display text-3xl text-gradient-gold tracking-wide">
              JINGUCHA
            </h3>
            <p className="text-xs tracking-[0.3em] text-muted-foreground uppercase font-body mt-2">
              Maison de Parfum
            </p>
          </div>

          {/* Links */}
          <div className="flex flex-wrap justify-center gap-8 mb-12">
            {['Collections', 'Our Story', 'Boutiques', 'Contact'].map((link) => (
              <a 
                key={link}
                href="#"
                className="text-sm text-muted-foreground hover:text-cream transition-colors font-body tracking-wide"
              >
                {link}
              </a>
            ))}
          </div>

          {/* Social links placeholder */}
          <div className="flex justify-center gap-6 mb-12">
            {['Instagram', 'Pinterest', 'WeChat'].map((social) => (
              <a 
                key={social}
                href="#"
                className="text-xs text-muted-foreground hover:text-primary transition-colors font-body tracking-widest uppercase"
              >
                {social}
              </a>
            ))}
          </div>

          {/* Copyright */}
          <div className="text-center">
            <p className="text-xs text-muted-foreground font-body">
              © {new Date().getFullYear()} Jingucha. All rights reserved.
            </p>
            <p className="text-xs text-muted-foreground/60 font-body mt-2">
              Crafted with passion for the art of perfumery
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}