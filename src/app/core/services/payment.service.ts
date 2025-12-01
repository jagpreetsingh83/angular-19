import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { delay } from 'rxjs/operators';

export interface Payee {
  id: string;
  name: string;
  accountNumber: string;
  category: 'utility' | 'credit_card' | 'loan' | 'other';
  bankName?: string;
  nickname?: string;
}

export interface PaymentRequest {
  payeeId: string;
  accountId: string;
  amount: number;
  currency: string;
  description?: string;
  scheduledDate?: Date;
}

export interface PaymentResponse {
  id: string;
  status: 'success' | 'pending' | 'failed';
  message: string;
  transactionId?: string;
}

@Injectable({
  providedIn: 'root'
})
export class PaymentService {
  private mockPayees: Payee[] = [
    {
      id: '1',
      name: 'Electric Company',
      accountNumber: 'ELC-123456',
      category: 'utility',
      nickname: 'Electric Bill'
    },
    {
      id: '2',
      name: 'Water Department',
      accountNumber: 'WTR-789012',
      category: 'utility',
      nickname: 'Water Bill'
    },
    {
      id: '3',
      name: 'Credit Card Company',
      accountNumber: 'CC-345678',
      category: 'credit_card',
      nickname: 'Credit Card Payment'
    }
  ];

  getPayees(): Observable<Payee[]> {
    return of(this.mockPayees).pipe(delay(500));
  }

  addPayee(payee: Omit<Payee, 'id'>): Observable<Payee> {
    return new Observable(observer => {
      setTimeout(() => {
        const newPayee: Payee = {
          ...payee,
          id: 'PAYEE-' + Date.now()
        };
        this.mockPayees.push(newPayee);
        observer.next(newPayee);
        observer.complete();
      }, 1000);
    });
  }

  makePayment(request: PaymentRequest): Observable<PaymentResponse> {
    return new Observable(observer => {
      setTimeout(() => {
        const response: PaymentResponse = {
          id: 'PAY-' + Date.now(),
          status: 'success',
          message: 'Payment processed successfully',
          transactionId: 'TXN-' + Date.now()
        };
        observer.next(response);
        observer.complete();
      }, 2000);
    });
  }
}

