import { Component, inject, OnInit, signal } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';

import { PrintPageHint } from '../../../../shared/components/print-page-hint/print-page-hint';
import { ClientsListPrintable } from '../../components/clients-list-printable/clients-list-printable';
import { parsePrintLang, PrintLang } from '../../utils/print-lang.util';
import { Client } from '../../models/clients.models';
import { ClientReportPrintService } from '../../services/client-report-print.service';
import { ClientsService } from '../../services/clients.service';
import { matchesClientSearch } from '../../utils/clients-api.util';

@Component({
  selector: 'app-clients-list-print-page',
  imports: [MatButtonModule, MatIconModule, MatProgressSpinnerModule, ClientsListPrintable, PrintPageHint],
  templateUrl: './clients-list-print-page.html',
  styleUrl: './clients-list-print-page.scss'
})
export class ClientsListPrintPage implements OnInit {
  private readonly route = inject(ActivatedRoute);
  private readonly clientsService = inject(ClientsService);
  private readonly clientReportPrint = inject(ClientReportPrintService);

  protected readonly loading = signal(true);
  protected readonly loadError = signal(false);
  protected readonly clients = signal<Client[]>([]);
  protected readonly exportedAt = signal(new Date());
  protected readonly autoPrint = signal(false);
  protected readonly lang = signal<PrintLang>('ar');

  ngOnInit(): void {
    const lang = parsePrintLang(this.route.snapshot.paramMap.get('lang'));
    const searchQuery = this.route.snapshot.queryParamMap.get('q') ?? '';
    this.autoPrint.set(this.route.snapshot.queryParamMap.get('print') === '1');

    if (!lang) {
      this.loadError.set(true);
      this.loading.set(false);
      return;
    }

    this.lang.set(lang);

    const payload = this.clientReportPrint.readClientsListPrintPayload();
    if (payload) {
      this.clients.set(payload.clients);
      this.exportedAt.set(new Date(payload.exportedAt));
      this.loading.set(false);
      this.triggerAutoPrint();
      return;
    }

    this.clientsService.getClients().subscribe({
      next: (clients) => {
        this.clients.set(
          clients
            .filter((client) => matchesClientSearch(client, searchQuery))
            .sort((a, b) => a.clientNameEn.localeCompare(b.clientNameEn))
        );
        this.exportedAt.set(new Date());
        this.loading.set(false);
        this.triggerAutoPrint();
      },
      error: () => {
        this.loadError.set(true);
        this.loading.set(false);
      }
    });
  }

  print(): void {
    window.print();
  }

  private triggerAutoPrint(): void {
    if (this.autoPrint()) {
      setTimeout(() => window.print(), 400);
    }
  }
}
