import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { CardsListPage } from './pages/cards-list/cards-list.page';
import { CardDetailPage } from './pages/card-detail/card-detail.page';

const routes: Routes = [
  {
    path: '',
    component: CardsListPage
  },
  {
    path: ':id',
    component: CardDetailPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class CardsRoutingModule { }

