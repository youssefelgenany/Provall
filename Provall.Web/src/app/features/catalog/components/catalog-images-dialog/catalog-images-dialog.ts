import { Component, inject, OnInit, signal } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MAT_DIALOG_DATA, MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatTooltipModule } from '@angular/material/tooltip';
import { TranslatePipe, TranslateService } from '@ngx-translate/core';
import { finalize } from 'rxjs';

import { FormDialogShell } from '../../../../shared/components/form-dialog/form-dialog-shell';
import { CatalogImage, CatalogImagesDialogData, CatalogImagesDialogResult } from '../../models/catalog.models';
import { CatalogService } from '../../services/catalog.service';
import { getCatalogImageUrl } from '../../utils/image-url.util';

@Component({
  selector: 'app-catalog-images-dialog',
  imports: [
    MatDialogModule,
    MatButtonModule,
    MatIconModule,
    MatProgressBarModule,
    MatProgressSpinnerModule,
    MatTooltipModule,
    TranslatePipe,
    FormDialogShell
  ],
  templateUrl: './catalog-images-dialog.html',
  styleUrl: './catalog-images-dialog.scss'
})
export class CatalogImagesDialog implements OnInit {
  private readonly dialogRef = inject(MatDialogRef<CatalogImagesDialog, CatalogImagesDialogResult>);
  private readonly catalogService = inject(CatalogService);
  private readonly translate = inject(TranslateService);
  protected readonly data = inject<CatalogImagesDialogData>(MAT_DIALOG_DATA);

  protected readonly loading = signal(true);
  protected readonly uploading = signal(false);
  protected readonly busy = signal(false);
  protected readonly images = signal<CatalogImage[]>([]);
  protected readonly apiError = signal<string | null>(null);
  protected readonly previewImage = signal<CatalogImage | null>(null);
  protected readonly changed = signal(false);

  ngOnInit(): void {
    this.loadImages();
  }

  imageUrl(image: CatalogImage): string {
    return getCatalogImageUrl(image.imagePath);
  }

  isPrimary(image: CatalogImage, index: number): boolean {
    return index === 0;
  }

  cancel(): void {
    this.dialogRef.close({ changed: this.changed() });
  }

  onFileSelected(event: Event): void {
    const input = event.target as HTMLInputElement;
    const file = input.files?.[0];
    input.value = '';

    if (!file || this.uploading()) {
      return;
    }

    this.uploading.set(true);
    this.apiError.set(null);

    this.catalogService
      .uploadImage(this.data.catalog.productCatalogId, file)
      .pipe(finalize(() => this.uploading.set(false)))
      .subscribe({
        next: () => {
          this.changed.set(true);
          this.loadImages();
        },
        error: (error: unknown) => this.apiError.set(this.resolveErrorMessage(error))
      });
  }

  deleteImage(image: CatalogImage): void {
    if (this.busy()) {
      return;
    }

    this.busy.set(true);
    this.apiError.set(null);

    this.catalogService
      .deleteImage(image.productImageId)
      .pipe(finalize(() => this.busy.set(false)))
      .subscribe({
        next: () => {
          this.changed.set(true);
          if (this.previewImage()?.productImageId === image.productImageId) {
            this.previewImage.set(null);
          }
          this.loadImages();
        },
        error: (error: unknown) => this.apiError.set(this.resolveErrorMessage(error))
      });
  }

  setPrimary(image: CatalogImage): void {
    if (this.busy() || !this.isValidImageId(image.productImageId)) {
      return;
    }

    this.busy.set(true);
    this.apiError.set(null);

    this.catalogService
      .setPrimaryImage(image.productImageId)
      .pipe(finalize(() => this.busy.set(false)))
      .subscribe({
        next: (images) => {
          this.changed.set(true);
          this.applyImages(images);
        },
        error: (error: unknown) => this.apiError.set(this.resolveErrorMessage(error))
      });
  }

  moveImage(image: CatalogImage, direction: -1 | 1): void {
    if (this.busy() || !this.isValidImageId(image.productImageId)) {
      return;
    }

    const current = [...this.images()];
    const index = current.findIndex((item) => item.productImageId === image.productImageId);

    if (index < 0) {
      return;
    }

    const targetIndex = index + direction;
    if (targetIndex < 0 || targetIndex >= current.length) {
      return;
    }

    [current[index], current[targetIndex]] = [current[targetIndex], current[index]];

    const imageIds = current.map((item) => item.productImageId).filter((id) => this.isValidImageId(id));

    if (imageIds.length !== current.length) {
      this.apiError.set(this.translate.instant('CATALOG.IMAGES.ERRORS.INVALID_IMAGE_IDS'));
      return;
    }

    this.busy.set(true);
    this.apiError.set(null);

    this.catalogService
      .reorderImages(this.data.catalog.productCatalogId, imageIds)
      .pipe(finalize(() => this.busy.set(false)))
      .subscribe({
        next: (images) => {
          this.changed.set(true);
          this.applyImages(images);
        },
        error: (error: unknown) => this.apiError.set(this.resolveErrorMessage(error))
      });
  }

  openPreview(image: CatalogImage): void {
    this.previewImage.set(image);
  }

  closePreview(): void {
    this.previewImage.set(null);
  }

  private loadImages(): void {
    this.loading.set(true);
    this.catalogService
      .getImages(this.data.catalog.productCatalogId)
      .pipe(finalize(() => this.loading.set(false)))
      .subscribe({
        next: (images) => this.applyImages(images),
        error: (error: unknown) => this.apiError.set(this.resolveErrorMessage(error))
      });
  }

  private applyImages(images: CatalogImage[]): void {
    const sorted = [...images].sort((left, right) => {
      if (left.displayOrder !== right.displayOrder) {
        return left.displayOrder - right.displayOrder;
      }

      return left.productImageId - right.productImageId;
    });

    this.images.set(sorted);
  }

  private isValidImageId(imageId: number): boolean {
    return Number.isInteger(imageId) && imageId > 0;
  }

  private resolveErrorMessage(error: unknown): string {
    return this.catalogService.resolveErrorMessage(
      error,
      this.translate.instant('CATALOG.IMAGES.ERRORS.REQUEST_FAILED')
    );
  }
}
