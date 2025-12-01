import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { IonicModule } from '@ionic/angular';
import { CardsRoutingModule } from './cards-routing.module';
import { CardsListPage } from './pages/cards-list/cards-list.page';
import { CardDetailPage } from './pages/card-detail/card-detail.page';
import { SharedModule } from '@shared/shared.module';

@NgModule({
  declarations: [
    CardsListPage,
    CardDetailPage
  ],
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    IonicModule,
    CardsRoutingModule,
    SharedModule
  ]
})
export class CardsModule { }

