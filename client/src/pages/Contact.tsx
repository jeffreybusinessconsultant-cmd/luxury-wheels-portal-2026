import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { SectionHeading } from "@/components/SectionHeading";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { insertInquirySchema } from "@shared/schema";
import { useCreateInquiry } from "@/hooks/use-inquiries";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { MapPin, Phone, Mail, Clock } from "lucide-react";
import { z } from "zod";

// Create a client-side schema that extends the base schema but makes some fields required for UX
const contactFormSchema = insertInquirySchema.extend({
  email: z.string().email("Please enter a valid email address"),
  message: z.string().min(10, "Message must be at least 10 characters"),
});

type ContactFormValues = z.infer<typeof contactFormSchema>;

export default function Contact() {
  const mutation = useCreateInquiry();
  
  const form = useForm<ContactFormValues>({
    resolver: zodResolver(contactFormSchema),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      message: "",
      type: "general",
    },
  });

  function onSubmit(data: ContactFormValues) {
    mutation.mutate(data, {
      onSuccess: () => {
        form.reset();
      },
    });
  }

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />
      
      <div className="pt-32 pb-16 bg-secondary/20">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <SectionHeading 
            subtitle="Get in Touch"
            title="Contact Concierge"
          />
        </div>
      </div>

      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-16">
            
            {/* Info Column */}
            <div className="space-y-12">
              <div>
                <h3 className="font-heading text-2xl text-white mb-6">Visit Our Showroom</h3>
                <p className="text-muted-foreground leading-relaxed mb-8">
                  Experience our fleet in person. Schedule a private viewing with one of our 
                  fleet specialists to find the perfect vehicle for your needs.
                </p>
                
                <div className="space-y-6">
                  <div className="flex items-start">
                    <MapPin className="w-6 h-6 text-primary mr-4 shrink-0" />
                    <div>
                      <p className="text-white font-semibold">Location</p>
                      <p className="text-muted-foreground text-sm">123 Luxury Lane, Beverly Hills, CA 90210</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start">
                    <Phone className="w-6 h-6 text-primary mr-4 shrink-0" />
                    <div>
                      <p className="text-white font-semibold">Phone</p>
                      <p className="text-muted-foreground text-sm">+1 (555) 123-4567</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start">
                    <Mail className="w-6 h-6 text-primary mr-4 shrink-0" />
                    <div>
                      <p className="text-white font-semibold">Email</p>
                      <p className="text-muted-foreground text-sm">concierge@privewheels.com</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start">
                    <Clock className="w-6 h-6 text-primary mr-4 shrink-0" />
                    <div>
                      <p className="text-white font-semibold">Hours</p>
                      <p className="text-muted-foreground text-sm">Mon-Fri: 9am - 6pm <br/>Sat: 10am - 4pm</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Form Column */}
            <div className="bg-secondary/10 p-8 border border-white/5">
              <h3 className="font-heading text-2xl text-white mb-6">Send a Message</h3>
              
              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                  <FormField
                    control={form.control}
                    name="name"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-xs uppercase tracking-widest text-muted-foreground">Name</FormLabel>
                        <FormControl>
                          <Input placeholder="Your Name" {...field} className="bg-background border-white/10 text-white focus:border-primary" />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  
                  <div className="grid grid-cols-2 gap-4">
                    <FormField
                      control={form.control}
                      name="email"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-xs uppercase tracking-widest text-muted-foreground">Email</FormLabel>
                          <FormControl>
                            <Input placeholder="email@example.com" {...field} className="bg-background border-white/10 text-white focus:border-primary" />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="phone"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-xs uppercase tracking-widest text-muted-foreground">Phone</FormLabel>
                          <FormControl>
                            <Input placeholder="+1 (555) ..." {...field} value={field.value || ''} className="bg-background border-white/10 text-white focus:border-primary" />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>

                  <FormField
                    control={form.control}
                    name="type"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-xs uppercase tracking-widest text-muted-foreground">Inquiry Type</FormLabel>
                        <Select onValueChange={field.onChange} defaultValue={field.value || 'general'}>
                          <FormControl>
                            <SelectTrigger className="bg-background border-white/10 text-white focus:border-primary">
                              <SelectValue placeholder="Select type" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent className="bg-secondary border-white/10 text-white">
                            <SelectItem value="general">General Inquiry</SelectItem>
                            <SelectItem value="membership">Membership</SelectItem>
                            <SelectItem value="booking">Fleet Booking</SelectItem>
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="message"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-xs uppercase tracking-widest text-muted-foreground">Message</FormLabel>
                        <FormControl>
                          <Textarea 
                            placeholder="How can we assist you?" 
                            className="bg-background border-white/10 text-white focus:border-primary min-h-[120px]"
                            {...field} 
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <button 
                    type="submit" 
                    disabled={mutation.isPending}
                    className="w-full py-4 bg-primary text-primary-foreground font-semibold uppercase tracking-widest hover:bg-white hover:text-black transition-all duration-300 disabled:opacity-50"
                  >
                    {mutation.isPending ? "Sending..." : "Submit Inquiry"}
                  </button>
                </form>
              </Form>
            </div>

          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
