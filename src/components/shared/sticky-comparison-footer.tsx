
'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { AnimatePresence, motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { BarChart3, CheckCircle } from 'lucide-react';
import { useInView } from 'react-intersection-observer';
import { cn } from '@/lib/utils';

const dynamicHooks = [
  "Find your cheapest energy deal.",
  "Switch suppliers in minutes.",
  "Real-time market price comparison.",
  "Save hundreds on yearly bills.",
];

export default function StickyComparisonFooter() {
  const [hookIndex, setHookIndex] = useState(0);
  const { ref, inView: heroInView } = useInView({
    threshold: 0,
    rootMargin: "-100px 0px 0px 0px", // Trigger when hero is 100px off screen from top
  });

  // This ref should be placed on the hero section's CTA container
  const { ref: heroCtaRef, inView: heroCtaInView } = useInView({
    threshold: 0,
    rootMargin: "0px 0px -100% 0px"
  });


  useEffect(() => {
    const interval = setInterval(() => {
      setHookIndex((prevIndex) => (prevIndex + 1) % dynamicHooks.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  // A bit of a hack: find the hero form and attach the ref.
  // A better solution would be to use a shared context or prop drilling.
  useEffect(() => {
    const heroSection = document.getElementById('hero');
    if (heroSection) {
      const heroFormContainer = heroSection.querySelector('.mt-10.mx-auto.max-w-xl');
       if (heroFormContainer instanceof HTMLElement) {
         (heroCtaRef as React.RefCallback<HTMLElement>)(heroFormContainer);
       }
    }
  }, [heroCtaRef]);


  const isVisible = !heroCtaInView;

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ y: "100%" }}
          animate={{ y: "0%" }}
          exit={{ y: "100%" }}
          transition={{ type: 'spring', stiffness: 300, damping: 30 }}
          className="fixed bottom-0 left-0 right-0 z-40"
        >
          <div className="bg-background/80 backdrop-blur-lg border-t border-border shadow-[0_-4px_20px_rgba(0,0,0,0.05)] dark:shadow-[0_-4px_20px_rgba(0,0,0,0.2)]">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-3">
              <div className="flex items-center justify-center sm:justify-between gap-4">
                
                <div className="hidden sm:flex items-center gap-3">
                   <div className="flex-shrink-0 h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center">
                     <BarChart3 className="h-6 w-6 text-primary" />
                   </div>
                   <div className="relative h-6 w-64 overflow-hidden">
                        <AnimatePresence mode="wait">
                            <motion.div
                                key={hookIndex}
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -10 }}
                                transition={{ duration: 0.4 }}
                                className="absolute inset-0 flex items-center"
                            >
                                <p className="font-medium text-foreground flex items-center gap-2">
                                  <CheckCircle className="w-4 h-4 text-accent flex-shrink-0" />
                                  <span className="truncate">{dynamicHooks[hookIndex]}</span>
                                </p>
                            </motion.div>
                        </AnimatePresence>
                   </div>
                </div>

                <Button asChild size="lg" className={cn("text-base font-semibold tracking-tight glowing-btn-border")}>
                    <Link href="#compare">Compare Now</Link>
                </Button>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
