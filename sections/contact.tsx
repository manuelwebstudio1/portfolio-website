"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { motion, AnimatePresence } from "framer-motion";
import {
  Mail,
  Phone,
  MapPin,
  Clock,
  Send,
  CheckCircle,
  Linkedin,
  Github,
  Twitter,
  MessageCircle,
} from "lucide-react";
import { siteConfig } from "@/config/site";
import { budgetRanges, projectTypes, timelineOptions } from "@/constants/navigation";
import { MotionSection } from "@/components/motion";
import { SectionHeader } from "@/components/section-header";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Card, CardContent } from "@/components/ui/card";

const contactSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Please enter a valid email"),
  phone: z.string().optional(),
  subject: z.string().min(3, "Subject is required"),
  message: z.string().min(10, "Message must be at least 10 characters"),
  budget: z.string().optional(),
  timeline: z.string().optional(),
  projectType: z.string().optional(),
});

type ContactFormValues = z.infer<typeof contactSchema>;

const contactInfo = [
  { icon: Mail, label: "Email", value: siteConfig.author.email, href: `mailto:${siteConfig.author.email}` },
  { icon: Phone, label: "Phone", value: siteConfig.author.phone, href: `tel:${siteConfig.author.phone}` },
  { icon: MapPin, label: "Location", value: siteConfig.author.location },
  { icon: Clock, label: "Office Hours", value: siteConfig.officeHours },
];

const socialLinks = [
  { icon: Linkedin, href: siteConfig.social.linkedin, label: "LinkedIn" },
  { icon: Github, href: siteConfig.social.github, label: "GitHub" },
  { icon: Twitter, href: siteConfig.social.twitter, label: "Twitter" },
  { icon: MessageCircle, href: siteConfig.social.whatsapp, label: "WhatsApp" },
];

export function ContactSection() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [error, setError] = useState("");

  const {
    register,
    handleSubmit,
    reset,
    setValue,
    formState: { errors },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
  });

  const onSubmit = async (data: ContactFormValues) => {
    setIsSubmitting(true);
    setError("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (!res.ok) {
        const body = await res.json();
        throw new Error(body.error || "Failed to send message");
      }

      setIsSuccess(true);
      reset();
      setTimeout(() => setIsSuccess(false), 5000);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <MotionSection id="contact" className="bg-card py-24 dark:bg-dark-bg/50 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <SectionHeader
          label="Contact"
          title="Let's Build Something Amazing"
          description="Have a project in mind? I'd love to hear about it. Send me a message and I'll respond within 24 hours."
        />

        <div className="grid gap-12 lg:grid-cols-5">
          <div className="space-y-6 lg:col-span-2">
            {contactInfo.map(({ icon: Icon, label, value, href }) => (
              <div key={label} className="flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-accent/10 text-accent">
                  <Icon className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-sm font-medium text-light-text">{label}</p>
                  {href ? (
                    <a href={href} className="font-semibold text-primary hover:text-accent dark:text-white">
                      {value}
                    </a>
                  ) : (
                    <p className="font-semibold text-primary dark:text-white">{value}</p>
                  )}
                </div>
              </div>
            ))}

            <div className="flex gap-3 pt-4">
              {socialLinks.map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="flex h-11 w-11 items-center justify-center rounded-xl border border-border text-light-text transition-all hover:border-accent hover:bg-accent hover:text-white dark:border-white/10"
                >
                  <Icon className="h-5 w-5" />
                </a>
              ))}
            </div>

            <Button variant="outline" className="w-full" asChild>
              <a href={siteConfig.social.calendly} target="_blank" rel="noopener noreferrer">
                Schedule a Call via Calendly
              </a>
            </Button>
          </div>

          <Card className="gradient-border glass-card lg:col-span-3">
            <CardContent className="p-6 md:p-8">
              <AnimatePresence mode="wait">
                {isSuccess ? (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    className="flex flex-col items-center justify-center py-16 text-center"
                  >
                    <CheckCircle className="mb-4 h-16 w-16 text-success" />
                    <h3 className="mb-2 text-2xl font-bold text-primary dark:text-white">Message Sent!</h3>
                    <p className="text-light-text">Thank you for reaching out. I&apos;ll get back to you within 24 hours.</p>
                  </motion.div>
                ) : (
                  <motion.form
                    key="form"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    onSubmit={handleSubmit(onSubmit)}
                    className="space-y-5"
                  >
                    <div className="grid gap-5 sm:grid-cols-2">
                      <div>
                        <Label htmlFor="name">Name *</Label>
                        <Input id="name" {...register("name")} placeholder="John Doe" className="mt-1.5" />
                        {errors.name && <p className="mt-1 text-xs text-error">{errors.name.message}</p>}
                      </div>
                      <div>
                        <Label htmlFor="email">Email *</Label>
                        <Input id="email" type="email" {...register("email")} placeholder="john@example.com" className="mt-1.5" />
                        {errors.email && <p className="mt-1 text-xs text-error">{errors.email.message}</p>}
                      </div>
                    </div>

                    <div className="grid gap-5 sm:grid-cols-2">
                      <div>
                        <Label htmlFor="phone">Phone</Label>
                        <Input id="phone" {...register("phone")} placeholder="+1 (555) 000-0000" className="mt-1.5" />
                      </div>
                      <div>
                        <Label htmlFor="subject">Subject *</Label>
                        <Input id="subject" {...register("subject")} placeholder="Project inquiry" className="mt-1.5" />
                        {errors.subject && <p className="mt-1 text-xs text-error">{errors.subject.message}</p>}
                      </div>
                    </div>

                    <div className="grid gap-5 sm:grid-cols-3">
                      <div>
                        <Label>Project Type</Label>
                        <Select onValueChange={(v) => setValue("projectType", v)}>
                          <SelectTrigger className="mt-1.5">
                            <SelectValue placeholder="Select type" />
                          </SelectTrigger>
                          <SelectContent>
                            {projectTypes.map((t) => (
                              <SelectItem key={t} value={t}>{t}</SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>
                      <div>
                        <Label>Budget</Label>
                        <Select onValueChange={(v) => setValue("budget", v)}>
                          <SelectTrigger className="mt-1.5">
                            <SelectValue placeholder="Select budget" />
                          </SelectTrigger>
                          <SelectContent>
                            {budgetRanges.map((b) => (
                              <SelectItem key={b} value={b}>{b}</SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>
                      <div>
                        <Label>Timeline</Label>
                        <Select onValueChange={(v) => setValue("timeline", v)}>
                          <SelectTrigger className="mt-1.5">
                            <SelectValue placeholder="Select timeline" />
                          </SelectTrigger>
                          <SelectContent>
                            {timelineOptions.map((t) => (
                              <SelectItem key={t} value={t}>{t}</SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>
                    </div>

                    <div>
                      <Label htmlFor="message">Message *</Label>
                      <Textarea
                        id="message"
                        {...register("message")}
                        placeholder="Tell me about your project..."
                        className="mt-1.5"
                        rows={5}
                      />
                      {errors.message && <p className="mt-1 text-xs text-error">{errors.message.message}</p>}
                    </div>

                    {error && <p className="text-sm text-error">{error}</p>}

                    <Button type="submit" size="lg" className="w-full sm:w-auto" disabled={isSubmitting}>
                      {isSubmitting ? "Sending..." : "Send Message"}
                      <Send className="h-4 w-4" />
                    </Button>
                  </motion.form>
                )}
              </AnimatePresence>
            </CardContent>
          </Card>
        </div>
      </div>
    </MotionSection>
  );
}
