import { Injectable, inject } from '@angular/core';

import { Observable, map } from 'rxjs';



import { ApiService } from '../../../core/services/api.service';

import { ApiResponse } from '../../../core/models/api-response.model';

import {

  CreateOpeningBalanceRequest,

  CreateTreasuryDepositRequest,

  CreateTreasuryWithdrawalRequest,

  TreasuryPinStatus,

  TreasurySummary,

  TreasuryTransaction,

  TreasuryTransactionFilter

} from '../models/treasury.models';

import {

  buildTreasuryQueryParams,

  normalizeTreasuryPinStatus,

  normalizeTreasurySummary,

  normalizeTreasuryTransaction,

  toCreateDepositPayload,

  toCreateWithdrawalPayload,

  toOpeningBalancePayload,

  sortTreasuryTransactionsByCreatedAt

} from '../utils/treasury-api.util';



@Injectable({

  providedIn: 'root'

})

export class TreasuryService {

  private readonly api = inject(ApiService);



  getPinStatus(): Observable<TreasuryPinStatus> {

    return this.api

      .get<unknown>('treasury/pin-status')

      .pipe(map((response) => normalizeTreasuryPinStatus(this.unwrap(response))));

  }



  verifyPin(pin: string): Observable<void> {

    return this.api.post<unknown>('treasury/verify-pin', { pin }).pipe(map(() => undefined));

  }



  setPin(pin: string): Observable<void> {

    return this.api.post<unknown>('treasury/set-pin', { pin }).pipe(map(() => undefined));

  }



  getSummary(): Observable<TreasurySummary> {

    return this.api

      .get<unknown>('treasury/summary')

      .pipe(map((response) => normalizeTreasurySummary(this.unwrap(response))));

  }



  getTransactions(filter: TreasuryTransactionFilter = {}): Observable<TreasuryTransaction[]> {

    const query = new URLSearchParams(buildTreasuryQueryParams(filter)).toString();

    const path = query ? `treasury/transactions?${query}` : 'treasury/transactions';



    return this.api.get<unknown[]>(path).pipe(

      map((response) => {

        const rows = this.unwrap(response);

        const transactions = Array.isArray(rows) ? rows.map(normalizeTreasuryTransaction) : [];

        return sortTreasuryTransactionsByCreatedAt(transactions);

      })

    );

  }



  createDeposit(request: CreateTreasuryDepositRequest): Observable<TreasuryTransaction> {

    return this.api

      .post<unknown>('treasury/deposit', toCreateDepositPayload(request))

      .pipe(map((response) => normalizeTreasuryTransaction(this.unwrap(response))));

  }



  createWithdrawal(request: CreateTreasuryWithdrawalRequest): Observable<TreasuryTransaction> {

    return this.api

      .post<unknown>('treasury/withdraw', toCreateWithdrawalPayload(request))

      .pipe(map((response) => normalizeTreasuryTransaction(this.unwrap(response))));

  }



  setOpeningBalance(request: CreateOpeningBalanceRequest): Observable<TreasuryTransaction> {

    return this.api

      .post<unknown>('treasury/opening-balance', toOpeningBalancePayload(request))

      .pipe(map((response) => normalizeTreasuryTransaction(this.unwrap(response))));

  }



  private unwrap<T>(response: ApiResponse<T>): T {

    if (!response.success || response.data == null) {

      throw new Error(response.message || 'Treasury request failed.');

    }



    return response.data;

  }

}


