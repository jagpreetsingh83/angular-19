import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { LoadingController, ToastController, AlertController, IonicModule } from '@ionic/angular';
import { PaymentService, PaymentRequest, Payee } from '@core/services/payment.service';
import { AccountService, Account } from '@core/services/account.service';
import { NgFor } from '@angular/common';

@Component({
    selector: 'app-make-payment',
    templateUrl: './make-payment.page.html',
    styleUrls: ['./make-payment.page.scss'],
    imports: [IonicModule, FormsModule, ReactiveFormsModule, NgFor]
})
export class MakePaymentPage implements OnInit {
  paymentForm: FormGroup;
  accounts: Account[] = [];
  payees: Payee[] = [];
  payeeId: string | null = null;

  constructor(
    private formBuilder: FormBuilder,
    private paymentService: PaymentService,
    private accountService: AccountService,
    private route: ActivatedRoute,
    private router: Router,
    private loadingController: LoadingController,
    private toastController: ToastController,
    private alertController: AlertController
  ) {
    this.paymentForm = this.formBuilder.group({
      payeeId: ['', Validators.required],
      accountId: ['', Validators.required],
      amount: ['', [Validators.required, Validators.min(0.01)]],
      description: ['']
    });
  }

  ngOnInit() {
    this.payeeId = this.route.snapshot.queryParamMap.get('payeeId');
    if (this.payeeId) {
      this.paymentForm.patchValue({ payeeId: this.payeeId });
    }
    this.loadAccounts();
    this.loadPayees();
  }

  loadAccounts() {
    this.accountService.getAccounts().subscribe(accounts => {
      this.accounts = accounts;
    });
  }

  loadPayees() {
    this.paymentService.getPayees().subscribe(payees => {
      this.payees = payees;
    });
  }

  async onSubmit() {
    if (this.paymentForm.valid) {
      const alert = await this.alertController.create({
        header: 'Confirm Payment',
        message: `Are you sure you want to pay ${this.formatCurrency(this.paymentForm.value.amount)}?`,
        buttons: [
          {
            text: 'Cancel',
            role: 'cancel'
          },
          {
            text: 'Confirm',
            handler: () => {
              this.processPayment();
            }
          }
        ]
      });
      await alert.present();
    }
  }

  async processPayment() {
    const loading = await this.loadingController.create({
      message: 'Processing payment...'
    });
    await loading.present();

    const formValue = this.paymentForm.value;
    const paymentRequest: PaymentRequest = {
      payeeId: formValue.payeeId,
      accountId: formValue.accountId,
      amount: parseFloat(formValue.amount),
      currency: 'USD',
      description: formValue.description
    };

    this.paymentService.makePayment(paymentRequest).subscribe({
      next: async (response) => {
        await loading.dismiss();
        const toast = await this.toastController.create({
          message: response.message,
          duration: 3000,
          color: 'success'
        });
        await toast.present();
        this.router.navigate(['/payments']);
      },
      error: async (error) => {
        await loading.dismiss();
        const toast = await this.toastController.create({
          message: 'Payment failed. Please try again.',
          duration: 3000,
          color: 'danger'
        });
        await toast.present();
      }
    });
  }

  formatCurrency(amount: number): string {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD'
    }).format(amount);
  }
}

