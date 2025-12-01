import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { SettingsPage } from './pages/settings/settings.page';
import { ProfilePage } from './pages/profile/profile.page';
import { SecurityPage } from './pages/security/security.page';

const routes: Routes = [
  {
    path: '',
    component: SettingsPage
  },
  {
    path: 'profile',
    component: ProfilePage
  },
  {
    path: 'security',
    component: SecurityPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class SettingsRoutingModule { }

