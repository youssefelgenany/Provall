import { Component, OnInit, inject } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';

/** Legacy route: redirect into product detail with edit sheet. */
@Component({
  selector: 'app-edit-batch',
  template: ''
})
export class EditBatch implements OnInit {
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);

  ngOnInit(): void {
    const productId = this.route.snapshot.paramMap.get('id');
    const batchId = this.route.snapshot.paramMap.get('batchId');

    if (productId && batchId) {
      void this.router.navigate(['/inventory', productId], {
        queryParams: { editBatch: batchId },
        replaceUrl: true
      });
      return;
    }

    void this.router.navigate(['/inventory'], { replaceUrl: true });
  }
}
