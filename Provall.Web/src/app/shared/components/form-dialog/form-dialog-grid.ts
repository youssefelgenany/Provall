import { Component } from '@angular/core';

@Component({
  selector: 'provall-form-dialog-grid',
  template: `
    <div class="provall-form-grid">
      <ng-content />
    </div>
  `
})
export class FormDialogGrid {}
