import { Injectable } from '@angular/core';

import { systemPath } from '../../../core/constants/app-paths';
import { PdfExportLanguage } from '../../clients/models/pdf-export.models';
import { toPrintLang } from '../../clients/utils/print-lang.util';
import { TreasurySummary, TreasuryTransaction } from '../models/treasury.models';

const TREASURY_PRINT_KEY = 'provall-treasury-statement-print';

export interface TreasuryStatementPrintPayload {
  summary: TreasurySummary;
  transactions: TreasuryTransaction[];
  exportedAt: string;
}

@Injectable({
  providedIn: 'root'
})
export class TreasuryStatementPrintService {
  printStatement(
    summary: TreasurySummary,
    transactions: TreasuryTransaction[],
    language: PdfExportLanguage = 'AR'
  ): void {
    sessionStorage.setItem(
      TREASURY_PRINT_KEY,
      JSON.stringify({
        summary,
        transactions,
        exportedAt: new Date().toISOString()
      } satisfies TreasuryStatementPrintPayload)
    );
    window.open(systemPath(`/treasury/export/${toPrintLang(language)}?print=1`), '_blank', 'noopener,noreferrer');
  }

  readPayload(): TreasuryStatementPrintPayload | null {
    const raw = sessionStorage.getItem(TREASURY_PRINT_KEY);
    if (!raw) {
      return null;
    }
    sessionStorage.removeItem(TREASURY_PRINT_KEY);
    try {
      return JSON.parse(raw) as TreasuryStatementPrintPayload;
    } catch {
      return null;
    }
  }
}
