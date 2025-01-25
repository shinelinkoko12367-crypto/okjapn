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
	user: any;
	show: any;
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
			this.loading = false
		}, (err) => {
			this.loading = false
		})
	}

	changeTab(name: string) {
		this.tab = name;
	}

	showNit(id: number) {
		if (id == 0) {
			this.show = null;
			return
		}
		if (this.tab === 'System') {
			this.show = this.system.find(item => item.id === id);
		}
		if (this.tab === 'Transactions') {
			this.read(id);
			this.show = this.transactions.find(item => item.id === id);
		}
	}
	private read(id: number) {
		this.serivce.readNoti(id).subscribe((res) => {
		}, (err) => {
		})
	}
	goPreviousPage(): void {
		window.history.back();
	}

}
