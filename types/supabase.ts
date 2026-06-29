export type InquiryType = 'bouquet' | 'box' | 'evenement' | 'autre';
export type InquiryStatus = 'nouveau' | 'traite';

export interface Inquiry {
  id: string;
  nom: string;
  contact: string;
  type_demande: InquiryType;
  vision: string;
  created_at: string;
  status: InquiryStatus;
}

export interface CatalogItem {
  id: string;
  nom: string;
  description: string | null;
  image_url: string | null;
  categorie: 'bouquet' | 'box' | 'evenement';
  disponible: boolean;
  created_at: string;
}
