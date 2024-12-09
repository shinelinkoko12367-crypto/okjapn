import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from 'src/app/services/auth.service';
import { MessageService } from 'src/app/services/message.service';
import { FailBGColor, FailIcon, SuccessBGColor, SuccessIcon } from 'src/app/config/app-config';

@Component({
    selector: 'app-edit-profile',
    templateUrl: './edit-profile.component.html',
    styleUrls: ['./edit-profile.component.css']
})
export class EditProfileComponent {

    loading = true;

    first_name: string | null = null;
    last_name: string | null = null;
    email: string | null = null;
    phone: string | null = null;
    gender: string | null = null;
    dob: string | null = null;
    city: string | null = null;
    post_code: string | null = null;
    address: string | null = null;

    constructor(
        private authService: AuthService,
        private router: Router,
        private messageService: MessageService
    ) {

    }
    ngOnInit() {
        if (!this.authService.isLoggedIn()) {
            this.router.navigate(['/login']);
            return;
        }
        this.authService.getUserDetails().subscribe(
            response => {
                this.first_name = response.data.first_name;
                this.last_name = response.data.last_name;
                this.email = response.data.email;
                this.phone = response.data.phone;
                this.gender = response.data.gender;
                this.dob = response.data.dob;
                this.city = response.data.city;
                this.post_code = response.data.post_code;
                this.address = response.data.address;
                this.loading = false;
            },
            error => {
                this.loading = false;
            }
        );
    }

    update() {
        if (this.validateForm()) {
            const user = this.authService.getUserFromLocalStorage();
            const data = {
                customer_id: user.id,
                first_name: this.first_name,
                last_name: this.last_name,
                email: this.email,
                phone: this.phone,
                gender: this.gender,
                dob: this.dob,
                city: this.city,
                post_code: this.post_code,
                address: this.address,
            };
            this.authService.updateProfile(data).subscribe((res) => {
                this.messageService.setMessage("Profile Updated", SuccessBGColor, SuccessIcon)
            }, (err) => {
                console.log(err);
            })
        }
    }

    validateForm(): boolean {

        if (!this.first_name || this.first_name.trim() === '') {
            this.messageService.setMessage("First name is required", FailBGColor, FailIcon)
            return false;
        }

        if (!this.last_name || this.last_name.trim() === '') {
            this.messageService.setMessage("Last name is required", FailBGColor, FailIcon)
            return false;
        }

        if (!this.email && !this.phone) {
            this.messageService.setMessage("Either email or phone is required", FailBGColor, FailIcon)
            return false;
        }

        if (this.email && !this.isValidEmail(this.email)) {
            this.messageService.setMessage("Please enter a valid email address", FailBGColor, FailIcon)
            return false;
        }

        if (this.phone && !this.isValidPhone(this.phone)) {
            this.messageService.setMessage("Please enter a valid phone number (10 digits)", FailBGColor, FailIcon)
            return false;
        }

        if (!this.gender || this.gender.trim() === '') {
            this.messageService.setMessage("Gender is required", FailBGColor, FailIcon)
            return false;
        }

        if (!this.dob || this.dob.trim() === '') {
            this.messageService.setMessage("Date of birth is required", FailBGColor, FailIcon)
            return false;
        }

        if (!this.city || this.city.trim() === '') {
            this.messageService.setMessage("City is required", FailBGColor, FailIcon)
            return false;
        }

        if (!this.post_code || this.post_code.trim() === '') {
            this.messageService.setMessage("Post code is required", FailBGColor, FailIcon)
            return false;
        }

        if (!this.address || this.address.trim() === '') {
            this.messageService.setMessage("Address is required", FailBGColor, FailIcon)
            return false;
        }
        return true;
    }

    isValidEmail(email: string): boolean {
        const emailPattern = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,4}$/;
        return emailPattern.test(email);
    }

    isValidPhone(phone: string): boolean {
        const phonePattern = /^[0-9]{10}$/;
        return phonePattern.test(phone);
    }

    goPreviousPage(): void {
        window.history.back();
    }
}











