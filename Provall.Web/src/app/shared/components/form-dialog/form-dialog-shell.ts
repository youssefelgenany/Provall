import { Component, input, output } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'provall-form-dialog-shell',
  imports: [MatButtonModule, MatIconModule],
  templateUrl: './form-dialog-shell.html',
  styleUrl: './form-dialog-shell.scss'
})
export class FormDialogShell {
  readonly title = input.required<string>();
  readonly subtitle = input('');
  readonly closeAriaLabel = input('Close');
  readonly hideHeaderText = input(false);

  readonly closed = output<void>();
}
