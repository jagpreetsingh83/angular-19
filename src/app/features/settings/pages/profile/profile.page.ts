import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { AuthService } from '@core/services/auth.service';
import { ToastController, IonicModule } from '@ionic/angular';

@Component({
    selector: 'app-profile',
    templateUrl: './profile.page.html',
    styleUrls: ['./profile.page.scss'],
    imports: [IonicModule, FormsModule, ReactiveFormsModule]
})
export class ProfilePage implements OnInit {
  profileForm: FormGroup;
  user: any;

  constructor(
    private formBuilder: FormBuilder,
    private authService: AuthService,
    private toastController: ToastController
  ) {
    this.user = this.authService.getUser();
    this.profileForm = this.formBuilder.group({
      firstName: [this.user?.firstName || '', Validators.required],
      lastName: [this.user?.lastName || '', Validators.required],
      email: [this.user?.email || '', [Validators.required, Validators.email]],
      phone: [this.user?.phone || '', Validators.required]
    });
  }

  ngOnInit() {}

  async onSubmit() {
    if (this.profileForm.valid) {
      // In a real app, this would call an API to update the profile
      const toast = await this.toastController.create({
        message: 'Profile updated successfully',
        duration: 2000,
        color: 'success'
      });
      await toast.present();
    }
  }
}

