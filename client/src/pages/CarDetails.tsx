import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { useCar } from "@/hooks/use-cars";
import { Link, useRoute } from "wouter";
import { ArrowLeft, CheckCircle, Calendar } from "lucide-react";

export default function CarDetails() {
  const [match, params] = useRoute("/fleet/:id");
  const id = params ? parseInt(params.id) : 0;
  const { data: car, isLoading, error } = useCar(id);

  if (isLoading) return (
    <div className="min-h-screen bg-background flex items-center justify-center">
      <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary" />
    </div>
  );

  if (error || !car) return (
    <div className="min-h-screen bg-background flex flex-col items-center justify-center text-white">
      <p className="mb-4">Car not found.</p>
      <Link href="/fleet">
        <a className="text-primary hover:underline">Back to Fleet</a>
      </Link>
    </div>
  );

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />
      
      {/* Hero Image */}
      <div className="relative h-[60vh] w-full">
        <img 
          src={car.imageUrl} 
          alt={`${car.make} ${car.model}`}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />
        <div className="absolute top-24 left-4 sm:left-8">
          <Link href="/fleet">
            <button className="flex items-center space-x-2 text-white/80 hover:text-white bg-black/30 backdrop-blur px-4 py-2 rounded-full transition-colors">
              <ArrowLeft className="w-4 h-4" />
              <span>Back to Fleet</span>
            </button>
          </Link>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-20 relative z-10 pb-20">
        <div className="bg-secondary/80 backdrop-blur-md border border-white/5 p-8 md:p-12 shadow-2xl">
          <div className="flex flex-col md:flex-row justify-between items-start gap-8 mb-8">
            <div>
              <span className="inline-block px-3 py-1 bg-primary/20 text-primary text-xs font-bold uppercase tracking-wider mb-2">
                {car.category}
              </span>
              <h1 className="font-heading text-4xl md:text-5xl text-white mb-2">
                {car.make} {car.model}
              </h1>
              <p className="text-muted-foreground text-lg">{car.year}</p>
            </div>
            
            <div className="flex flex-col items-end">
              {car.pricePerDay && (
                <>
                  <span className="text-4xl font-bold text-primary">₹{car.pricePerDay.toLocaleString('en-IN')}</span>
                  <span className="text-sm uppercase tracking-widest text-muted-foreground">Per Day</span>
                </>
              )}
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-12 border-t border-white/5 pt-8">
            <div className="md:col-span-2 space-y-8">
              <div>
                <h3 className="font-heading text-xl text-white mb-4">Description</h3>
                <p className="text-muted-foreground leading-relaxed">
                  {car.description || `Experience the pinnacle of automotive engineering with the ${car.year} ${car.make} ${car.model}. This vehicle combines luxury, performance, and style to deliver an unforgettable driving experience.`}
                </p>
              </div>

              <div>
                <h3 className="font-heading text-xl text-white mb-4">Features</h3>
                <div className="grid grid-cols-2 gap-4">
                  {car.features?.map((feature, i) => (
                    <div key={i} className="flex items-center space-x-3">
                      <CheckCircle className="w-5 h-5 text-primary" />
                      <span className="text-gray-300 text-sm">{feature}</span>
                    </div>
                  ))}
                  {!car.features?.length && (
                    <p className="text-muted-foreground text-sm italic">Feature list unavailable.</p>
                  )}
                </div>
              </div>
            </div>

            <div className="bg-background/50 p-6 border border-white/5 h-fit">
              <h3 className="font-heading text-xl text-white mb-6">Booking Interest</h3>
              <p className="text-sm text-muted-foreground mb-6">
                Interested in this specific vehicle? Submit a booking inquiry and our team will check availability.
              </p>
              
              <Link href="/contact">
                <button className="w-full py-4 bg-primary text-primary-foreground font-semibold uppercase tracking-widest hover:bg-white hover:text-black transition-all duration-300 flex items-center justify-center space-x-2">
                  <Calendar className="w-4 h-4" />
                  <span>Inquire Availability</span>
                </button>
              </Link>
              
              <p className="mt-4 text-xs text-center text-muted-foreground">
                * Membership required for direct booking
              </p>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
