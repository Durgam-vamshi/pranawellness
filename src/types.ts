export type ViewType = 
  | 'home' 
  | 'about' 
  | 'services' 
  | 'experts' 
  | 'workshops' 
  | 'journal' 
  | 'shop' 
  | 'contact';

export interface Expert {
  id: string;
  name: string;
  designation: string;
  category: 'psychiatrist' | 'clinical_psychologist' | 'counselling_psychologist' | 'mindfulness_expert';
  qualifications: string;
  registrationNumber: string;
  experienceYears: number;
  languages: string[];
  formats: ('online' | 'in_person')[];
  location: string;
  specialties: string[];
  bio: string;
  approach: string;
  consultationFee: number;
  availableDays: string[];
  imageUrl: string;
  isVerified: boolean;
}

export interface Service {
  id: string;
  title: string;
  subtitle: string;
  category: 'clinical' | 'psychiatry' | 'group' | 'institutional';
  description: string;
  suitableFor: string[];
  whatToExpect: string[];
  sessionDuration: string;
  formats: ('online' | 'in_person')[];
  startingFee: number;
  imageFallback: string;
  faqList: { question: string; answer: string }[];
}

export interface WorkshopOrRetreat {
  id: string;
  title: string;
  type: 'retreat' | 'corporate' | 'student';
  categoryLabel: string;
  shortDescription: string;
  fullDescription: string;
  audience: string;
  duration: string;
  location: string;
  dateDisplay: string;
  capacity: string;
  priceDisplay: string;
  priceNumeric: number;
  inclusions: string[];
  facilitator: string;
  status: 'open' | 'few_spots' | 'waitlist';
  imageUrl?: string;
}

export interface JournalArticle {
  id: string;
  title: string;
  slug: string;
  category: string;
  excerpt: string;
  content: string;
  author: string;
  authorTitle: string;
  reviewedBy: string;
  reviewerCredentials: string;
  readingTimeMinutes: number;
  publishedDate: string;
  tags: string[];
  featuredImage?: string;
}

export interface Product {
  id: string;
  name: string;
  subtitle: string;
  category: 'journals' | 'aromatherapy' | 'meditation' | 'wellness_boxes' | 'teas';
  categoryLabel: string;
  price: number;
  originalPrice?: number;
  inStock: boolean;
  shortDescription: string;
  description: string;
  materials: string[];
  dimensions?: string;
  ethicsNote: string;
  imageUrl?: string;
  badge?: string;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface BookingRequest {
  id: string;
  createdAt: string;
  serviceId: string;
  serviceTitle: string;
  expertId?: string;
  expertName?: string;
  format: 'online' | 'in_person';
  preferredDate: string;
  preferredTimeSlot: string;
  patientName: string;
  patientEmail: string;
  patientPhone: string;
  patientCity: string;
  notes?: string;
  status: 'pending_confirmation' | 'confirmed' | 'rescheduled';
}

export interface GeneralEnquiry {
  id: string;
  createdAt: string;
  name: string;
  email: string;
  phone: string;
  type: 'general' | 'corporate' | 'student' | 'retreat';
  organization?: string;
  message: string;
  status: 'new' | 'in_review' | 'contacted';
}
