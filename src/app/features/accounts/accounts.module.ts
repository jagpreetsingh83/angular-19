import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonicModule } from '@ionic/angular';
import { AccountsRoutingModule } from './accounts-routing.module';
import { AccountsListPage } from './pages/accounts-list/accounts-list.page';
import { AccountDetailPage } from './pages/account-detail/account-detail.page';
import { SharedModule } from '@shared/shared.module';

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        IonicModule,
        AccountsRoutingModule,
        SharedModule,
        AccountsListPage,
        AccountDetailPage
    ]
})
export class AccountsModule { }

