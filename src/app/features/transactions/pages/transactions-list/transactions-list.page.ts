import { Component, OnInit } from '@angular/core';
import { TransactionService, Transaction } from '@core/services/transaction.service';
import { AccountService } from '@core/services/account.service';
import { IonicModule } from '@ionic/angular';
import { FormsModule } from '@angular/forms';
import { NgIf, NgFor, DatePipe } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
    selector: 'app-transactions-list',
    templateUrl: './transactions-list.page.html',
    styleUrls: ['./transactions-list.page.scss'],
    imports: [IonicModule, FormsModule, NgIf, NgFor, RouterLink, DatePipe]
})
export class TransactionsListPage implements OnInit {
  transactions: Transaction[] = [];
  filteredTransactions: Transaction[] = [];
  loading = true;
  searchTerm = '';
  selectedAccount = 'all';

  constructor(
    private transactionService: TransactionService,
    private accountService: AccountService
  ) {}

  ngOnInit() {
    this.loadTransactions();
  }

  loadTransactions() {
    this.loading = true;
    this.transactionService.getTransactions().subscribe({
      next: (transactions) => {
        this.transactions = transactions;
        this.filteredTransactions = transactions;
        this.loading = false;
      },
      error: () => {
        this.loading = false;
      }
    });
  }

  onSearchChange(event: any) {
    this.searchTerm = event.detail.value;
    this.applyFilters();
  }

  onAccountChange(event: any) {
    this.selectedAccount = event.detail.value;
    this.applyFilters();
  }

  applyFilters() {
    this.filteredTransactions = this.transactions.filter(transaction => {
      const matchesSearch = !this.searchTerm || 
        transaction.description.toLowerCase().includes(this.searchTerm.toLowerCase()) ||
        transaction.accountNumber.includes(this.searchTerm);
      
      const matchesAccount = this.selectedAccount === 'all' || 
        transaction.accountId === this.selectedAccount;
      
      return matchesSearch && matchesAccount;
    });
  }

  formatCurrency(amount: number): string {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD'
    }).format(amount);
  }
}

