export interface EditorialBlock {
  id: string;
  heading: string;
  paragraphs: string[];
  bullets?: string[];
}

export interface EditorialPageData {
  seoTitle: string;
  seoDescription: string;
  eyebrow: string;
  h1: string;
  intro: string;
  blocks: EditorialBlock[];
}
