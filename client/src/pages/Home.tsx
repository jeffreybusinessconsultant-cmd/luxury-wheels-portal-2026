import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { SectionHeading } from "@/components/SectionHeading";
import { CarCard } from "@/components/CarCard";
import { useCars } from "@/hooks/use-cars";
import { Link } from "wouter";
import { motion } from "framer-motion";
import { ArrowRight, Star, Shield, Clock, MapPin } from "lucide-react";

export default function Home() {
  const { data: cars, isLoading } = useCars();

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />
      
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          {/* Hero luxury car dark cinematic shot */}
          <img 
            src="https://images.unsplash.com/photo-1617788138017-80ad40651399?q=80&w=2070&auto=format&fit=crop"
            alt="Luxury Car Background" 
            className="w-full h-full object-cover opacity-50 scale-105 animate-[pulse_10s_ease-in-out_infinite_alternate]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-transparent" />
        </div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <h1 className="font-heading text-5xl md:text-7xl lg:text-8xl text-white mb-6 leading-tight">
              Drive Luxury <br />
              <span className="text-gradient-gold">Without Ownership</span>
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-10 font-light tracking-wide">
              Experience the prestige of the world's finest vehicles with our exclusive 
              fractional membership model.
            </p>
            
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link href="/fleet">
                <button className="px-8 py-4 bg-primary text-primary-foreground font-semibold uppercase tracking-widest hover:bg-white hover:text-black transition-all duration-300 min-w-[180px]">
                  Explore Fleet
                </button>
              </Link>
              <Link href="/membership">
                <button className="px-8 py-4 border border-white/20 text-white font-semibold uppercase tracking-widest hover:border-primary hover:text-primary transition-all duration-300 min-w-[180px]">
                  Membership
                </button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 border-y border-white/5 bg-secondary/30">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-2 md:grid-cols-4 gap-8">
          {[
            { label: "Luxury Cars", value: "10+" },
            { label: "Elite Members", value: "90+" },
            { label: "Exclusive Events", value: "14" },
            { label: "Years Excellence", value: "5" },
          ].map((stat, i) => (
            <div key={i} className="text-center">
              <h3 className="font-heading text-4xl md:text-5xl text-primary mb-2">{stat.value}</h3>
              <p className="text-xs uppercase tracking-widest text-muted-foreground">{stat.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* About Teaser */}
      <section className="py-24 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <SectionHeading 
                align="left"
                subtitle="About Us"
                title="Redefining Luxury Mobility for a Smarter Future"
              />
              <p className="text-muted-foreground leading-relaxed mb-6">
                We redefine luxury car ownership with an exclusive fractional membership model. 
                Enjoy premium vehicles without the high costs, maintenance, or depreciation worries. 
                Join our elite club and experience the thrill of driving luxury cars on your terms.
              </p>
              <p className="text-muted-foreground leading-relaxed mb-8">
                Whether for a special occasion, a business trip, or simply the joy of the drive, 
                Prive Wheels puts the keys to the extraordinary in your hands.
              </p>
              <Link href="/membership">
                <button className="flex items-center space-x-2 text-primary uppercase tracking-widest text-sm font-semibold hover:text-white transition-colors group">
                  <span>Learn More</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </button>
              </Link>
            </motion.div>
            
            <div className="relative">
              <div className="absolute -inset-4 border border-primary/20 z-0 translate-x-4 translate-y-4" />
              {/* Luxury car interior detail shot */}
              <img 
                src="https://images.unsplash.com/photo-1563720223185-11003d516935?q=80&w=2070&auto=format&fit=crop" 
                alt="Luxury Interior" 
                className="relative z-10 w-full h-auto shadow-2xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Fleet Showcase */}
      <section className="py-24 bg-secondary/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading 
            subtitle="Our Fleet"
            title="Experience Excellence"
          />
          
          {isLoading ? (
            <div className="flex justify-center items-center h-64">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary" />
            </div>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {cars?.slice(0, 3).map((car) => (
                <CarCard key={car.id} car={car} />
              ))}
            </div>
          )}
          
          <div className="text-center mt-12">
            <Link href="/fleet">
              <button className="px-8 py-3 border border-white/10 hover:border-primary text-white hover:text-primary transition-all duration-300 uppercase tracking-widest text-sm font-semibold">
                View Full Fleet
              </button>
            </Link>
          </div>
        </div>
      </section>

      {/* Features / Benefits */}
      <section className="py-24 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-8">
            <div className="p-8 border border-white/5 hover:border-primary/30 transition-colors bg-secondary/10 group">
              <Shield className="w-10 h-10 text-primary mb-6 group-hover:scale-110 transition-transform" />
              <h3 className="font-heading text-xl text-white mb-3">Premium Insurance</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                Comprehensive coverage included with every booking for your complete peace of mind.
              </p>
            </div>
            <div className="p-8 border border-white/5 hover:border-primary/30 transition-colors bg-secondary/10 group">
              <Clock className="w-10 h-10 text-primary mb-6 group-hover:scale-110 transition-transform" />
              <h3 className="font-heading text-xl text-white mb-3">24/7 Concierge</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                Our dedicated team is available around the clock to assist with your every need.
              </p>
            </div>
            <div className="p-8 border border-white/5 hover:border-primary/30 transition-colors bg-secondary/10 group">
              <MapPin className="w-10 h-10 text-primary mb-6 group-hover:scale-110 transition-transform" />
              <h3 className="font-heading text-xl text-white mb-3">Doorstep Delivery</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                We deliver your chosen vehicle directly to your home, office, or hotel.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="py-20 bg-primary text-primary-foreground relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-10" />
        <div className="max-w-4xl mx-auto px-4 text-center relative z-10">
          <h2 className="font-heading text-3xl md:text-4xl font-bold mb-6">
            Ready to Elevate Your Drive?
          </h2>
          <p className="text-lg opacity-90 mb-8 max-w-2xl mx-auto">
            Join the exclusive club of Prive Wheels members and access the world's most desirable fleet.
          </p>
          <Link href="/membership">
            <button className="px-8 py-3 bg-background text-white hover:bg-white hover:text-black transition-colors uppercase tracking-widest text-sm font-bold">
              Become a Member
            </button>
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  );
}
