import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { delay } from 'rxjs/operators';

export interface Card {
  id: string;
  cardNumber: string;
  cardHolderName: string;
  expiryDate: string;
  cvv: string;
  type: 'debit' | 'credit';
  brand: 'visa' | 'mastercard' | 'amex';
  status: 'active' | 'blocked' | 'expired';
  dailyLimit: number;
  monthlyLimit: number;
  availableLimit?: number;
  accountId: string;
}

@Injectable({
  providedIn: 'root'
})
export class CardService {
  private mockCards: Card[] = [
    {
      id: '1',
      cardNumber: '4532 **** **** 1234',
      cardHolderName: 'JOHN DOE',
      expiryDate: '12/25',
      cvv: '***',
      type: 'debit',
      brand: 'visa',
      status: 'active',
      dailyLimit: 5000,
      monthlyLimit: 20000,
      availableLimit: 20000,
      accountId: '1'
    },
    {
      id: '2',
      cardNumber: '5500 **** **** 5678',
      cardHolderName: 'JOHN DOE',
      expiryDate: '08/26',
      cvv: '***',
      type: 'credit',
      brand: 'mastercard',
      status: 'active',
      dailyLimit: 10000,
      monthlyLimit: 50000,
      availableLimit: 47654.33,
      accountId: '3'
    }
  ];

  getCards(): Observable<Card[]> {
    return of(this.mockCards).pipe(delay(500));
  }

  getCardById(id: string): Observable<Card | undefined> {
    const card = this.mockCards.find(c => c.id === id);
    return of(card).pipe(delay(300));
  }

  blockCard(id: string): Observable<{ success: boolean; message: string }> {
    return new Observable(observer => {
      setTimeout(() => {
        const card = this.mockCards.find(c => c.id === id);
        if (card) {
          card.status = 'blocked';
        }
        observer.next({ success: true, message: 'Card blocked successfully' });
        observer.complete();
      }, 1000);
    });
  }

  unblockCard(id: string): Observable<{ success: boolean; message: string }> {
    return new Observable(observer => {
      setTimeout(() => {
        const card = this.mockCards.find(c => c.id === id);
        if (card) {
          card.status = 'active';
        }
        observer.next({ success: true, message: 'Card unblocked successfully' });
        observer.complete();
      }, 1000);
    });
  }

  updateLimits(id: string, dailyLimit: number, monthlyLimit: number): Observable<{ success: boolean; message: string }> {
    return new Observable(observer => {
      setTimeout(() => {
        const card = this.mockCards.find(c => c.id === id);
        if (card) {
          card.dailyLimit = dailyLimit;
          card.monthlyLimit = monthlyLimit;
        }
        observer.next({ success: true, message: 'Limits updated successfully' });
        observer.complete();
      }, 1000);
    });
  }
}

