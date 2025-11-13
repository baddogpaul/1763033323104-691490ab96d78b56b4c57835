import { Block } from "./BlockTypes";
import { School } from "./TenantTypes";

export interface Page {
  id: string;
  title: string;
  slug: string;
  school: string | School;
  blocks: Block[];
  seo?: {
    title?: string;
    description?: string;
    image?: string;
  };
  status: "draft" | "published";
  publishedAt?: string;
  createdAt: string;
  updatedAt: string;
}
