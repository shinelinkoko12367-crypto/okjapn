import { Component } from '@angular/core';

@Component({
	selector: 'app-button-nav-bar',
	templateUrl: './button-nav-bar.component.html',
	styleUrls: ['./button-nav-bar.component.css']
})
export class ButtonNavBarComponent {
	navi = [
		{
			display : "Home",
			route : "/",
			icon : "bi bi-house-door-fill"
		},
		{
			display : "Category",
			route : "/favourite",
			icon : "bi bi-list-check"
		},
		{
			display : "Cart",
			route : "/order",
			icon : "bi bi-cart2"
		},
		{
			display : "Profile",
			route : "/Profile",
			icon : "bi bi-person"
		}
	];

}
