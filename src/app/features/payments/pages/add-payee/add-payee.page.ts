import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { LoadingController, ToastController, IonicModule } from '@ionic/angular';
import { PaymentService } from '@core/services/payment.service';

@Component({
    selector: 'app-add-payee',
    templateUrl: './add-payee.page.html',
    styleUrls: ['./add-payee.page.scss'],
    imports: [IonicModule, FormsModule, ReactiveFormsModule]
})
export class AddPayeePage implements OnInit {
  payeeForm: FormGroup;

  constructor(
    private formBuilder: FormBuilder,
    private paymentService: PaymentService,
    private router: Router,
    private loadingController: LoadingController,
    private toastController: ToastController
  ) {
    this.payeeForm = this.formBuilder.group({
      name: ['', Validators.required],
      accountNumber: ['', Validators.required],
      category: ['utility', Validators.required],
      nickname: [''],
      bankName: ['']
    });
  }

  ngOnInit() {}

  async onSubmit() {
    if (this.payeeForm.valid) {
      const loading = await this.loadingController.create({
        message: 'Adding payee...'
      });
      await loading.present();

      this.paymentService.addPayee(this.payeeForm.value).subscribe({
        next: async (payee) => {
          await loading.dismiss();
          const toast = await this.toastController.create({
            message: 'Payee added successfully',
            duration: 2000,
            color: 'success'
          });
          await toast.present();
          this.router.navigate(['/payments']);
        },
        error: async (error) => {
          await loading.dismiss();
          const toast = await this.toastController.create({
            message: 'Failed to add payee. Please try again.',
            duration: 3000,
            color: 'danger'
          });
          await toast.present();
        }
      });
    }
  }
}

