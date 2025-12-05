import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonicModule } from '@ionic/angular';
import { DashboardRoutingModule } from './dashboard-routing.module';
import { DashboardPage } from './pages/dashboard/dashboard.page';


@NgModule({
    imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    DashboardRoutingModule,
    DashboardPage
]
})
export class DashboardModule { }

