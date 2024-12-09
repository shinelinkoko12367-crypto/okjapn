import { Component, Input } from '@angular/core';
import { CartService } from 'src/app/services/cart.service';
import { CommonServices } from 'src/app/services/common.service';
import { FavoriteServices } from 'src/app/services/favorite.service';
declare var bootstrap: any;

@Component({
    selector: 'app-card',
    templateUrl: './card.component.html',
    styleUrls: ['./card.component.css']
})
export class CardComponent {

    @Input() products: any = []
    onImageError(event: Event): void {
        const imgElement = event.target as HTMLImageElement;
        imgElement.src = 'https://developers.elementor.com/docs/assets/img/elementor-placeholder-image.png'; // Add the path to your fake image here
    }

    constructor(private cartService: CartService, private favoriteSerivce: FavoriteServices) { }


  

    addProductToCart(product: any) {
        this.cartService.addToCart(product);
        const modalElement = document.getElementById('exampleModalToggle');
        const modal = new bootstrap.Modal(modalElement!);
        modal.show();
    }

    getDiscountedPrice(product: any): number {
        if (product.discount.discount_type === 'fixed') {
            return parseInt(product.base_price) - product.discount.discount_value;
        } else if (product.discount.discount_type === 'percent') {
            return parseInt(product.base_price) - (product.base_price * (product.discount.discount_value / 100));
        }
        return product.base_price; // return base price if no discount
    }

    toggleFavorite(product_id: number) {
        this.favoriteSerivce.toggleFavorite(product_id).subscribe((res) => {
            console.log(res);
        }, (err) => {

        })
    }
}
