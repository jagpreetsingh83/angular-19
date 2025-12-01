import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { delay } from 'rxjs/operators';

export interface TransferRequest {
  fromAccountId: string;
  toAccountId?: string;
  toAccountNumber?: string;
  toAccountName?: string;
  toBankName?: string;
  toBankRouting?: string;
  amount: number;
  currency: string;
  description?: string;
  transferType: 'internal' | 'external';
}

export interface TransferResponse {
  id: string;
  status: 'success' | 'pending' | 'failed';
  message: string;
  transactionId?: string;
}

@Injectable({
  providedIn: 'root'
})
export class TransferService {
  transfer(request: TransferRequest): Observable<TransferResponse> {
    return new Observable(observer => {
      setTimeout(() => {
        const response: TransferResponse = {
          id: 'TRF-' + Date.now(),
          status: 'success',
          message: 'Transfer completed successfully',
          transactionId: 'TXN-' + Date.now()
        };
        observer.next(response);
        observer.complete();
      }, 2000);
    });
  }

  validateAccount(accountNumber: string): Observable<{ valid: boolean; accountName?: string }> {
    return new Observable(observer => {
      setTimeout(() => {
        observer.next({
          valid: true,
          accountName: 'John Doe'
        });
        observer.complete();
      }, 1000);
    });
  }
}

