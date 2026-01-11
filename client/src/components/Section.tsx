import { cn } from "@/lib/utils";
import { motion } from "framer-motion";

interface SectionProps {
  id: string;
  className?: string;
  children: React.ReactNode;
  title?: string;
  subtitle?: string;
  fullWidth?: boolean;
}

export function Section({ id, className, children, title, subtitle, fullWidth = false }: SectionProps) {
  return (
    <section 
      id={id} 
      className={cn("py-20 md:py-28 relative overflow-hidden", className)}
    >
      <div className={cn("mx-auto px-4 sm:px-6 lg:px-8", fullWidth ? "max-w-none" : "max-w-7xl")}>
        {(title || subtitle) && (
          <div className="text-center max-w-3xl mx-auto mb-16">
            {title && (
              <motion.h2 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                className="text-3xl md:text-4xl font-bold mb-4 font-display"
              >
                {title}
              </motion.h2>
            )}
            {subtitle && (
              <motion.p 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.1 }}
                className="text-lg text-muted-foreground"
              >
                {subtitle}
              </motion.p>
            )}
            <motion.div 
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="h-1 w-24 bg-primary mx-auto mt-6 rounded-full" 
            />
          </div>
        )}
        {children}
      </div>
    </section>
  );
}
