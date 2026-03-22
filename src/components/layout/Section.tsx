import React from 'react';
import { motion } from 'framer-motion';
import { cn } from '../../utils/cn';

interface SectionProps {
  id: string;
  title?: string;
  subtitle?: string;
  children: React.ReactNode;
  className?: string;
}

export const Section = ({ id, title, subtitle, children, className }: SectionProps) => {
  return (
    <section id={id} className={cn("py-20 md:py-32 relative", className)}>
      <div className="container mx-auto px-6 md:px-12 max-w-7xl">
        {(title || subtitle) && (
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="mb-16 text-center md:text-left"
          >
            {title && (
              <h2 className="text-3xl md:text-5xl font-bold mb-4">
                {title}
                <span className="text-primary">.</span>
              </h2>
            )}
            {subtitle && (
              <p className="text-textMuted text-lg max-w-2xl">{subtitle}</p>
            )}
          </motion.div>
        )}
        {children}
      </div>
    </section>
  );
};
