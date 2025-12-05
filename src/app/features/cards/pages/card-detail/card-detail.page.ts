import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { CardService, Card } from '@core/services/card.service';
import { AlertController, ToastController, IonicModule } from '@ionic/angular';
import { NgIf, TitleCasePipe, CurrencyPipe } from '@angular/common';

@Component({
    selector: 'app-card-detail',
    templateUrl: './card-detail.page.html',
    styleUrls: ['./card-detail.page.scss'],
    imports: [IonicModule, NgIf, TitleCasePipe, CurrencyPipe]
})
export class CardDetailPage implements OnInit {
  card: Card | undefined;
  loading = true;

  constructor(
    private route: ActivatedRoute,
    private cardService: CardService,
    private alertController: AlertController,
    private toastController: ToastController
  ) {}

  ngOnInit() {
    const cardId = this.route.snapshot.paramMap.get('id');
    if (cardId) {
      this.loadCard(cardId);
    }
  }

  loadCard(id: string) {
    this.loading = true;
    this.cardService.getCardById(id).subscribe({
      next: (card) => {
        this.card = card;
        this.loading = false;
      },
      error: () => {
        this.loading = false;
      }
    });
  }

  async blockCard() {
    if (!this.card) return;

    const alert = await this.alertController.create({
      header: 'Block Card',
      message: 'Are you sure you want to block this card?',
      buttons: [
        {
          text: 'Cancel',
          role: 'cancel'
        },
        {
          text: 'Block',
          handler: () => {
            this.cardService.blockCard(this.card!.id).subscribe({
              next: async (response) => {
                const toast = await this.toastController.create({
                  message: response.message,
                  duration: 3000,
                  color: 'success'
                });
                await toast.present();
                this.loadCard(this.card!.id);
              }
            });
          }
        }
      ]
    });
    await alert.present();
  }

  async unblockCard() {
    if (!this.card) return;

    const alert = await this.alertController.create({
      header: 'Unblock Card',
      message: 'Are you sure you want to unblock this card?',
      buttons: [
        {
          text: 'Cancel',
          role: 'cancel'
        },
        {
          text: 'Unblock',
          handler: () => {
            this.cardService.unblockCard(this.card!.id).subscribe({
              next: async (response) => {
                const toast = await this.toastController.create({
                  message: response.message,
                  duration: 3000,
                  color: 'success'
                });
                await toast.present();
                this.loadCard(this.card!.id);
              }
            });
          }
        }
      ]
    });
    await alert.present();
  }
}

