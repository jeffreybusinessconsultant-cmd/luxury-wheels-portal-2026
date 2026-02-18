import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { SectionHeading } from "@/components/SectionHeading";
import { motion } from "framer-motion";
import { Shield, Clock, Zap, Recycle, Gps } from "lucide-react";

export default function About() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />
      
      {/* Hero Section */}
      <section className="pt-32 pb-20 bg-secondary/20">
        <div className="max-w-7xl mx-auto px-4">
          <SectionHeading 
            subtitle="Our Story"
            title="Redefining Luxury Mobility"
          />
          <div className="max-w-3xl mx-auto text-center">
            <p className="text-lg text-muted-foreground leading-relaxed">
              We make luxury car ownership hassle-free with Fractional Car Sharing, 
              allowing members to drive premium cars like Mercedes, BMW, and Rolls-Royce 
              at a fraction of the cost.
            </p>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-16 items-center mb-24">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="font-heading text-3xl text-white mb-6">Luxury Without the Burden</h2>
              <p className="text-muted-foreground leading-relaxed mb-6">
                With no worries about maintenance, insurance, or depreciation, members enjoy 
                chauffeur-driven experiences for business, events, or leisure. Our flexible 
                membership plans offer resale options and access to multiple cars.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                We prioritize safety, sustainability, and convenience with GPS tracking, 
                24/7 assistance, and eco-friendly EV options. Join now and experience 
                luxury without the burden of ownership!
              </p>
            </motion.div>
            
            <div className="relative">
              <div className="absolute -inset-4 border border-primary/20 z-0 translate-x-4 translate-y-4" />
              <img 
                src="https://images.unsplash.com/photo-1503376780353-7e6692767b70?q=80&w=2070&auto=format&fit=crop" 
                alt="Luxury Car" 
                className="relative z-10 w-full h-auto shadow-2xl"
              />
            </div>
          </div>

          {/* How It Works Section */}
          <div className="mb-24">
            <div className="text-center mb-12">
              <h2 className="font-heading text-3xl text-primary uppercase tracking-widest mb-4">How It Works</h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                We provide innovative solutions with a client-centric approach, ensuring timely delivery 
                and exceptional quality backed by years of industry expertise.
              </p>
            </div>
            
            <div className="grid md:grid-cols-3 gap-8">
              <div className="p-8 border border-white/10 bg-secondary/10 rounded-lg">
                <div className="w-12 h-12 bg-primary/20 rounded-lg flex items-center justify-center mb-6">
                  <Shield className="text-primary w-6 h-6" />
                </div>
                <h3 className="font-heading text-xl text-white mb-4">Choose Your Membership</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Select a plan that fits your needs—whether you're looking for a basic package 
                  or an all-access premium membership. Each option is designed with unique benefits 
                  to suit your goals.
                </p>
              </div>

              <div className="p-8 border border-white/10 bg-secondary/10 rounded-lg">
                <div className="w-12 h-12 bg-primary/20 rounded-lg flex items-center justify-center mb-6">
                  <Clock className="text-primary w-6 h-6" />
                </div>
                <h3 className="font-heading text-xl text-white mb-4">Schedule Your Time</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Once you've chosen a membership, book your preferred date and time to get started. 
                  Our flexible scheduling system makes it easy to find a slot that works for you.
                </p>
              </div>

              <div className="p-8 border border-white/10 bg-secondary/10 rounded-lg">
                <div className="w-12 h-12 bg-primary/20 rounded-lg flex items-center justify-center mb-6">
                  <Zap className="text-primary w-6 h-6" />
                </div>
                <h3 className="font-heading text-xl text-white mb-4">Make the Payment</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Complete your enrollment with a secure and very simple valuable payment process. 
                  Multiple payment methods are accepted, ensuring a smooth and fast checkout.
                </p>
              </div>
            </div>
            
            <div className="mt-16 text-center">
              <img 
                src="/static/how-it-works.png" 
                alt="How it works visual" 
                className="max-w-full h-auto mx-auto rounded-xl border border-white/10 shadow-2xl"
              />
            </div>
          </div>

          {/* Features Grid */}
          <div className="grid md:grid-cols-3 gap-8 text-center">
            <div className="space-y-4">
              <div className="mx-auto w-12 h-12 flex items-center justify-center text-primary">
                <Gps className="w-8 h-8" />
              </div>
              <h4 className="font-heading text-lg text-white">GPS Tracking</h4>
              <p className="text-sm text-muted-foreground">Real-time tracking for every journey.</p>
            </div>
            <div className="space-y-4">
              <div className="mx-auto w-12 h-12 flex items-center justify-center text-primary">
                <Recycle className="w-8 h-8" />
              </div>
              <h4 className="font-heading text-lg text-white">Eco-Friendly</h4>
              <p className="text-sm text-muted-foreground">Premium EV options for a sustainable future.</p>
            </div>
            <div className="space-y-4">
              <div className="mx-auto w-12 h-12 flex items-center justify-center text-primary">
                <Star className="w-8 h-8" />
              </div>
              <h4 className="font-heading text-lg text-white">Resale Options</h4>
              <p className="text-sm text-muted-foreground">Flexible plans with membership resale value.</p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}

function Star(props: any) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
    </svg>
  )
}
