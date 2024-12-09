import { Component } from '@angular/core';
import { FailBGColor, FailIcon, SuccessBGColor, SuccessIcon } from 'src/app/config/app-config';
import { AuthService } from 'src/app/services/auth.service';
import { MessageService } from 'src/app/services/message.service';

@Component({
    selector: 'app-change-password',
    templateUrl: './change-password.component.html',
    styleUrls: ['./change-password.component.css']
})
export class ChangePasswordComponent {

    old_password: string | null = null;
    new_password: string | null = null;
    new_password_confirmation: string | null = null;


    constructor(
        private authService: AuthService,
        private messageService: MessageService
    ) {

    }

    update() {
        if (this.validateForm()) {
            const data = {
                old_password: this.old_password,
                new_password: this.new_password,
                new_password_confirmation: this.new_password_confirmation
            };
            this.authService.updatePassword(data).subscribe((res) => {
                this.messageService.setMessage("Password Updated", SuccessBGColor, SuccessIcon)
            }, (err) => {
                console.log(err);
            })
        }
    }

    validateForm(): boolean {
        if (!this.old_password || this.old_password.trim() === '') {
            this.messageService.setMessage("Old password is required", FailBGColor, FailIcon)
            return false;
        }
        if (!this.new_password || this.old_password.trim() === '') {
            this.messageService.setMessage("New Password is required", FailBGColor, FailIcon)
            return false;
        }
        if (!this.new_password_confirmation || this.new_password_confirmation.trim() === '') {
            this.messageService.setMessage("New Password confirmation is required", FailBGColor, FailIcon)
            return false;
        }
        if (this.new_password != this.new_password_confirmation) {
            this.messageService.setMessage("The new password confirmation does not match", FailBGColor, FailIcon)
        }
        return true;
    }

    goPreviousPage() {
        window.history.back();
    }
}
