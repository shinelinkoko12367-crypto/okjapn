import {
	Component
} from '@angular/core';
import {
	ActivatedRoute, Router
} from '@angular/router';
import { Location } from '@angular/common';

@Component({
	selector: 'app-product-detail',
	templateUrl: './product-detail.component.html',
	styleUrls: ['./product-detail.component.css'
	]
})
export class ProductDetailComponent {

	productUid: any;

	constructor(
		private router: Router,
		private activatedRoute: ActivatedRoute,
		private location: Location
	) { }

	ngOnInit(): void {
		this.activatedRoute.params.subscribe(params => {
			this.productUid = params['uid'];
		});
	}
	goBack(): void {
		this.location.back();
	}
}