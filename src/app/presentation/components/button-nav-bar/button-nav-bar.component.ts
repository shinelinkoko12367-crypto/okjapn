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
			icon : ""
		},
		{
			display : "Category",
			route : "/favourite",
			icon : ""
		},
		{
			display : "Order",
			route : "/order",
			icon : ""
		},
		{
			display : "Profile",
			route : "/Profile",
			icon : ""
		}
	];

}
