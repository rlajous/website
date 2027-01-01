"use client";

import React from "react";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Loader2 } from "lucide-react";

import type { z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import posthog from "posthog-js";
import { createContact } from "@/services/contacts";
import { CONTACT_LIMITS, contactSchema, HONEYPOT_FIELD } from "@/lib/contact";
import { ToastAction } from "@/components/ui/toast";
import { useToast } from "@/components/ui/use-toast";

/**
 * Contact form with Zod validation, react-hook-form integration, and toast notifications.
 *
 * Submits to the `/api/contact` endpoint via the {@link createContact} service.
 * Shows a success toast on success and a destructive toast with a retry action on failure.
 * Tracks form interactions via Umami analytics.
 *
 * Client component — requires `useForm`, `useToast`, and `useState`.
 */
export const ContactForm: React.FC = () => {
  const form = useForm<z.infer<typeof contactSchema>>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      name: "",
      email: "",
      message: "",
    },
  });
  const { toast } = useToast();

  const { handleSubmit, control } = form;

  const [isSubmitting, setIsSubmitting] = React.useState(false);

  const [trap, setTrap] = React.useState("");

  async function onSubmit(values: z.infer<typeof contactSchema>) {
    setIsSubmitting(true);

    try {
      await createContact({ ...values, [HONEYPOT_FIELD]: trap });
      if (!trap) posthog.capture("contact_submitted"); // no form content is sent
      toast({
        variant: "default",
        title: "Message sent!",
        description:
          "Your message has been sent successfully. I'll get back to you soon.",
      });
      form.reset();
    } catch (error) {
      toast({
        variant: "destructive",
        title: "Uh oh! Something went wrong.",
        description: error instanceof Error ? error.message : "There was a problem with your request.",
        action: (
          <ToastAction altText="Try again" onClick={handleSubmit(onSubmit)}>
            Try again
          </ToastAction>
        ),
      });
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <Form {...form}>
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
          <label htmlFor={HONEYPOT_FIELD}>Leave this empty</label>
          <input value={trap} onChange={(event) => setTrap(event.target.value)} id={HONEYPOT_FIELD} name={HONEYPOT_FIELD} tabIndex={-1} autoComplete="off" />
        </div>
        <FormField
          control={control}
          name="name"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Name</FormLabel>
              <FormControl>
                <Input
                  placeholder="Enter your name"
                  {...field}
                  data-umami-event="Form Field Focus"
                  data-umami-event-field="name"
                  maxLength={CONTACT_LIMITS.name}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={control}
          name="email"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Email</FormLabel>
              <FormControl>
                <Input
                  placeholder="Enter your email"
                  {...field}
                  type="email"
                  data-umami-event="Form Field Focus"
                  data-umami-event-field="email"
                  maxLength={CONTACT_LIMITS.email}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={control}
          name="message"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Message</FormLabel>
              <FormControl>
                <Textarea
                  placeholder="Enter your message"
                  {...field}
                  data-umami-event="Form Field Focus"
                  data-umami-event-field="message"
                  maxLength={CONTACT_LIMITS.message}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <Button
          className="w-full"
          type="submit"
          disabled={isSubmitting}
          data-umami-event="Contact Form Submit"
        >
          {isSubmitting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
          Send message
        </Button>
      </form>
    </Form>
  );
};
