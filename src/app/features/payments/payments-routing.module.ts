import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { PaymentsListPage } from './pages/payments-list/payments-list.page';
import { MakePaymentPage } from './pages/make-payment/make-payment.page';
import { AddPayeePage } from './pages/add-payee/add-payee.page';

const routes: Routes = [
  {
    path: '',
    component: PaymentsListPage
  },
  {
    path: 'make-payment',
    component: MakePaymentPage
  },
  {
    path: 'add-payee',
    component: AddPayeePage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class PaymentsRoutingModule { }

