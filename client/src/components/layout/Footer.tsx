import { Instagram, Twitter, ShieldCheck } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-background border-t border-border/30 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12 text-center md:text-left">
          
          {/* Brand */}
          <div className="space-y-4 flex flex-col items-center md:items-start">
            <h3 className="font-serif text-2xl tracking-widest text-foreground">AURA</h3>
            <p className="text-muted-foreground font-light text-sm max-w-xs">
              Curated luxury for the modern connoisseur. Explore your desires with complete confidence and discretion.
            </p>
          </div>

          {/* Links */}
          <div className="space-y-4">
            <h4 className="font-sans text-sm tracking-widest text-foreground uppercase mb-6">Client Care</h4>
            <ul className="space-y-3">
              <li><a href="#" className="text-muted-foreground hover:text-primary text-sm transition-colors">Contact Us</a></li>
              <li><a href="#" className="text-muted-foreground hover:text-primary text-sm transition-colors">Shipping & Returns</a></li>
              <li><a href="#" className="text-muted-foreground hover:text-primary text-sm transition-colors">FAQ</a></li>
              <li><a href="#" className="text-muted-foreground hover:text-primary text-sm transition-colors">Privacy Policy</a></li>
            </ul>
          </div>

          {/* Guarantee & Socials */}
          <div className="space-y-6 flex flex-col items-center md:items-start">
            <div className="flex items-center space-x-3 bg-card px-5 py-3 rounded-sm border border-border/50 shadow-sm">
              <ShieldCheck className="w-5 h-5 text-primary" />
              <span className="font-serif text-lg text-foreground">Discreet Shipping Guaranteed</span>
            </div>
            
            <div className="pt-4">
              <h4 className="font-sans text-xs tracking-widest text-muted-foreground uppercase mb-4">Follow Us</h4>
              <div className="flex space-x-4">
                <a href="#" className="w-10 h-10 rounded-full border border-border flex items-center justify-center text-foreground hover:bg-primary hover:text-primary-foreground hover:border-primary transition-all duration-300">
                  <Instagram className="w-4 h-4" />
                </a>
                <a href="#" className="w-10 h-10 rounded-full border border-border flex items-center justify-center text-foreground hover:bg-primary hover:text-primary-foreground hover:border-primary transition-all duration-300">
                  <Twitter className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-border/30 flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0 text-xs text-muted-foreground font-light">
          <p>&copy; {new Date().getFullYear()} Aura Luxury Novelties. All rights reserved.</p>
          <div className="flex space-x-6">
            <a href="#" className="hover:text-foreground transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-foreground transition-colors">Privacy Policy</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
