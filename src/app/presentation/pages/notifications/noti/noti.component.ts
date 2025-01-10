import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from 'src/app/services/auth.service';
import { CommonServices } from 'src/app/services/common.service';

@Component({
  selector: 'app-noti',
  templateUrl: './noti.component.html',
  styleUrls: ['./noti.component.css']
})
export class NotiComponent {

  system: any[] = [];
  transactions: any[] = [];
  loading = true;
  tab = "System";
  user : any;
  constructor(
    private authService: AuthService,
    private router: Router,
    private serivce: CommonServices
  ) {

  }
  ngOnInit() {
    if (!this.authService.isLoggedIn()) {
      this.router.navigate(['/login']);
      return;
    }
    this.user = this.authService.getUserFromLocalStorage();
    this.serivce.getNoti(this.user.id).subscribe((res) => {
      this.transactions = res.data.transactions;
      this.system = res.data.system;
      console.log(this.system)
      
      this.loading = false
    }, (err) => {
      this.loading = false
    })
  }

  changeTab(name : string){
    this.tab = name;
  }


  goPreviousPage(): void {
    window.history.back();
  }
}
