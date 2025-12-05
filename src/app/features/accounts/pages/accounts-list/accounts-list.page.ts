import { Component, OnInit } from '@angular/core';
import { AccountService, Account } from '@core/services/account.service';
import { IonicModule } from '@ionic/angular';
import { NgIf, NgFor, TitleCasePipe } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
    selector: 'app-accounts-list',
    templateUrl: './accounts-list.page.html',
    styleUrls: ['./accounts-list.page.scss'],
    imports: [IonicModule, NgIf, NgFor, RouterLink, TitleCasePipe]
})
export class AccountsListPage implements OnInit {
  accounts: Account[] = [];
  loading = true;

  constructor(private accountService: AccountService) {}

  ngOnInit() {
    this.loadAccounts();
  }

  loadAccounts() {
    this.loading = true;
    this.accountService.getAccounts().subscribe({
      next: (accounts) => {
        this.accounts = accounts;
        this.loading = false;
      },
      error: () => {
        this.loading = false;
      }
    });
  }

  formatCurrency(amount: number): string {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD'
    }).format(amount);
  }

  getAccountTypeIcon(type: string): string {
    switch (type) {
      case 'checking':
        return 'wallet';
      case 'savings':
        return 'cash';
      case 'credit':
        return 'card';
      case 'loan':
        return 'document';
      default:
        return 'wallet';
    }
  }
}

