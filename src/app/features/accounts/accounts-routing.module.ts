import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AccountsListPage } from './pages/accounts-list/accounts-list.page';
import { AccountDetailPage } from './pages/account-detail/account-detail.page';

const routes: Routes = [
  {
    path: '',
    component: AccountsListPage
  },
  {
    path: ':id',
    component: AccountDetailPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class AccountsRoutingModule { }

