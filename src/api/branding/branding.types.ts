export interface BrandingData {
  _id: string;
  navbarLogo: string;
  footerLogo: string;
  backgroundImage: string;  
  loginUrl: string;
  learnMoreUrl: string;
  favicon: string;
  createdAt: string;
  updatedAt: string;
  __v: number;
}

export interface BrandingResponse {
  success: boolean;
  data: BrandingData;
}