import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { IonicModule } from '@ionic/angular';
import { TransfersRoutingModule } from './transfers-routing.module';
import { TransferPage } from './pages/transfer/transfer.page';
import { SharedModule } from '@shared/shared.module';

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        ReactiveFormsModule,
        IonicModule,
        TransfersRoutingModule,
        SharedModule,
        TransferPage
    ]
})
export class TransfersModule { }

