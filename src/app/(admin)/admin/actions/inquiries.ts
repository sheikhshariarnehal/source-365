'use server';

import { revalidatePath } from 'next/cache';
import { z } from 'zod';
import { requireAdminAction } from '@/lib/supabase/auth';

const updateInquirySchema = z.object({
  id: z.string().uuid(),
  status: z.enum(['new', 'contacted', 'qualified', 'closed', 'archived']),
  admin_notes: z.string().max(4000).default(''),
});

export async function updateConsultationInquiry(input: z.infer<typeof updateInquirySchema>) {
  const { supabase } = await requireAdminAction();
  const parsed = updateInquirySchema.parse(input);

  const { error } = await supabase
    .from('consultation_inquiries')
    .update({
      status: parsed.status,
      admin_notes: parsed.admin_notes,
    })
    .eq('id', parsed.id);

  if (error) {
    throw new Error(error.message);
  }

  revalidatePath('/admin');
  revalidatePath('/admin/inquiries');
  return { ok: true };
}

export async function deleteConsultationInquiry(id: string) {
  const { supabase } = await requireAdminAction();
  const cleanId = z.string().uuid().parse(id);

  const { error } = await supabase.from('consultation_inquiries').delete().eq('id', cleanId);
  if (error) {
    throw new Error(error.message);
  }

  revalidatePath('/admin');
  revalidatePath('/admin/inquiries');
  return { ok: true };
}
