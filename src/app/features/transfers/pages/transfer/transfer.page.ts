import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { LoadingController, ToastController, AlertController, IonicModule } from '@ionic/angular';
import { TransferService, TransferRequest } from '@core/services/transfer.service';
import { AccountService, Account } from '@core/services/account.service';
import { NgFor, NgIf } from '@angular/common';

@Component({
    selector: 'app-transfer',
    templateUrl: './transfer.page.html',
    styleUrls: ['./transfer.page.scss'],
    imports: [IonicModule, FormsModule, ReactiveFormsModule, NgFor, NgIf]
})
export class TransferPage implements OnInit {
  transferForm: FormGroup;
  accounts: Account[] = [];
  transferType: 'internal' | 'external' = 'internal';
  accountValidated = false;

  constructor(
    private formBuilder: FormBuilder,
    private transferService: TransferService,
    private accountService: AccountService,
    private router: Router,
    private loadingController: LoadingController,
    private toastController: ToastController,
    private alertController: AlertController
  ) {
    this.transferForm = this.formBuilder.group({
      fromAccountId: ['', Validators.required],
      toAccountId: [''],
      toAccountNumber: [''],
      toAccountName: [''],
      toBankName: [''],
      toBankRouting: [''],
      amount: ['', [Validators.required, Validators.min(0.01)]],
      description: ['']
    });
  }

  ngOnInit() {
    this.loadAccounts();
    this.setupFormValidation();
  }

  loadAccounts() {
    this.accountService.getAccounts().subscribe(accounts => {
      this.accounts = accounts;
    });
  }

  setupFormValidation() {
    this.transferForm.get('transferType')?.valueChanges.subscribe(type => {
      if (type === 'internal') {
        this.transferForm.get('toAccountId')?.setValidators([Validators.required]);
        this.transferForm.get('toAccountNumber')?.clearValidators();
        this.transferForm.get('toAccountName')?.clearValidators();
        this.transferForm.get('toBankName')?.clearValidators();
        this.transferForm.get('toBankRouting')?.clearValidators();
      } else {
        this.transferForm.get('toAccountId')?.clearValidators();
        this.transferForm.get('toAccountNumber')?.setValidators([Validators.required]);
        this.transferForm.get('toAccountName')?.setValidators([Validators.required]);
        this.transferForm.get('toBankName')?.setValidators([Validators.required]);
        this.transferForm.get('toBankRouting')?.setValidators([Validators.required]);
      }
      this.transferForm.updateValueAndValidity();
    });
  }

  onTransferTypeChange(event: any) {
    this.transferType = event.detail.value;
    this.accountValidated = false;
  }

  validateAccount() {
    const accountNumber = this.transferForm.get('toAccountNumber')?.value;
    if (accountNumber) {
      this.transferService.validateAccount(accountNumber).subscribe({
        next: (response) => {
          if (response.valid) {
            this.transferForm.patchValue({ toAccountName: response.accountName });
            this.accountValidated = true;
          }
        }
      });
    }
  }

  async onSubmit() {
    if (this.transferForm.valid) {
      const alert = await this.alertController.create({
        header: 'Confirm Transfer',
        message: `Are you sure you want to transfer ${this.formatCurrency(this.transferForm.value.amount)}?`,
        buttons: [
          {
            text: 'Cancel',
            role: 'cancel'
          },
          {
            text: 'Confirm',
            handler: () => {
              this.processTransfer();
            }
          }
        ]
      });
      await alert.present();
    }
  }

  async processTransfer() {
    const loading = await this.loadingController.create({
      message: 'Processing transfer...'
    });
    await loading.present();

    const formValue = this.transferForm.value;
    const transferRequest: TransferRequest = {
      fromAccountId: formValue.fromAccountId,
      toAccountId: formValue.toAccountId,
      toAccountNumber: formValue.toAccountNumber,
      toAccountName: formValue.toAccountName,
      toBankName: formValue.toBankName,
      toBankRouting: formValue.toBankRouting,
      amount: parseFloat(formValue.amount),
      currency: 'USD',
      description: formValue.description,
      transferType: this.transferType
    };

    this.transferService.transfer(transferRequest).subscribe({
      next: async (response) => {
        await loading.dismiss();
        const toast = await this.toastController.create({
          message: response.message,
          duration: 3000,
          color: 'success'
        });
        await toast.present();
        this.router.navigate(['/dashboard']);
      },
      error: async (error) => {
        await loading.dismiss();
        const toast = await this.toastController.create({
          message: 'Transfer failed. Please try again.',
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

