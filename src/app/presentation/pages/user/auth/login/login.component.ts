import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { SuccessBGColor, SuccessIcon } from 'src/app/config/app-config';
import { AuthService } from 'src/app/services/auth.service';
import { MessageService } from 'src/app/services/message.service';

@Component({
    selector: 'app-login',
    templateUrl: './login.component.html',
    styleUrls: ['./login.component.css']
})
export class LoginComponent {
    loginForm: FormGroup;
    postLoading: boolean = false;
    passwordVisible = false;

    constructor(
        private formBuilder: FormBuilder,
        private authService: AuthService,
        private messageService: MessageService,
        private router: Router
    ) {
        this.loginForm = this.formBuilder.group({
            identifier: ['', [Validators.required]],
            password: ['', [Validators.required, Validators.minLength(6)]],
            device_token: ['']
        });
    }
    ngOnInit() {
        if (this.authService.isLoggedIn()) {
            this.router.navigate(['/profile']);
            return;
        }
    }

    login(): void {
        this.postLoading = true;
        const { identifier, password, device_token } = this.loginForm.value;
        this.authService.login(identifier, password, device_token).subscribe(
            response => {
                this.messageService.setMessage('Login Success', SuccessBGColor, SuccessIcon);
                this.postLoading = false;
                this.router.navigate(['/']).then(() => {
                    window.location.reload();
                });
            },
            error => {
                this.postLoading = false;
            }
        );
    }
    togglePasswordVisibility(): void {
        this.passwordVisible = !this.passwordVisible;
      }
}
