'use server';

import { z } from 'zod';
import { createPublicSupabaseClient } from '@/lib/supabase/public';

const inquirySchema = z.object({
  full_name: z.string().trim().min(2, 'Please enter your full name').max(120),
  phone: z.string().trim().min(6, 'Please enter a valid phone or WhatsApp number').max(40),
  email: z.string().trim().email('Please enter a valid email address').max(150),
  service_of_interest: z.string().trim().min(2).max(120),
  project_details: z.string().trim().min(4, 'Please tell us a bit about your project').max(3000),
  company_website: z.string().optional(), // honeypot
});

export async function submitConsultationInquiry(
  formInput: {
    full_name: string;
    phone: string;
    email: string;
    service_of_interest: string;
    project_details: string;
    company_website?: string;
  },
  whatsappNumber = '8801931623820',
): Promise<{ ok: boolean; error?: string; whatsappUrl?: string }> {
  // Honeypot spam trap
  if (formInput.company_website && formInput.company_website.trim().length > 0) {
    return { ok: true };
  }

  const parsed = inquirySchema.safeParse(formInput);
  if (!parsed.success) {
    return { ok: false, error: parsed.error.issues[0]?.message || 'Please check all required fields.' };
  }

  const supabase = createPublicSupabaseClient();
  const { error } = await supabase.from('consultation_inquiries').insert({
    full_name: parsed.data.full_name,
    phone: parsed.data.phone,
    email: parsed.data.email,
    service_of_interest: parsed.data.service_of_interest,
    project_details: parsed.data.project_details,
  });

  if (error) {
    return { ok: false, error: 'Could not save your consultation request right now. Please try WhatsApp directly.' };
  }

  const text = encodeURIComponent(
    `Hello Source 365,\n\nName: ${parsed.data.full_name}\nPhone: ${parsed.data.phone}\nEmail: ${parsed.data.email}\nService: ${parsed.data.service_of_interest}\nMessage: ${parsed.data.project_details}`,
  );
  const cleanWa = whatsappNumber.replace(/[^0-9]/g, '') || '8801931623820';

  return {
    ok: true,
    whatsappUrl: `https://wa.me/${cleanWa}?text=${text}`,
  };
}
