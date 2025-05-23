import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from 'src/app/services/auth.service';

@Component({
  selector: 'app-reset-password',
  templateUrl: './reset-password.component.html',
  styleUrls: ['./../login/login.component.css']
})
export class ResetPasswordComponent {

  postLoading: boolean = false;
  passwordVisible = false;
  identifier = '';
  whichUI = 'checkui';
  infotext = ''

  constructor(
    private authService: AuthService,
    private router: Router
  ) {

  }
  ngOnInit() {
    if (this.authService.isLoggedIn()) {
      this.router.navigate(['/profile']);
      return;
    }
  }

  searchIdentifier(): void {
    this.infotext = '';
    this.postLoading = true;
    this.authService.searchIdentifier(this.identifier).subscribe(
      response => {
        this.postLoading = false;
        // this.router.navigate(['/']).then(() => {
        //   window.location.reload();
        // });
        if (response.code == -1) {
          this.infotext = response.message
        }
        if (response.code == 1) {
          this.whichUI = 'reset-password'
        }
      },
      error => {
        this.postLoading = false;
      }
    );
  }

  resetPassword() {
    this.authService.resetPassword(this.identifier).subscribe(
      response => {
        this.postLoading = false;
        if (response.code == -1) {
          this.infotext = response.message
        }
        if (response.code == 1) {
          this.whichUI = 'reseted'
          this.infotext = response.data.message
        }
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
