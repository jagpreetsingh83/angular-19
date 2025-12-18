import { provideZoneChangeDetection, importProvidersFrom } from "@angular/core";
import { platformBrowserDynamic } from '@angular/platform-browser-dynamic';

import { HTTP_INTERCEPTORS, HttpClientModule } from "@angular/common/http";
import { authInterceptor } from "./app/core/interceptors/auth.interceptor";
import { errorInterceptor } from "./app/core/interceptors/error.interceptor";
import { BrowserModule, bootstrapApplication } from "@angular/platform-browser";
import { CommonModule } from "@angular/common";
import { BrowserAnimationsModule } from "@angular/platform-browser/animations";
import { IonicModule } from "@ionic/angular";
import { AppRoutingModule } from "./app/app-routing.module";
import { AppComponent } from "./app/app.component";

bootstrapApplication(AppComponent, {
    providers: [
        importProvidersFrom(BrowserModule, CommonModule, BrowserAnimationsModule, HttpClientModule, IonicModule.forRoot({
            mode: 'md',
            backButtonText: '',
            backButtonIcon: 'arrow-back'
        }), AppRoutingModule),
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
    ]
})
  .catch(err => console.error(err));
