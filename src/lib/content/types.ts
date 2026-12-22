import type { ImageMetadata } from "astro";

export interface ImageAsset {
  src: ImageMetadata;
  alt: string;
}

export interface ProductColorVariant {
  colorId: string;
  images: ImageAsset[];
}

export interface Product {
  slug: string;
  name: string;
  category: "smaller things" | "larger things";
  shortDescription: string;
  recycledWeight: string;
  price: number;
  length: string;
  width: string;
  diameter: string;
  height: string;
  volume: string;
  thickness: string;
  images: ImageAsset[];
  colorVariants?: ProductColorVariant[];
  featured: boolean;
}

export interface Project {
  slug: string;
  title: string;
  client: string;
  type: "collaborathing" | "b2b";
  materialSource: string;
  recycledWeight: string;
  description: string;
  images: ImageAsset[];
  relatedProducts?: Product[];
  featured: boolean;
}

export interface Stat {
  value: number;
  unit: string;
  label: string;
  source?: string;
}

export interface ColorSwatch {
  name: string;
  order: number;
  hex?: string;
  textureImage: ImageAsset;
  available: boolean;
}
