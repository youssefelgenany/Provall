import { Component, input } from '@angular/core';

@Component({
  selector: 'app-provall-form-field',
  imports: [],
  templateUrl: './provall-form-field.html',
  styleUrl: './provall-form-field.scss'
})
export class ProvallFormField {
  readonly label = input.required<string>();
  readonly error = input<string | null>(null);
  readonly hint = input<string | null>(null);
  readonly controlId = input.required<string>();
}
