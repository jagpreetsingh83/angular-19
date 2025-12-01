import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { AccountService, Account } from '@core/services/account.service';
import { TransactionService, Transaction } from '@core/services/transaction.service';

@Component({
  selector: 'app-account-detail',
  standalone: false,
  templateUrl: './account-detail.page.html',
  styleUrls: ['./account-detail.page.scss']
})
export class AccountDetailPage implements OnInit {
  account: Account | undefined;
  transactions: Transaction[] = [];
  loading = true;

  constructor(
    private route: ActivatedRoute,
    private accountService: AccountService,
    private transactionService: TransactionService
  ) {}

  ngOnInit() {
    const accountId = this.route.snapshot.paramMap.get('id');
    if (accountId) {
      this.loadAccount(accountId);
      this.loadTransactions(accountId);
    }
  }

  loadAccount(id: string) {
    this.accountService.getAccountById(id).subscribe(account => {
      this.account = account;
    });
  }

  loadTransactions(accountId: string) {
    this.loading = true;
    this.transactionService.getTransactions(accountId).subscribe({
      next: (transactions) => {
        this.transactions = transactions;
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
}

