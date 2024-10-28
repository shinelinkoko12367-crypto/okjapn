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

    constructor(
        private formBuilder: FormBuilder,
        private authService: AuthService,
        private messageService: MessageService,
        private router: Router
    ) {
        this.regForm = this.formBuilder.group({
            fn: ['', [Validators.required]],
            ln: ['', [Validators.required]],
            email: ['', [Validators.required]],
            phone: ['', [Validators.required]],
            password: ['', [Validators.required, Validators.minLength(6)]],
            confirmPassword: ['', Validators.required],
            dob : ['', [Validators.required]],
            gendger : ['', [Validators.required]],
            postal_code : ['', [Validators.required]],
            prefecture: ['', [Validators.required]],
            city: ['', [Validators.required]],
            address : ['', [Validators.required]],
            device_token: ['']
        },
            { validators: confirmPasswordValidator('password', 'confirmPassword') }
        );
    }
    ngOnInit() {
        // if (this.authService.isLoggedIn()) {
        //     this.router.navigate(['/profile']);
        //     return;
        // }
    }

    login(): void {
        this.postLoading = true;
        const { identifier, password, device_token } = this.regForm.value;
        this.authService.login(identifier, password, device_token).subscribe(
            response => {
                this.messageService.setMessage('Login Success', SuccessBGColor, SuccessIcon);
                this.postLoading = false;
                this.router.navigate(['/']);
            },
            error => {
                this.postLoading = false;
            }
        );
    }
}
