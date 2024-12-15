import { Component } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { DOMAIN } from 'src/app/config/url';
import { AuthService } from 'src/app/services/auth.service';
import { CommonServices } from 'src/app/services/common.service';


@Component({
	selector: 'app-order-detail',
	templateUrl: './order-detail.component.html',
	styleUrls: ['./order-detail.component.css']
})
export class OrderDetailComponent {

	order: any = {};
	loading = true;
	order_no = '';
	domain = DOMAIN;
	constructor(
		private authService: AuthService,
		private router: Router,
		private commonService: CommonServices,
		private activatedRoute: ActivatedRoute,
	) {

	}
	ngOnInit() {
		if (!this.authService.isLoggedIn()) {
			this.router.navigate(['/login']);
			return;
		}
		const user = this.authService.getUserFromLocalStorage();

		this.activatedRoute.params.subscribe(params => {
			this.order_no = params['no'];
		});

		this.commonService.getOrderDetail(user.id, this.order_no).subscribe((res) => {
			this.loading = false;
			this.order = res.data;
		}, (err) => {
			this.loading = false;
		});
	}

	goPreviousPage(): void {
		window.history.back();
	}
	onImageError(event: Event): void {
		const imgElement = event.target as HTMLImageElement;
		imgElement.src = 'https://developers.elementor.com/docs/assets/img/elementor-placeholder-image.png'; // Add the path to your fake image here
	}
}
