
"use client";

import { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { motion, AnimatePresence } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import Link from 'next/link';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Form, FormControl, FormField, FormItem, FormMessage } from '@/components/ui/form';
import { cn } from '@/lib/utils';

const formSchema = z.object({
  userInput: z.string().min(10, {
    message: "Please describe what you're looking for.",
  }),
});

const placeholders = [
    "Compare British Gas vs. Octopus...",
    "What's the cheapest fixed-rate tariff?",
    "Find a 100% renewable energy plan.",
    "Is my current plan a good deal?",
    "Show me deals with no exit fees.",
];

type StickyCTAFooterProps = {
    heroCtaId: string;
}

export default function StickyCTAFooter({ heroCtaId }: StickyCTAFooterProps) {
  const [currentPlaceholder, setCurrentPlaceholder] = useState("");
  const [showSticky, setShowSticky] = useState(false);
  
  const { ref, inView } = useInView({
    threshold: 0.1,
  });

  // Effect to attach the observer to the hero CTA element
  useEffect(() => {
    const heroCtaElement = document.getElementById(heroCtaId);
    if (heroCtaElement) {
        ref(heroCtaElement);
    }
  }, [heroCtaId, ref]);
  
  // Effect to control visibility of the sticky footer
  useEffect(() => {
    // Show sticky footer when the hero CTA is NOT in view
    setShowSticky(!inView);
  }, [inView]);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      userInput: "",
    },
  });
  
  useEffect(() => {
    let currentPlaceholderIndex = 0;
    let currentText = "";
    let isDeleting = false;
    let timeout: NodeJS.Timeout;

    const type = () => {
      const fullText = placeholders[currentPlaceholderIndex];
      
      if (isDeleting) {
        currentText = fullText.substring(0, currentText.length - 1);
      } else {
        currentText = fullText.substring(0, currentText.length + 1);
      }

      setCurrentPlaceholder(currentText);

      let typeSpeed = isDeleting ? 50 : 120;

      if (!isDeleting && currentText === fullText) {
        isDeleting = true;
        typeSpeed = 2000;
      } else if (isDeleting && currentText === "") {
        isDeleting = false;
        currentPlaceholderIndex = (currentPlaceholderIndex + 1) % placeholders.length;
        typeSpeed = 500;
      }

      timeout = setTimeout(type, typeSpeed);
    };

    type();

    return () => clearTimeout(timeout);
  }, []);

  async function onSubmit(values: z.infer<typeof formSchema,>) {
    // Logic for this form submission can be added here
    console.log("Sticky footer form submitted:", values);
  }

  return (
    <AnimatePresence>
        {showSticky && (
            <motion.div
                initial={{ y: "100%" }}
                animate={{ y: "0%" }}
                exit={{ y: "100%" }}
                transition={{ type: "spring", stiffness: 300, damping: 30 }}
                className="fixed bottom-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-lg border-t border-border shadow-[0_-4px_16px_rgba(0,0,0,0.1)]"
            >
                <div className="mx-auto max-w-xl p-3 sm:p-4">
                    <Form {...form}>
                    <form onSubmit={form.handleSubmit(onSubmit)} className="flex flex-col sm:flex-row gap-2">
                        <FormField
                        control={form.control}
                        name="userInput"
                        render={({ field }) => (
                            <FormItem className="w-full">
                            <FormControl>
                                <Input
                                type="text"
                                placeholder={currentPlaceholder + '|'}
                                className="h-12 text-base text-foreground"
                                {...field}
                                />
                            </FormControl>
                            <FormMessage className="text-left" />
                            </FormItem>
                        )}
                        />
                        <Button asChild size="lg" className={cn("h-12 text-base font-semibold tracking-tight glowing-btn-border")}>
                        <Link href="#compare">Compare Tariffs Now</Link>
                        </Button>
                    </form>
                    </Form>
                </div>
            </motion.div>
        )}
    </AnimatePresence>
  );
}
