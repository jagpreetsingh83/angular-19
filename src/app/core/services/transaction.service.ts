import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { delay } from 'rxjs/operators';

export interface Transaction {
  id: string;
  accountId: string;
  accountNumber: string;
  type: 'debit' | 'credit' | 'transfer' | 'payment';
  amount: number;
  currency: string;
  description: string;
  category?: string;
  date: Date;
  status: 'completed' | 'pending' | 'failed';
  merchant?: string;
  reference?: string;
}

@Injectable({
  providedIn: 'root'
})
export class TransactionService {
  private mockTransactions: Transaction[] = [
    {
      id: '1',
      accountId: '1',
      accountNumber: '****1234',
      type: 'debit',
      amount: -125.50,
      currency: 'USD',
      description: 'Grocery Store Purchase',
      category: 'Food & Dining',
      date: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000),
      status: 'completed',
      merchant: 'Whole Foods',
      reference: 'TXN-001'
    },
    {
      id: '2',
      accountId: '1',
      accountNumber: '****1234',
      type: 'credit',
      amount: 2500.00,
      currency: 'USD',
      description: 'Salary Deposit',
      category: 'Income',
      date: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000),
      status: 'completed',
      reference: 'TXN-002'
    },
    {
      id: '3',
      accountId: '2',
      accountNumber: '****5678',
      type: 'transfer',
      amount: -500.00,
      currency: 'USD',
      description: 'Transfer to Checking',
      date: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000),
      status: 'completed',
      reference: 'TXN-003'
    },
    {
      id: '4',
      accountId: '1',
      accountNumber: '****1234',
      type: 'payment',
      amount: -89.99,
      currency: 'USD',
      description: 'Electric Bill Payment',
      category: 'Utilities',
      date: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000),
      status: 'completed',
      merchant: 'Electric Company',
      reference: 'TXN-004'
    },
    {
      id: '5',
      accountId: '3',
      accountNumber: '****9012',
      type: 'debit',
      amount: -45.20,
      currency: 'USD',
      description: 'Gas Station',
      category: 'Transportation',
      date: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000),
      status: 'completed',
      merchant: 'Shell',
      reference: 'TXN-005'
    }
  ];

  getTransactions(accountId?: string): Observable<Transaction[]> {
    let transactions = this.mockTransactions;
    if (accountId) {
      transactions = transactions.filter(t => t.accountId === accountId);
    }
    return of(transactions.sort((a, b) => b.date.getTime() - a.date.getTime())).pipe(delay(500));
  }

  getTransactionById(id: string): Observable<Transaction | undefined> {
    const transaction = this.mockTransactions.find(t => t.id === id);
    return of(transaction).pipe(delay(300));
  }

  getTransactionsByDateRange(startDate: Date, endDate: Date): Observable<Transaction[]> {
    const filtered = this.mockTransactions.filter(t => 
      t.date >= startDate && t.date <= endDate
    );
    return of(filtered.sort((a, b) => b.date.getTime() - a.date.getTime())).pipe(delay(500));
  }
}

