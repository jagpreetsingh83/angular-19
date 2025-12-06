import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { ToastController, IonicModule } from '@ionic/angular';
import { NgIf } from '@angular/common';

@Component({
    selector: 'app-security',
    templateUrl: './security.page.html',
    styleUrls: ['./security.page.scss'],
    imports: [IonicModule, FormsModule, ReactiveFormsModule, NgIf]
})
export class SecurityPage implements OnInit {
  changePasswordForm: FormGroup;
  showCurrentPassword = false;
  showNewPassword = false;
  showConfirmPassword = false;

  constructor(
    private formBuilder: FormBuilder,
    private toastController: ToastController
  ) {
    this.changePasswordForm = this.formBuilder.group({
      currentPassword: ['', Validators.required],
      newPassword: ['', [Validators.required, Validators.minLength(6)]],
      confirmPassword: ['', Validators.required]
    }, {
      validators: this.passwordMatchValidator
    });
  }

  ngOnInit() {}

  passwordMatchValidator(form: FormGroup) {
    const newPassword = form.get('newPassword');
    const confirmPassword = form.get('confirmPassword');
    if (newPassword && confirmPassword && newPassword.value !== confirmPassword.value) {
      confirmPassword.setErrors({ passwordMismatch: true });
    }
    return null;
  }

  async onSubmit() {
    if (this.changePasswordForm.valid) {
      // In a real app, this would call an API to change the password
      const toast = await this.toastController.create({
        message: 'Password changed successfully',
        duration: 2000,
        color: 'success'
      });
      await toast.present();
      this.changePasswordForm.reset();
    }
  }
}

