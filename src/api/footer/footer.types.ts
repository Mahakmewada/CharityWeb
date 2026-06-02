export interface SocialLinks {
  facebook: string;
  twitter: string;
  youtube: string;
  linkedin: string;
}

export interface ContactDetails {
  phoneNumber: string;
  emailAddress: string;
  address: string;
}

export interface FooterData {
  _id: string;
  heading: string;
  aboutText: string;
  socialLinks: SocialLinks;
  contactDetails: ContactDetails;
  createdAt: string;
  updatedAt: string;
  __v: number;
}

export interface FooterResponse {
  success: boolean;
  data: FooterData;
}