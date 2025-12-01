import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonicModule } from '@ionic/angular';
import { TransactionsRoutingModule } from './transactions-routing.module';
import { TransactionsListPage } from './pages/transactions-list/transactions-list.page';
import { TransactionDetailPage } from './pages/transaction-detail/transaction-detail.page';
import { SharedModule } from '@shared/shared.module';

@NgModule({
  declarations: [
    TransactionsListPage,
    TransactionDetailPage
  ],
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    TransactionsRoutingModule,
    SharedModule
  ]
})
export class TransactionsModule { }

