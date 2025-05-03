import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from 'src/app/services/auth.service';
import { CommonServices } from 'src/app/services/common.service';

@Component({
  selector: 'app-membership',
  templateUrl: './membership.component.html',
  styleUrls: ['./membership.component.css']
})
export class MembershipComponent {

  constructor(
    private authService: AuthService,
    private router: Router,
    private serivce: CommonServices
  ) {

  }
  data: any;
  loading = true;
  user: any;

  ngOnInit() {
    if (!this.authService.isLoggedIn()) {
      this.router.navigate(['/login']);
      return;
    }
    this.user = this.authService.getUserFromLocalStorage();
    this.serivce.getMembership().subscribe((res : any) => {
      this.data = res.data;
      this.loading = false
    }, (err) => {
      this.loading = false
    })
  }
  postloading = false;
  send(){
    this.serivce.sendMembership(this.user.id).subscribe((res : any) => {
      // this.data = res.data;
      this.postloading = false
    }, (err) => {
      this.postloading = false
    })
  }
  goPreviousPage(): void {
    window.history.back();
  }
}
