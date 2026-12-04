import { z } from 'zod';

export const contactFormSchema = z.object({
  name: z.string().trim().min(1, 'Name is required').max(100, 'Name must be less than 100 characters'),
  email: z.string().trim().email('Invalid email address').max(255, 'Email must be less than 255 characters'),
  phone: z.string().trim().max(30, 'Phone number is too long').optional().or(z.literal('')),
  jurisdiction: z.string().optional().or(z.literal('')),
  message: z.string().trim().min(1, 'Message is required').max(2000, 'Message must be less than 2000 characters'),
});

export type ContactFormData = z.infer<typeof contactFormSchema>;

export const newsletterSchema = z.object({
  email: z.string().trim().email('Please enter a valid email address').max(255, 'Email is too long'),
});

export type NewsletterFormData = z.infer<typeof newsletterSchema>;

export const homepageContactSchema = z.object({
  firstName: z.string().trim().min(1, 'First name is required').max(50, 'First name is too long'),
  lastName: z.string().trim().min(1, 'Last name is required').max(50, 'Last name is too long'),
  email: z.string().trim().email('Invalid email address').max(255, 'Email is too long'),
  message: z.string().trim().min(1, 'Message is required').max(2000, 'Message is too long'),
});

export type HomepageContactFormData = z.infer<typeof homepageContactSchema>;
