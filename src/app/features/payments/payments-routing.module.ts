import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';




const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./pages/payments-list/payments-list.page').then(m => m.PaymentsListPage)
  },
  {
    path: 'make-payment',
    loadComponent: () => import('./pages/make-payment/make-payment.page').then(m => m.MakePaymentPage)
  },
  {
    path: 'add-payee',
    loadComponent: () => import('./pages/add-payee/add-payee.page').then(m => m.AddPayeePage)
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class PaymentsRoutingModule { }

