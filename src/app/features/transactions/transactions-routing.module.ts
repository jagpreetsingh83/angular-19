import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { TransactionsListPage } from './pages/transactions-list/transactions-list.page';
import { TransactionDetailPage } from './pages/transaction-detail/transaction-detail.page';

const routes: Routes = [
  {
    path: '',
    component: TransactionsListPage
  },
  {
    path: ':id',
    component: TransactionDetailPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class TransactionsRoutingModule { }

