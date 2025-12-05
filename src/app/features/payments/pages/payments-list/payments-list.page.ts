import { Component, OnInit } from '@angular/core';
import { PaymentService, Payee } from '@core/services/payment.service';
import { IonicModule } from '@ionic/angular';
import { RouterLink } from '@angular/router';
import { NgIf, NgFor } from '@angular/common';

@Component({
    selector: 'app-payments-list',
    templateUrl: './payments-list.page.html',
    styleUrls: ['./payments-list.page.scss'],
    imports: [IonicModule, RouterLink, NgIf, NgFor]
})
export class PaymentsListPage implements OnInit {
  payees: Payee[] = [];
  loading = true;

  constructor(private paymentService: PaymentService) {}

  ngOnInit() {
    this.loadPayees();
  }

  loadPayees() {
    this.loading = true;
    this.paymentService.getPayees().subscribe({
      next: (payees) => {
        this.payees = payees;
        this.loading = false;
      },
      error: () => {
        this.loading = false;
      }
    });
  }

  getCategoryIcon(category: string): string {
    switch (category) {
      case 'utility':
        return 'flash';
      case 'credit_card':
        return 'card';
      case 'loan':
        return 'document';
      default:
        return 'receipt';
    }
  }
}

