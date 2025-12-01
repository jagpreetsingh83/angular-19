import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { IonicModule } from '@ionic/angular';
import { SettingsRoutingModule } from './settings-routing.module';
import { SettingsPage } from './pages/settings/settings.page';
import { ProfilePage } from './pages/profile/profile.page';
import { SecurityPage } from './pages/security/security.page';
import { SharedModule } from '@shared/shared.module';

@NgModule({
  declarations: [
    SettingsPage,
    ProfilePage,
    SecurityPage
  ],
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    IonicModule,
    SettingsRoutingModule,
    SharedModule
  ]
})
export class SettingsModule { }

