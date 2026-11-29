export interface Product {
  id: string;
  slug: string;
  name: string;
  nameAr: string;
  shortDescription: string;
  shortDescriptionAr: string;
  description: string;
  descriptionAr: string;
  image: string;
  category: string;
  categoryAr: string;
  specifications: Specification[];
  applications: string[];
  applicationsAr: string[];
  standards: string[];
  certifications: string[];
  pdfUrl?: string;
}

export interface Specification {
  name: string;
  nameAr: string;
  value: string;
  unit?: string;
}

export interface Certificate {
  id: string;
  name: string;
  nameAr: string;
  issuer: string;
  issuerAr: string;
  issueDate: string;
  expiryDate?: string;
  scope: string;
  scopeAr: string;
  image: string;
  pdfUrl?: string;
}

export interface Project {
  id: string;
  title: string;
  titleAr: string;
  description: string;
  descriptionAr: string;
  location: string;
  locationAr: string;
  year: number;
  category: string;
  categoryAr: string;
  images: string[];
  productsUsed: string[];
  client?: string;
}

export interface NewsItem {
  id: string;
  slug: string;
  title: string;
  titleAr: string;
  excerpt: string;
  excerptAr: string;
  content: string;
  contentAr: string;
  date: string;
  image: string;
  category: string;
  categoryAr: string;
}

export interface CompanyInfo {
  name: string;
  nameAr: string;
  tagline: string;
  taglineAr: string;
  description: string;
  descriptionAr: string;
  founded: number;
  employees: number;
  capacity: string;
  capacityAr: string;
  headOffice: Address;
  factory: Address;
  phones: string[];
  emails: string[];
  social: SocialLink[];
}

export interface Address {
  street: string;
  streetAr: string;
  city: string;
  cityAr: string;
  country: string;
  countryAr: string;
  postalCode?: string;
}

export interface SocialLink {
  platform: string;
  url: string;
  icon: string;
}

export interface NavigationItem {
  label: string;
  labelAr: string;
  href: string;
  children?: NavigationItem[];
}