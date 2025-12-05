import { Component, OnInit } from '@angular/core';
import { AccountService, Account } from '@core/services/account.service';
import { TransactionService, Transaction } from '@core/services/transaction.service';
import { AuthService } from '@core/services/auth.service';
import { IonicModule } from '@ionic/angular';
import { RouterLink } from '@angular/router';
import { NgIf, NgFor, DatePipe } from '@angular/common';

@Component({
    selector: 'app-dashboard',
    templateUrl: './dashboard.page.html',
    styleUrls: ['./dashboard.page.scss'],
    imports: [IonicModule, RouterLink, NgIf, NgFor, DatePipe]
})
export class DashboardPage implements OnInit {
  user: any;
  accounts: Account[] = [];
  recentTransactions: Transaction[] = [];
  totalBalance = 0;
  loading = true;

  constructor(
    private accountService: AccountService,
    private transactionService: TransactionService,
    private authService: AuthService
  ) {}

  ngOnInit() {
    this.user = this.authService.getUser();
    this.loadDashboardData();
  }

  loadDashboardData() {
    this.loading = true;
    
    this.accountService.getAccounts().subscribe(accounts => {
      this.accounts = accounts;
      this.calculateTotalBalance();
    });

    this.transactionService.getTransactions().subscribe(transactions => {
      this.recentTransactions = transactions.slice(0, 5);
      this.loading = false;
    });
  }

  calculateTotalBalance() {
    this.totalBalance = this.accounts.reduce((sum, account) => sum + account.balance, 0);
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

