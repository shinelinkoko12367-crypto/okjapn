import {
	Component
} from '@angular/core';
import {
	ActivatedRoute, Router
} from '@angular/router';
import { Location } from '@angular/common';
import { CollectionServices } from 'src/app/services/collection.service';
import { CartService } from 'src/app/services/cart.service';

@Component({
	selector: 'app-product-detail',
	templateUrl: './product-detail.component.html',
	styleUrls: ['./product-detail.component.css'
	]
})
export class ProductDetailComponent {

	carts: any[] = [];
	productUid: any;
	fetchLoading: boolean = true
	product : any;
	constructor(
		private activatedRoute: ActivatedRoute,
		private location: Location,
		private collectionServices: CollectionServices,
		private cartService: CartService,
	) { }
	
	ngOnInit(): void {
		this.cartService.currentCart.subscribe(cart => {
			this.carts = cart;
		  });
		this.activatedRoute.params.subscribe(params => {
			this.productUid = params['uid'];
		});
		setTimeout(()=>{
			this.collectionServices.getProductDetail(this.productUid).subscribe(
				(response) => {
					this.product = response;
					this.fetchLoading = false
				},
				(error) => {
					this.fetchLoading = false
				}
			);
		},1000)
		
	}

	goBack(): void {
		this.location.back();
	}
}