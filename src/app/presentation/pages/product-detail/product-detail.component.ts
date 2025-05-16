import {
	Component
} from '@angular/core';
import {
	ActivatedRoute, Router
} from '@angular/router';
import { Location } from '@angular/common';
import { CollectionServices } from 'src/app/services/collection.service';
import { CartService } from 'src/app/services/cart.service';
import { AvatarService } from 'src/app/services/avatar.service';
import { AuthService } from 'src/app/services/auth.service';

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
	product: any;

	hasAuth = false;
	authUserAvator = '';
	authUserFirstName = '';
	authUserLastName = '';
	authID: any;
	constructor(
		private activatedRoute: ActivatedRoute,
		private location: Location,
		private collectionServices: CollectionServices,
		private cartService: CartService,
		private avatarService: AvatarService,
		private authService: AuthService,
	) { }

	ngOnInit(): void {
		this.cartService.currentCart.subscribe(cart => {
			this.carts = cart;
		});
		this.activatedRoute.params.subscribe(params => {
			this.productUid = params['uid'];
		});
		this.collectionServices.getProductDetail(this.productUid).subscribe(
			(response) => {
				this.product = response;
				this.getProductComment(this.product.id);
				this.fetchLoading = false
			},
			(error) => this.fetchLoading = false
		);
		if (!this.authService.isLoggedIn()) {
			this.authUserAvator = 'assets/imgs/useravator.png';
		} else {
			this.hasAuth = true;
			const user = this.authService.getUserFromLocalStorage();
			this.authUserFirstName = user.first_name;
			this.authUserLastName = user.last_name;
			this.authUserAvator = user.avatar;
			this.authID = user.id;
			// 
		}
	}

	comments: any[] = [];
	commentLoading: boolean = true
	getProductComment(id: number) {
		this.collectionServices.getProductComment(id).subscribe(
			(response) => {
				this.comments = response.data;
				this.commentLoading = false;
			},
		);
	}

	onImageError(event: Event, first_name: string, last_name: string): void {
		const imgElement = event.target as HTMLImageElement;
		imgElement.src = this.avatarService.generateAvatar(first_name, last_name);
	}

	comment = '';
	showButtons = false;
	sendCommentLoading  = false;
	send() {
		this.sendCommentLoading  = true;
		this.collectionServices.postProductComment(this.product.id, this.authID, this.comment).subscribe(
			(response) => {
				this.comments.unshift(response.data)
				this.sendCommentLoading = false
			},
			(error) => this.sendCommentLoading = false
		);
		this.comment = ''
	}
	hideWithDelay() {
		setTimeout(() => {
			this.showButtons = false;
		}, 200);
	}
	goBack(): void {
		this.location.back();
	}
}