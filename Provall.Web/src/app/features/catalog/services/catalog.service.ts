import { HttpErrorResponse } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable, forkJoin, map, tap } from 'rxjs';

import { ApiService } from '../../../core/services/api.service';
import { resolveApiErrorMessage } from '../../../core/utils/api-error.util';
import { ProductType, CreateProductTypeRequest } from '../../inventory/models/inventory.models';
import {
  CatalogImage,
  CatalogTag,
  CreateCatalogTagRequest,
  ProductCatalog,
  ReorderProductImagesRequest,
  SaveProductCatalogRequest
} from '../models/catalog.models';

@Injectable({
  providedIn: 'root'
})
export class CatalogService {
  private readonly api = inject(ApiService);

  loadCatalogData(): Observable<{
    catalogs: ProductCatalog[];
    productTypes: ProductType[];
    tags: CatalogTag[];
  }> {
    return forkJoin({
      catalogs: this.getCatalogs(),
      productTypes: this.getProductTypes(),
      tags: this.getTags()
    });
  }

  getCatalogs(): Observable<ProductCatalog[]> {
    return this.api.get<ProductCatalog[]>('product-catalogs').pipe(map((r) => this.unwrap(r)));
  }

  getProductTypes(): Observable<ProductType[]> {
    return this.api.get<ProductType[]>('product-types').pipe(map((r) => this.unwrap(r)));
  }

  getTags(): Observable<CatalogTag[]> {
    return this.api.get<CatalogTag[]>('tags').pipe(map((r) => this.unwrap(r)));
  }

  createTag(request: CreateCatalogTagRequest): Observable<CatalogTag> {
    return this.api.post<CatalogTag>('tags', request).pipe(map((r) => this.unwrap(r)));
  }

  createProductType(request: CreateProductTypeRequest): Observable<ProductType> {
    return this.api.post<ProductType>('product-types', request).pipe(map((r) => this.unwrap(r)));
  }

  createCatalog(request: SaveProductCatalogRequest): Observable<ProductCatalog> {
    return this.api.post<ProductCatalog>('product-catalogs', request).pipe(map((r) => this.unwrap(r)));
  }

  updateCatalog(id: number, request: SaveProductCatalogRequest): Observable<ProductCatalog> {
    return this.api.put<ProductCatalog>(`product-catalogs/${id}`, request).pipe(map((r) => this.unwrap(r)));
  }

  publishCatalog(id: number): Observable<ProductCatalog> {
    return this.api.put<ProductCatalog>(`product-catalogs/${id}/publish`, {}).pipe(map((r) => this.unwrap(r)));
  }

  unpublishCatalog(id: number): Observable<ProductCatalog> {
    return this.api.put<ProductCatalog>(`product-catalogs/${id}/unpublish`, {}).pipe(map((r) => this.unwrap(r)));
  }

  getImages(catalogId: number): Observable<CatalogImage[]> {
    return this.api
      .get<CatalogImage[]>(`product-catalogs/${catalogId}/images`)
      .pipe(map((r) => this.unwrap(r)));
  }

  uploadImage(catalogId: number, file: File): Observable<CatalogImage> {
    const formData = new FormData();
    formData.append('file', file);
    return this.api
      .upload<CatalogImage>(`product-catalogs/${catalogId}/images`, formData)
      .pipe(map((r) => this.unwrap(r)));
  }

  deleteImage(imageId: number): Observable<unknown> {
    return this.api
      .delete<unknown>(`product-catalogs/images/${imageId}`)
      .pipe(map((r) => this.unwrap(r)));
  }

  reorderImages(catalogId: number, imageIds: number[]): Observable<CatalogImage[]> {
    const path = `product-catalogs/${catalogId}/images/reorder`;
    const payload: ReorderProductImagesRequest = { imageIds };

    return this.api.put<CatalogImage[]>(path, payload).pipe(
      tap({
        next: (response) => this.logImageRequest('PUT', path, payload, response),
        error: (error) => this.logImageRequestError('PUT', path, payload, error)
      }),
      map((response) => this.unwrap(response))
    );
  }

  setPrimaryImage(imageId: number): Observable<CatalogImage[]> {
    const path = `product-catalogs/images/${imageId}/set-primary`;
    const payload = {};

    return this.api.put<CatalogImage[]>(path, payload).pipe(
      tap({
        next: (response) => this.logImageRequest('PUT', path, payload, response),
        error: (error) => this.logImageRequestError('PUT', path, payload, error)
      }),
      map((response) => this.unwrap(response))
    );
  }

  private unwrap<T>(response: { success: boolean; message: string; data: T | null }): T {
    if (!response.success || response.data === null) {
      const message = response.message?.trim() || 'Request failed.';
      console.error('[Catalog API] Unsuccessful response:', response);
      throw new Error(message);
    }

    return response.data;
  }

  private logImageRequest(
    method: string,
    path: string,
    payload: unknown,
    response: { success: boolean; message: string; data: unknown }
  ): void {
    console.info('[Catalog Images API]', {
      method,
      endpoint: path,
      requestPayload: payload,
      statusCode: 200,
      responseBody: response
    });
  }

  private logImageRequestError(method: string, path: string, payload: unknown, error: unknown): void {
    const statusCode = error instanceof HttpErrorResponse ? error.status : 'unknown';
    const responseBody = error instanceof HttpErrorResponse ? error.error : error;

    console.error('[Catalog Images API]', {
      method,
      endpoint: path,
      requestPayload: payload,
      statusCode,
      responseBody
    });
  }

  resolveErrorMessage(error: unknown, fallback: string): string {
    return resolveApiErrorMessage(error, fallback);
  }
}
