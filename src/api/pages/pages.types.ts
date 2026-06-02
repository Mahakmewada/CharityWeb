export interface PageSection {
  type: string;
  content: {
    title?: string;
    subtitle?: string;
    text?: string;
    [key: string]: any;
  };
}

export interface CmsPageItem {
  _id: string;
  type: string;
  title: string;
  slug: string;
  contentJson: {
    template: string;
    sections: PageSection[];
  };
  status: string;
}

export interface CmsPageResponse {
  success: boolean;
  items: CmsPageItem[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}

export interface PublicSubMenuItem {
  _id: string;
  title: string;
  slug: string;
  type: "SUB_MENU";
  headerMenuId: string;
  sortOrder: number;
  description?: string;
}

export interface PublicMenuItem {
  _id: string;
  title: string;
  slug: string;
  type: "HEADER_MENU";
  sortOrder: number;
  children: PublicSubMenuItem[];
}