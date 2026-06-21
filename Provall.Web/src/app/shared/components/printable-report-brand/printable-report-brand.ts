import { Component } from '@angular/core';

import { PROVALL_LOGO_PATH } from '../../constants/branding.constants';

@Component({
  selector: 'app-printable-report-brand',
  template: `<img class="printable-report-brand" [src]="logoPath" alt="Provall" />`,
  styleUrl: './printable-report-brand.scss'
})
export class PrintableReportBrand {
  protected readonly logoPath = PROVALL_LOGO_PATH;
}
