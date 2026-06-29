'use server';

import { createServerSideClient } from '@/lib/supabase/server';
import { InquiryType } from '@/types/supabase';

interface ActionResponse {
  success: boolean;
  message: string;
}

export async function submitInquiry(formData: FormData): Promise<ActionResponse> {
  const nom = formData.get('nom') as string;
  const contact = formData.get('contact') as string;
  const type_demande = formData.get('type_demande') as InquiryType;
  const vision = formData.get('vision') as string;

  // Form validation
  if (!nom || !nom.trim()) {
    return { success: false, message: 'Le nom complet est requis.' };
  }
  if (!contact || !contact.trim()) {
    return { success: false, message: 'Le téléphone ou email est requis.' };
  }
  if (!type_demande) {
    return { success: false, message: 'Le type de commande est requis.' };
  }
  if (!vision || !vision.trim()) {
    return { success: false, message: 'La description de votre vision est requise.' };
  }

  // Validate Enum Values
  const validTypes: InquiryType[] = ['bouquet', 'box', 'evenement', 'autre'];
  if (!validTypes.includes(type_demande)) {
    return { success: false, message: 'Le type de commande sélectionné est invalide.' };
  }

  try {
    const supabase = await createServerSideClient();
    
    const { error } = await supabase.from('inquiries').insert([
      {
        nom: nom.trim(),
        contact: contact.trim(),
        type_demande,
        vision: vision.trim(),
        status: 'nouveau',
      },
    ]);

    if (error) {
      console.error('Error inserting inquiry into Supabase:', error.message);
      return {
        success: false,
        message: 'Impossible de transmettre votre demande pour le moment. Veuillez réessayer.',
      };
    }

    return {
      success: true,
      message: 'Votre message a bien été envoyé ! Nous vous recontacterons très vite.',
    };
  } catch (error) {
    console.error('Server Action Error:', error);
    return {
      success: false,
      message: "Une erreur réseau est survenue. Veuillez vérifier votre connexion et réessayer.",
    };
  }
}
