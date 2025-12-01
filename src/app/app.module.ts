import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { CommonModule } from '@angular/common';
import { HttpClientModule, HTTP_INTERCEPTORS } from '@angular/common/http';
import { IonicModule } from '@ionic/angular';
import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { authInterceptor } from './core/interceptors/auth.interceptor';
import { errorInterceptor } from './core/interceptors/error.interceptor';
import { addIcons } from 'ionicons';
import { 
  addOutline, 
  receiptOutline, 
  receipt,
  chevronForwardOutline,
  settingsOutline,
  eyeOutline,
  arrowDownCircle,
  arrowUpCircle,
  cardOutline,
  card,
  flashOutline,
  flash,
  documentOutline,
  document,
  logOutOutline,
  helpCircleOutline,
  informationCircleOutline,
  arrowBackOutline,
  personOutline,
  person,
  lockClosedOutline,
  lockClosed,
  notificationsOutline,
  lockOpenOutline,
  swapHorizontalOutline,
  walletOutline,
  listOutline,
  fingerPrintOutline
} from 'ionicons/icons';

// Add all icons used in the application
addIcons({
  'add-outline': addOutline,
  'receipt-outline': receiptOutline,
  'receipt': receipt,
  'chevron-forward-outline': chevronForwardOutline,
  'settings-outline': settingsOutline,
  'eye-outline': eyeOutline,
  'arrow-down-circle': arrowDownCircle,
  'arrow-up-circle': arrowUpCircle,
  'card-outline': cardOutline,
  'card': card,
  'flash': flash,
  'flash-outline': flashOutline,
  'document': document,
  'document-outline': documentOutline,
  'log-out-outline': logOutOutline,
  'help-circle-outline': helpCircleOutline,
  'information-circle-outline': informationCircleOutline,
  'arrow-back': arrowBackOutline,
  'person-outline': personOutline,
  'person': person,
  'lock-closed-outline': lockClosedOutline,
  'lock-closed': lockClosed,
  'notifications-outline': notificationsOutline,
  'lock-open-outline': lockOpenOutline,
  'swap-horizontal-outline': swapHorizontalOutline,
  'wallet-outline': walletOutline,
  'list-outline': listOutline,
  'finger-print-outline': fingerPrintOutline
});

@NgModule({
  declarations: [
    AppComponent
  ],
  imports: [
    BrowserModule,
    CommonModule,
    BrowserAnimationsModule,
    HttpClientModule,
    IonicModule.forRoot({
      mode: 'md',
      backButtonText: '',
      backButtonIcon: 'arrow-back'
    }),
    AppRoutingModule
  ],
  providers: [
    {
      provide: HTTP_INTERCEPTORS,
      useClass: authInterceptor,
      multi: true
    },
    {
      provide: HTTP_INTERCEPTORS,
      useClass: errorInterceptor,
      multi: true
    }
  ],
  bootstrap: [AppComponent]
})
export class AppModule { }

