import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { SectionHeading } from "@/components/SectionHeading";
import { CarCard } from "@/components/CarCard";
import { useCars } from "@/hooks/use-cars";
import { useState } from "react";
import { cn } from "@/lib/utils";

export default function Fleet() {
  const { data: cars, isLoading } = useCars();
  const [filter, setFilter] = useState("All");

  const categories = ["All", "Sports", "SUV", "Luxury", "Convertible"];

  const filteredCars = cars?.filter(car => 
    filter === "All" || car.category === filter
  );

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />
      
      {/* Page Header */}
      <div className="pt-32 pb-16 bg-secondary/20">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <SectionHeading 
            subtitle="The Collection"
            title="Our Exclusive Fleet"
          />
          <p className="max-w-2xl mx-auto text-muted-foreground">
            Browse our curated selection of high-performance and luxury vehicles, 
            maintained to the highest standards.
          </p>
        </div>
      </div>

      {/* Filter */}
      <div className="py-8 border-b border-white/5 sticky top-20 bg-background/95 backdrop-blur z-40">
        <div className="max-w-7xl mx-auto px-4 flex justify-center space-x-2 md:space-x-8 overflow-x-auto">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={cn(
                "px-4 py-2 text-sm uppercase tracking-widest transition-colors whitespace-nowrap",
                filter === cat 
                  ? "text-primary border-b border-primary" 
                  : "text-muted-foreground hover:text-white"
              )}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Grid */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {isLoading ? (
            <div className="flex justify-center items-center h-64">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary" />
            </div>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredCars?.map((car) => (
                <CarCard key={car.id} car={car} />
              ))}
            </div>
          )}
          
          {!isLoading && filteredCars?.length === 0 && (
            <div className="text-center py-20 text-muted-foreground">
              No vehicles found in this category.
            </div>
          )}
        </div>
      </section>

      <Footer />
    </div>
  );
}
