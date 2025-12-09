import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';



const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./pages/accounts-list/accounts-list.page').then(m => m.AccountsListPage)
  },
  {
    path: ':id',
    loadComponent: () => import('./pages/account-detail/account-detail.page').then(m => m.AccountDetailPage)
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class AccountsRoutingModule { }

