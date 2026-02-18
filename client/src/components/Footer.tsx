import { Link } from "wouter";

export function Footer() {
  return (
    <footer className="bg-secondary pt-20 pb-10 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          <div className="space-y-4">
            <Link href="/" className="font-heading text-2xl font-bold tracking-wider text-gradient-gold block mb-6">
              PRIVE WHEELS
            </Link>
            <p className="text-muted-foreground text-sm leading-relaxed">
              Redefining luxury mobility with an exclusive fleet of premium vehicles. 
              Experience the thrill of driving without the burdens of ownership.
            </p>
          </div>
          
          <div>
            <h4 className="font-heading text-lg mb-6 text-white">Explore</h4>
            <ul className="space-y-3 text-sm text-muted-foreground">
              <li><Link href="/" className="hover:text-primary transition-colors">Home</Link></li>
              <li><Link href="/fleet" className="hover:text-primary transition-colors">Our Fleet</Link></li>
              <li><Link href="/membership" className="hover:text-primary transition-colors">Membership</Link></li>
              <li><Link href="/contact" className="hover:text-primary transition-colors">Contact</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-heading text-lg mb-6 text-white">Contact</h4>
            <ul className="space-y-3 text-sm text-muted-foreground">
              <li>Level 10, DLF Cyber City, Tower B, Phase III, Gurgaon, Haryana 122002, India</li>
              <li>concierge@privewheels.in</li>
              <li>+91 98765 43210</li>
            </ul>
          </div>

          <div>
            <h4 className="font-heading text-lg mb-6 text-white">Newsletter</h4>
            <div className="flex flex-col space-y-4">
              <input 
                type="email" 
                placeholder="Enter your email" 
                className="bg-white/5 border border-white/10 px-4 py-2 text-sm text-white placeholder:text-muted-foreground focus:outline-none focus:border-primary transition-colors"
              />
              <button className="px-6 py-2 bg-white/10 text-white text-sm font-semibold uppercase tracking-widest hover:bg-primary hover:text-primary-foreground transition-all duration-300">
                Subscribe
              </button>
            </div>
          </div>
        </div>
        
        <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row justify-between items-center text-xs text-muted-foreground">
          <p>© {new Date().getFullYear()} Prive Wheels. All rights reserved.</p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
