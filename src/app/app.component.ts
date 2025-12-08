import { Component, OnInit } from '@angular/core';
import { Platform, IonicModule } from '@ionic/angular';
import { App } from '@capacitor/app';
import { StatusBar, Style } from '@capacitor/status-bar';
import { SplashScreen } from '@capacitor/splash-screen';

@Component({
    selector: 'app-root',
    template: `
    <ion-app>
      <ion-router-outlet></ion-router-outlet>
    </ion-app>
  `,
    imports: [IonicModule]
})
export class AppComponent implements OnInit {
  constructor(private platform: Platform) {}

  async ngOnInit() {
    this.initializeApp();
  }

  async initializeApp() {
    // Wait for platform to be ready, but don't block if it's not available
    if (this.platform.is('capacitor')) {
      try {
        await this.platform.ready();
        await StatusBar.setStyle({ style: Style.Light });
        await StatusBar.setBackgroundColor({ color: '#1a237e' });
        await SplashScreen.hide();

        App.addListener('backButton', ({ canGoBack }) => {
          if (!canGoBack) {
            App.exitApp();
          }
        });
      } catch (error) {
        console.error('Error initializing app:', error);
      }
    } else {
      // For browser, just ensure platform is ready
      this.platform.ready().then(() => {
        console.log('Platform ready');
      }).catch(err => {
        console.error('Platform ready error:', err);
      });
    }
  }
}
