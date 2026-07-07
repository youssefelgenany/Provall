import { ProductType } from '../../inventory/models/inventory.models';

export interface CatalogTag {
  tagId: number;
  tagNameEn: string;
  tagNameAr: string;
}

export interface CatalogImage {
  productImageId: number;
  productCatalogId: number;
  imagePath: string;
  displayOrder: number;
  createdAt: string;
}

export interface ReorderProductImagesRequest {
  imageIds: number[];
}

export interface ProductCatalog {
  productCatalogId: number;
  productNameAr: string;
  productNameEn: string;
  descriptionAr?: string | null;
  descriptionEn?: string | null;
  productionCompanyAr?: string | null;
  productionCompanyEn?: string | null;
  productTypeId: number;
  productTypeNameAr: string;
  productTypeNameEn: string;
  unit: string;
  isPublished: boolean;
  isArchived: boolean;
  createdAt: string;
  tags: CatalogTag[];
  images: CatalogImage[];
}

export type CatalogStatus = 'ACTIVE' | 'INACTIVE';

export interface SaveProductCatalogRequest {
  productNameAr: string;
  productNameEn: string;
  descriptionAr?: string | null;
  descriptionEn?: string | null;
  productionCompanyAr?: string | null;
  productionCompanyEn?: string | null;
  productTypeId: number;
  unit: string;
  tagIds: number[];
  animalIds: number[];
}

export interface CreateCatalogTagRequest {
  tagNameEn: string;
  tagNameAr: string;
}

export interface CatalogFormDialogData {
  mode: 'create' | 'edit';
  catalog?: ProductCatalog;
  productTypes: ProductType[];
  tags: CatalogTag[];
}

export interface CatalogFormDialogResult {
  saved: boolean;
  messageKey?: string;
}

export interface CatalogImagesDialogData {
  catalog: ProductCatalog;
}

export interface CatalogImagesDialogResult {
  changed: boolean;
}
