import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { delay } from 'rxjs/operators';

export interface Account {
  id: string;
  accountNumber: string;
  accountType: 'checking' | 'savings' | 'credit' | 'loan';
  accountName: string;
  balance: number;
  currency: string;
  availableBalance?: number;
  interestRate?: number;
  lastUpdated: Date;
}

@Injectable({
  providedIn: 'root'
})
export class AccountService {
  private mockAccounts: Account[] = [
    {
      id: '1',
      accountNumber: '****1234',
      accountType: 'checking',
      accountName: 'Primary Checking',
      balance: 12543.67,
      currency: 'USD',
      availableBalance: 12543.67,
      lastUpdated: new Date()
    },
    {
      id: '2',
      accountNumber: '****5678',
      accountType: 'savings',
      accountName: 'Savings Account',
      balance: 45678.90,
      currency: 'USD',
      availableBalance: 45678.90,
      interestRate: 2.5,
      lastUpdated: new Date()
    },
    {
      id: '3',
      accountNumber: '****9012',
      accountType: 'credit',
      accountName: 'Credit Card',
      balance: -2345.67,
      currency: 'USD',
      availableBalance: 7654.33,
      lastUpdated: new Date()
    }
  ];

  getAccounts(): Observable<Account[]> {
    return of(this.mockAccounts).pipe(delay(500));
  }

  getAccountById(id: string): Observable<Account | undefined> {
    const account = this.mockAccounts.find(acc => acc.id === id);
    return of(account).pipe(delay(300));
  }

  getTotalBalance(): Observable<number> {
    const total = this.mockAccounts.reduce((sum, acc) => sum + acc.balance, 0);
    return of(total).pipe(delay(200));
  }
}

