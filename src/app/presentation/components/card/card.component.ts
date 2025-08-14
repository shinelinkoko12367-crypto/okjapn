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

    @Input() product: any = []
    @Input() isDetail: boolean = false;
    onImageError(event: Event): void {
        const imgElement = event.target as HTMLImageElement;
        imgElement.src = 'https://developers.elementor.com/docs/assets/img/elementor-placeholder-image.png'; // Add the path to your fake image here
    }

    currentViewImg = '';
    imgArray: { type: string; path: string }[] = [];

    constructor(private cartService: CartService, private favoriteSerivce: FavoriteServices) { }

    ngOnInit() {
        this.currentViewImg = this.product.thumbnail;
        this.imgArray.push({ type: "thumbnail", path: this.product.thumbnail })

        if (Array.isArray(this.product.medias) && this.product.medias.length > 0) {
            this.product.medias.forEach((element: any) => {
                this.imgArray.push({ type: "medias", path: element.url })
            });
        }
    }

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
        return parseInt(product.base_price); // return base price if no discount
    }

    toggleFavorite(product_id: number) {
        // this.favoriteSerivce.toggleFavorite(product_id).subscribe((res) => {
        //     console.log(res);
        // }, (err) => {

        // })
    }

    currentIndex = 0;
    changeCurrentViewImg(index: number, source = 'img', arrowType = 'back') {
        this.currentIndex = index;
        if (source != 'img') {
            this.getNextImg(arrowType)
        } else {
            const target = this.imgArray[index];
            this.currentViewImg = target.path;
        }
    }

    private getNextImg(arrowType: string) {
        const arrLength = this.imgArray.length;
        if (arrLength === 0) return;
        if (arrowType === 'back') {
            this.currentIndex = this.currentIndex === 0
                ? arrLength - 1
                : this.currentIndex - 1;
        } else if (arrowType === 'forward') {
            this.currentIndex = this.currentIndex === arrLength - 1
                ? 0
                : this.currentIndex + 1;
        }
        return this.currentViewImg = this.imgArray[this.currentIndex].path;
    }

    fullScreen() {
        const elem = document.documentElement;
        if (!document.fullscreenElement &&
            !(document as any).webkitFullscreenElement &&
            !(document as any).msFullscreenElement) {
            if (elem.requestFullscreen) {
                elem.requestFullscreen();
            } else if ((elem as any).webkitRequestFullscreen) {
                (elem as any).webkitRequestFullscreen();
            } else if ((elem as any).msRequestFullscreen) {
                (elem as any).msRequestFullscreen();
            }
        } else {
            if (document.exitFullscreen) {
                document.exitFullscreen();
            } else if ((document as any).webkitExitFullscreen) {
                (document as any).webkitExitFullscreen();
            } else if ((document as any).msExitFullscreen) {
                (document as any).msExitFullscreen();
            }
        }
    }
    zoomLevel = 1;
    zoomIn() {
        this.zoomLevel += 0.1;
    }
    zoomOut() {
        if (this.zoomLevel > 0.1) {
            this.zoomLevel -= 0.1;
        }
    }
}
