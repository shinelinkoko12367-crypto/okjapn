import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from 'src/app/services/auth.service';
import { AvatarService } from 'src/app/services/avatar.service';

@Component({
    selector: 'app-profile',
    templateUrl: './profile.component.html',
    styleUrls: ['./profile.component.css']
})
export class ProfileComponent {

    avatarUrl: string = '';


    profile: any;
    loading = true;
    constructor(
        private authService: AuthService,
        private router: Router,
        private avatarService: AvatarService

    ) {

    }
    ngOnInit() {
        if (!this.authService.isLoggedIn()) {
            this.router.navigate(['/login']);
            return;
        }
        this.authService.getUserDetails().subscribe(
            response => {
                this.profile = response.data;
                // console.log(this.profile);
                localStorage.setItem("own_referral_code",this.profile.own_referral_code);
                this.avatarUrl = this.avatarService.generateAvatar(this.profile.first_name, this.profile.last_name);
                this.loading = false;
            },
            error => {
                this.loading = false;
            }
        );
    }

    ProfileImgloading: boolean = true;
    onImageLoad() {
        this.ProfileImgloading = false;
    }
    onImageError(event: Event): void {
        const imgElement = event.target as HTMLImageElement;
        imgElement.src = this.avatarUrl;
    }
    Logout() {
        this.authService.logout();
        this.router.navigate(['/login']);
    }

}
