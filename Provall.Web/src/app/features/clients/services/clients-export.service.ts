import { Injectable, inject } from '@angular/core';
import { map, Observable, of, switchMap } from 'rxjs';

import { Client } from '../models/clients.models';
import { PdfExportLanguage } from '../models/pdf-export.models';
import { ClientReportPrintService } from './client-report-print.service';
import { ClientsService } from './clients.service';

@Injectable({
  providedIn: 'root'
})
export class ClientsExportService {
  private readonly clientReportPrint = inject(ClientReportPrintService);

  constructor(private readonly clientsService: ClientsService) {}

  exportClientsList(clients: Client[], language: PdfExportLanguage): Observable<void> {
    this.clientReportPrint.printClientsList(clients, language);
    return of(undefined);
  }

  exportAllClientsFiltered(
    filterFn: (client: Client) => boolean,
    language: PdfExportLanguage
  ): Observable<void> {
    return this.clientsService.getClients().pipe(
      map((clients) => clients.filter(filterFn)),
      switchMap((clients) => this.exportClientsList(clients, language))
    );
  }

  exportClientReport(clientId: number, language: PdfExportLanguage): Observable<void> {
    this.clientReportPrint.printClientReport(clientId, language);
    return of(undefined);
  }
}
