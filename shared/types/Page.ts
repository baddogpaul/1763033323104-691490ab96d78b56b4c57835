import { Block } from "./BlockTypes";
import { School } from "./Tenant";

export interface Page {
  id: string;
  title: string;
  slug: string;
  school: string | School;
  blocks: Block[];
  status: "draft" | "published";
  publishedAt?: string;
  createdAt: string;
  updatedAt: string;
}
