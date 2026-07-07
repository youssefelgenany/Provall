import { Injectable } from '@angular/core';

import { systemPath } from '../../../core/constants/app-paths';
import { PdfExportLanguage } from '../models/pdf-export.models';
import { toPrintLang } from '../utils/print-lang.util';
import { Client } from '../models/clients.models';

const CLIENTS_LIST_PRINT_KEY = 'provall-clients-list-print';

@Injectable({
  providedIn: 'root'
})
export class ClientReportPrintService {
  printClientReport(clientId: number, language: PdfExportLanguage = 'AR'): void {
    window.open(
      systemPath(`/clients/${clientId}/report/${toPrintLang(language)}?print=1`),
      '_blank',
      'noopener,noreferrer'
    );
  }

  printClientsList(clients: Client[], language: PdfExportLanguage = 'AR'): void {
    sessionStorage.setItem(
      CLIENTS_LIST_PRINT_KEY,
      JSON.stringify({
        clients,
        exportedAt: new Date().toISOString()
      })
    );
    window.open(systemPath(`/clients/export/${toPrintLang(language)}?print=1`), '_blank', 'noopener,noreferrer');
  }

  readClientsListPrintPayload(): { clients: Client[]; exportedAt: string } | null {
    const raw = sessionStorage.getItem(CLIENTS_LIST_PRINT_KEY);
    if (!raw) {
      return null;
    }

    sessionStorage.removeItem(CLIENTS_LIST_PRINT_KEY);

    try {
      return JSON.parse(raw) as { clients: Client[]; exportedAt: string };
    } catch {
      return null;
    }
  }
}
