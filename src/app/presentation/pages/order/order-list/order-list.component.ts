import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from 'src/app/services/auth.service';
import { CommonServices } from 'src/app/services/common.service';

@Component({
	selector: 'app-order-list',
	templateUrl: './order-list.component.html',
	styleUrls: ['./order-list.component.css']
})
export class OrderListComponent {

	orderlist: any[] = [];
	loading = true;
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
		const user = this.authService.getUserFromLocalStorage();
		this.commonService.getOrderSummary(user.id, null, null).subscribe((res) => {
			this.loading = false;
			this.orderlist = res.data;
		}, (err) => {
			this.loading = false;
		});
	}

	goPreviousPage(): void {
		window.history.back();
	}
}
