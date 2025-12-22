import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';



const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./pages/transactions-list/transactions-list.page').then(m => m.TransactionsListPage)
  },
  {
    path: ':id',
    loadComponent: () => import('./pages/transaction-detail/transaction-detail.page').then(m => m.TransactionDetailPage)
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class TransactionsRoutingModule { }

