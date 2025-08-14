import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { SuccessBGColor, SuccessIcon } from 'src/app/config/app-config';
import { AuthService } from 'src/app/services/auth.service';
import { MessageService } from 'src/app/services/message.service';
import { confirmPasswordValidator } from 'src/app/helper/confirm-password.validator';

@Component({
    selector: 'app-register',
    templateUrl: './register.component.html',
    styleUrls: ['./register.component.css']
})
export class RegisterComponent {
    regForm: FormGroup;
    postLoading: boolean = false;
    passwordVisible = false;
    confirmPasswordVisible = false;
  

    constructor(
        private formBuilder: FormBuilder,
        private authService: AuthService,
        private messageService: MessageService,
        private router: Router
    ) {
        this.regForm = this.formBuilder.group({
            first_name: ['', [Validators.required]],
            last_name: ['', [Validators.required]],
            email: ['', [Validators.email]],
            phone: ['', [Validators.minLength(6)]],
            password: ['', [Validators.required, Validators.minLength(8)]],
            password_confirmation: ['', Validators.required],
            dob: ['', []],
            gender: ['1', []],
            post_code: ['', []],
            prefecture: ['', []],
            city: ['', []],
            address: ['', []],
            device_token: [''],
            fri_referral_code : ''
        },
            { validators: confirmPasswordValidator('password', 'password_confirmation') }
        );
    }
    ngOnInit() {
        if (this.authService.isLoggedIn()) {
            this.router.navigate(['/profile']);
            return;
        }
    }

    login(): void {
        this.postLoading = true;
        const { first_name, last_name, email, phone, password, password_confirmation, dob, gender, post_code, prefecture, city, address, device_token,fri_referral_code } = this.regForm.value;
        const input = { first_name, last_name, email, phone, password, password_confirmation, dob, gender, post_code, prefecture, city, address, device_token,fri_referral_code };
        this.authService.register(input).subscribe(
            response => {
                this.messageService.setMessage('Register Success', SuccessBGColor, SuccessIcon);
                this.postLoading = false;
                this.router.navigate(['/profile']);
            },
            error => {
                this.postLoading = false;
            }
        );
    }
    togglePasswordVisibility(): void {
        this.passwordVisible = !this.passwordVisible;
      }
    
      toggleConfirmPasswordVisibility(): void {
        this.confirmPasswordVisible = !this.confirmPasswordVisible;
      }
}
