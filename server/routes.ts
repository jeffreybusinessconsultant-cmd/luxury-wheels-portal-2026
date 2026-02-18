import type { Express } from "express";
import type { Server } from "http";
import { storage } from "./storage";
import { api } from "@shared/routes";
import { z } from "zod";

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {

  // Cars
  app.get(api.cars.list.path, async (req, res) => {
    const cars = await storage.getCars();
    res.json(cars);
  });

  app.get(api.cars.get.path, async (req, res) => {
    const car = await storage.getCar(Number(req.params.id));
    if (!car) {
      return res.status(404).json({ message: 'Car not found' });
    }
    res.json(car);
  });

  app.post(api.cars.create.path, async (req, res) => {
    try {
      const input = api.cars.create.input.parse(req.body);
      const car = await storage.createCar(input);
      res.status(201).json(car);
    } catch (err) {
      if (err instanceof z.ZodError) {
        return res.status(400).json({
          message: err.errors[0].message,
          field: err.errors[0].path.join('.'),
        });
      }
      throw err;
    }
  });

  // Inquiries
  app.post(api.inquiries.create.path, async (req, res) => {
    try {
      const input = api.inquiries.create.input.parse(req.body);
      const inquiry = await storage.createInquiry(input);
      res.status(201).json(inquiry);
    } catch (err) {
      if (err instanceof z.ZodError) {
        return res.status(400).json({
          message: err.errors[0].message,
          field: err.errors[0].path.join('.'),
        });
      }
      throw err;
    }
  });

  // Membership Plans
  app.get(api.membershipPlans.list.path, async (req, res) => {
    const plans = await storage.getMembershipPlans();
    res.json(plans);
  });

  // Seed Data
  await seedDatabase();

  return httpServer;
}

async function seedDatabase() {
  const existingCars = await storage.getCars();
  if (existingCars.length === 0) {
    // Seed Cars
    await storage.createCar({
      make: "Range Rover",
      model: "Autobiography",
      year: 2024,
      imageUrl: "https://images.unsplash.com/photo-1606220838315-056192d5e927?q=80&w=2574&auto=format&fit=crop",
      category: "SUV",
      description: "The pinnacle of refined capability and luxury.",
      features: ["Massage Seats", "Executive Class Rear Seating", "Meridian Sound System"],
      pricePerDay: 45000,
      isAvailable: true
    });
    await storage.createCar({
      make: "Mercedes-Benz",
      model: "S-Class",
      year: 2024,
      imageUrl: "https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?q=80&w=2670&auto=format&fit=crop",
      category: "Sedan",
      description: "The world's best luxury sedan.",
      features: ["MBUX Interior Assistant", "Rear-Axle Steering", "Burmester 4D Surround Sound"],
      pricePerDay: 35000,
      isAvailable: true
    });
    await storage.createCar({
      make: "Rolls-Royce",
      model: "Ghost",
      year: 2023,
      imageUrl: "https://images.unsplash.com/photo-1631295868223-6326585131f4?q=80&w=2670&auto=format&fit=crop",
      category: "Luxury",
      description: "Pure expression. The most technologically advanced Rolls-Royce yet.",
      features: ["Starlight Headliner", "Bespoke Audio", "Effortless Doors"],
      pricePerDay: 120000,
      isAvailable: true
    });
    await storage.createCar({
      make: "Lamborghini",
      model: "Urus",
      year: 2024,
      imageUrl: "https://images.unsplash.com/photo-1632245889029-e41790ad39e7?q=80&w=2670&auto=format&fit=crop",
      category: "SUV",
      description: "The first Super Sport Utility Vehicle in the world.",
      features: ["ANIMA Selector", "Carbon Ceramic Brakes", "4.0L V8 Twin-Turbo"],
      pricePerDay: 85000,
      isAvailable: true
    });
  }

  const existingPlans = await storage.getMembershipPlans();
  if (existingPlans.length === 0) {
    // Seed Plans
    await storage.createMembershipPlan({
      name: "Silver Tier",
      price: "₹1,25,000/mo",
      description: "Entry-level access to our premium fleet.",
      features: ["Access to Tier 1 vehicles", "5 days/month", "Standard Concierge", "Insurance Included"]
    });
    await storage.createMembershipPlan({
      name: "Gold Tier",
      price: "₹2,50,000/mo",
      description: "Enhanced access with priority booking.",
      features: ["Access to Tier 1 & 2 vehicles", "10 days/month", "Priority Concierge", "Insurance Included", "Free Delivery"]
    });
    await storage.createMembershipPlan({
      name: "Black Tier",
      price: "₹4,50,000/mo",
      description: "Unlimited luxury without compromise.",
      features: ["Full Fleet Access", "Unlimited days", "Dedicated Lifestyle Manager", "Global Access", "Chauffeur Service"]
    });
  }
}
