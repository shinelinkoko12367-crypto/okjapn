import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from 'src/app/services/auth.service';

@Component({
    selector: 'app-referral',
    templateUrl: './referral.component.html',
    styleUrls: ['./referral.component.css']
})
export class ReferralComponent {
    loading = true;
    own_referral_code: any;
    constructor(
        private authService: AuthService,
        private router: Router,
    ) {
    }
    ngOnInit() {
        if (!this.authService.isLoggedIn()) {
            this.router.navigate(['/login']);
            return;
        }
        this.own_referral_code  = localStorage.getItem("own_referral_code");
    }
    goPreviousPage(): void {
        window.history.back();
    }
    copyReferralCode() {
        navigator.clipboard.writeText(this.own_referral_code || '').then(() => {
            alert('Referral code copied!');
        }).catch(() => {
            alert('Failed to copy!');
        });
    }
}
