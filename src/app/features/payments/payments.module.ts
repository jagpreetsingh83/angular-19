import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { IonicModule } from '@ionic/angular';
import { PaymentsRoutingModule } from './payments-routing.module';
import { PaymentsListPage } from './pages/payments-list/payments-list.page';
import { MakePaymentPage } from './pages/make-payment/make-payment.page';
import { AddPayeePage } from './pages/add-payee/add-payee.page';


@NgModule({
    imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    IonicModule,
    PaymentsRoutingModule,
    PaymentsListPage,
    MakePaymentPage,
    AddPayeePage
]
})
export class PaymentsModule { }

