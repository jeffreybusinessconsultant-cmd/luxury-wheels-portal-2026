import { Car } from "@shared/schema";
import { Link } from "wouter";
import { motion } from "framer-motion";
import { ArrowRight, Fuel, Gauge, Users } from "lucide-react";

interface CarCardProps {
  car: Car;
}

export function CarCard({ car }: CarCardProps) {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="group bg-secondary border border-white/5 overflow-hidden hover:border-primary/50 transition-all duration-500"
    >
      <div className="aspect-[16/10] overflow-hidden relative">
        <img 
          src={car.imageUrl} 
          alt={`${car.make} ${car.model}`}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background/90 to-transparent opacity-60" />
        <div className="absolute bottom-4 left-4">
          <span className="px-2 py-1 bg-primary text-primary-foreground text-xs font-bold uppercase tracking-wider">
            {car.category}
          </span>
        </div>
      </div>
      
      <div className="p-6">
        <div className="flex justify-between items-start mb-4">
          <div>
            <h3 className="font-heading text-xl text-white group-hover:text-primary transition-colors">
              {car.make} {car.model}
            </h3>
            <p className="text-muted-foreground text-sm mt-1">{car.year}</p>
          </div>
          {car.pricePerDay && (
            <div className="text-right">
              <p className="text-primary font-bold text-lg">₹{car.pricePerDay.toLocaleString('en-IN')}</p>
              <p className="text-xs text-muted-foreground uppercase tracking-wider">Per Day</p>
            </div>
          )}
        </div>

        <div className="grid grid-cols-3 gap-2 py-4 border-t border-white/5 mb-4">
          <div className="flex flex-col items-center text-center">
            <Gauge className="w-4 h-4 text-muted-foreground mb-1" />
            <span className="text-xs text-muted-foreground">0-60: 3.2s</span>
          </div>
          <div className="flex flex-col items-center text-center border-l border-white/5">
            <Fuel className="w-4 h-4 text-muted-foreground mb-1" />
            <span className="text-xs text-muted-foreground">Petrol</span>
          </div>
          <div className="flex flex-col items-center text-center border-l border-white/5">
            <Users className="w-4 h-4 text-muted-foreground mb-1" />
            <span className="text-xs text-muted-foreground">2 Seats</span>
          </div>
        </div>

        <Link href={`/fleet/${car.id}`}>
          <button className="w-full py-3 flex items-center justify-center space-x-2 bg-white/5 hover:bg-primary hover:text-primary-foreground text-white text-sm uppercase tracking-widest transition-all duration-300 group-hover:translate-x-1">
            <span>View Details</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </Link>
      </div>
    </motion.div>
  );
}
