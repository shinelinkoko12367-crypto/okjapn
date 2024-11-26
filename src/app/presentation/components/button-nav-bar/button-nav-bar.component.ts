import { Component } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { CartService } from 'src/app/services/cart.service';

@Component({
	selector: 'app-button-nav-bar',
	templateUrl: './button-nav-bar.component.html',
	styleUrls: ['./button-nav-bar.component.css']
})
export class ButtonNavBarComponent {
	navi = [
		{
			display: "Home",
			isRoute: true,
			route: "/",
			icon: "bi bi-house-door-fill",
			bootstrapModal: null,
		},
		{
			display: "Category",
			isRoute: true,
			route: "/favourite",
			icon: "bi bi-list-check",
			bootstrapModal: null,
		},
		{
			display: "Cart",
			isRoute: false,
			route: "/order",
			icon: "bi bi-cart2",
			bootstrapModal: "#exampleModalToggle"
		},
		{
			display: "Profile",
			isRoute: true,
			route: "/profile",
			icon: "bi bi-person",
			bootstrapModal: null,
		}
	];

	currentRoute: string = '';

	carts: any[] = [];

	constructor(private cartService: CartService, private router: Router, private activatedRoute: ActivatedRoute) { }


	ngOnInit(): void {
		this.cartService.currentCart.subscribe(cart => {
			this.carts = cart;
		});
		this.router.events.subscribe(() => {
			this.currentRoute = this.router.url;
		});
	}

	isActiveRoute(route: string): boolean {
		return this.currentRoute === route;
	}
}
