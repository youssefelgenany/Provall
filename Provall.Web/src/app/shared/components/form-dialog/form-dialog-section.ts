import { Component, input } from '@angular/core';

@Component({
  selector: 'provall-form-dialog-section',
  template: `
    <section class="provall-form-section">
      @if (title()) {
        <h3 class="provall-form-section__title">{{ title() }}</h3>
      }
      <div class="provall-form-section__content">
        <ng-content />
      </div>
    </section>
  `,
  styles: `
    :host {
      display: block;
    }
  `
})
export class FormDialogSection {
  readonly title = input('');
}
