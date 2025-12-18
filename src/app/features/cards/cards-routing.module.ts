import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';



const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./pages/cards-list/cards-list.page').then(m => m.CardsListPage)
  },
  {
    path: ':id',
    loadComponent: () => import('./pages/card-detail/card-detail.page').then(m => m.CardDetailPage)
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class CardsRoutingModule { }

