import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from 'src/app/services/auth.service';
import { CommonServices } from 'src/app/services/common.service';

@Component({
  selector: 'app-call-center',
  templateUrl: './call-center.component.html',
  styleUrls: ['./call-center.component.css']
})
export class CallCenterComponent {
  orderlist: any[] = [];
  from = ''
  to = ''
  loading = true;
  user: any;
  constructor(
    private authService: AuthService,
    private router: Router,
    private commonService: CommonServices
  ) {

  }
  ngOnInit() {
    if (!this.authService.isLoggedIn()) {
      this.router.navigate(['/login']);
      return;
    }
    this.user = this.authService.getUserFromLocalStorage();
    this.commonService.getOrderSummary(this.user.id, null, null).subscribe((res) => {
      this.loading = false;
      this.orderlist = res.data.orders;
      this.from = res.data.filter.from;
      this.to = res.data.filter.to;
    }, (err) => {
      this.loading = false;
    });
  }

  search() {
    this.loading = true
    this.commonService.getOrderSummary(this.user.id, this.from, this.to).subscribe((res) => {
      this.loading = false;
      this.orderlist = res.data.orders;
      this.from = res.data.filter.from;
      this.to = res.data.filter.to;
    }, (err) => {
      this.loading = false;
    });
  }

  goPreviousPage(): void {
    window.history.back();
  }
}
