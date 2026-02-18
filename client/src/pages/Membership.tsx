import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { SectionHeading } from "@/components/SectionHeading";
import { useMembershipPlans } from "@/hooks/use-membership-plans";
import { Link } from "wouter";
import { Check, Star } from "lucide-react";
import { motion } from "framer-motion";

export default function Membership() {
  const { data: plans, isLoading } = useMembershipPlans();

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />
      
      {/* Header */}
      <div className="pt-32 pb-20 bg-secondary/20">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <SectionHeading 
            subtitle="Join the Club"
            title="Membership Plans"
          />
          <p className="max-w-2xl mx-auto text-muted-foreground">
            Select a membership tier that suits your lifestyle. Unlock exclusive access, 
            priority booking, and premium benefits.
          </p>
        </div>
      </div>

      {/* Plans */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {isLoading ? (
            <div className="flex justify-center items-center h-64">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary" />
            </div>
          ) : (
            <div className="grid md:grid-cols-3 gap-8">
              {plans?.map((plan, idx) => (
                <motion.div
                  key={plan.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.1 }}
                  viewport={{ once: true }}
                  className="relative p-8 border border-white/10 bg-secondary/10 hover:border-primary/50 transition-all duration-300 flex flex-col"
                >
                  {/* Recommended badge if middle item */}
                  {idx === 1 && (
                    <div className="absolute top-0 right-0 p-2 bg-primary text-primary-foreground text-xs font-bold uppercase">
                      Most Popular
                    </div>
                  )}
                  
                  <h3 className="font-heading text-2xl text-white mb-2">{plan.name}</h3>
                  <div className="mb-6">
                    <span className="text-3xl md:text-4xl font-bold text-primary">{plan.price.replace('$', '₹')}</span>
                  </div>
                  
                  <p className="text-muted-foreground text-sm mb-8 leading-relaxed">
                    {plan.description}
                  </p>
                  
                  <div className="space-y-4 mb-8 flex-grow">
                    {plan.features?.map((feature, i) => (
                      <div key={i} className="flex items-start">
                        <Check className="w-5 h-5 text-primary mr-3 shrink-0" />
                        <span className="text-sm text-gray-300">{feature}</span>
                      </div>
                    ))}
                  </div>
                  
                  <Link href="/contact">
                    <button className="w-full py-4 border border-white/20 hover:bg-primary hover:border-primary hover:text-primary-foreground text-white font-semibold uppercase tracking-widest transition-all duration-300">
                      Inquire Now
                    </button>
                  </Link>
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </section>
      
      {/* Testimonial / Trust */}
      <section className="py-20 bg-secondary/30">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <div className="flex justify-center mb-6 text-primary">
            <Star className="fill-current w-6 h-6" />
            <Star className="fill-current w-6 h-6" />
            <Star className="fill-current w-6 h-6" />
            <Star className="fill-current w-6 h-6" />
            <Star className="fill-current w-6 h-6" />
          </div>
          <blockquote className="font-heading text-2xl md:text-3xl text-white leading-relaxed mb-8">
            "Prive Wheels has completely transformed how I travel. The service is impeccable, 
            and the fleet is simply unmatched in quality and variety."
          </blockquote>
          <cite className="text-primary not-italic font-semibold uppercase tracking-widest text-sm">
            - Alexander S., Elite Member
          </cite>
        </div>
      </section>

      <Footer />
    </div>
  );
}
