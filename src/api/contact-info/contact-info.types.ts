export interface ContactHours {
  monday: string;
  tuesday: string;
  wednesday: string;
  thursday: string;
  friday: string;
  saturday: string;
  sunday: string;
}

export interface ContactSocialLinks {
  facebook: string;
  twitter: string;
  youtube: string;
  linkedin: string;
}

export interface ContactInfoData {
  _id: string;
  heading: string;
  phoneNumber: string;
  emailAddress: string;
  email:string;
  address: string;
  faqPageLink: string;
  description: string;
  hours: ContactHours;
  socialLinks: ContactSocialLinks;
  createdAt: string;
  updatedAt: string;
  __v: number;
}

export interface ContactInfoResponse {
  success: boolean;
  data: ContactInfoData;
}