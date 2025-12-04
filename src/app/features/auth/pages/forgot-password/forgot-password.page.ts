import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { LoadingController, ToastController, IonicModule } from '@ionic/angular';
import { NgIf } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
    selector: 'app-forgot-password',
    templateUrl: './forgot-password.page.html',
    styleUrls: ['./forgot-password.page.scss'],
    imports: [IonicModule, FormsModule, ReactiveFormsModule, NgIf, RouterLink]
})
export class ForgotPasswordPage implements OnInit {
  forgotPasswordForm: FormGroup;

  constructor(
    private formBuilder: FormBuilder,
    private loadingController: LoadingController,
    private toastController: ToastController
  ) {
    this.forgotPasswordForm = this.formBuilder.group({
      email: ['', [Validators.required, Validators.email]]
    });
  }

  ngOnInit() {}

  async onSubmit() {
    if (this.forgotPasswordForm.valid) {
      const loading = await this.loadingController.create({
        message: 'Sending reset link...'
      });
      await loading.present();

      // Simulate API call
      setTimeout(async () => {
        await loading.dismiss();
        const toast = await this.toastController.create({
          message: 'Password reset link sent to your email',
          duration: 3000,
          color: 'success'
        });
        await toast.present();
      }, 2000);
    }
  }
}

