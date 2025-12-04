import { Component, OnInit } from '@angular/core';
import { CardService, Card } from '@core/services/card.service';
import { IonicModule } from '@ionic/angular';
import { NgIf, NgFor, TitleCasePipe, CurrencyPipe } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
    selector: 'app-cards-list',
    templateUrl: './cards-list.page.html',
    styleUrls: ['./cards-list.page.scss'],
    imports: [IonicModule, NgIf, NgFor, RouterLink, TitleCasePipe, CurrencyPipe]
})
export class CardsListPage implements OnInit {
  cards: Card[] = [];
  loading = true;

  constructor(private cardService: CardService) {}

  ngOnInit() {
    this.loadCards();
  }

  loadCards() {
    this.loading = true;
    this.cardService.getCards().subscribe({
      next: (cards) => {
        this.cards = cards;
        this.loading = false;
      },
      error: () => {
        this.loading = false;
      }
    });
  }

  getCardBrandIcon(brand: string): string {
    switch (brand) {
      case 'visa':
        return 'card';
      case 'mastercard':
        return 'card';
      case 'amex':
        return 'card';
      default:
        return 'card';
    }
  }
}

