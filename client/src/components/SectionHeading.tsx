import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  subtitle: string;
  title: string;
  className?: string;
  align?: "left" | "center";
}

export function SectionHeading({ subtitle, title, className, align = "center" }: SectionHeadingProps) {
  return (
    <div className={cn("mb-12 md:mb-20", align === "center" ? "text-center" : "text-left", className)}>
      <motion.span 
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-primary text-sm font-bold uppercase tracking-[0.2em] mb-3 block"
      >
        {subtitle}
      </motion.span>
      <motion.h2 
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.1 }}
        className="font-heading text-3xl md:text-5xl text-white leading-tight"
      >
        {title}
      </motion.h2>
      <motion.div 
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 0.2, duration: 0.8 }}
        className={cn(
          "h-0.5 bg-primary mt-6",
          align === "center" ? "mx-auto w-24" : "w-24"
        )}
      />
    </div>
  );
}
