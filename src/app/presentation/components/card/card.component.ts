import { Component, Input } from '@angular/core';
import { CartService } from 'src/app/services/cart.service';
declare var bootstrap: any; // Import Bootstrap's modal functionality

@Component({
  selector: 'app-card',
  templateUrl: './card.component.html',
  styleUrls: ['./card.component.css']
})
export class CardComponent {

  @Input() name: string = '';
  @Input() products: any = []
  onImageError(event: Event): void {
    const imgElement = event.target as HTMLImageElement;
    imgElement.src = 'https://developers.elementor.com/docs/assets/img/elementor-placeholder-image.png'; // Add the path to your fake image here
  }

  constructor(private cartService: CartService) { }

  addProductToCart(product: any) {
    product.input_qty = 1;
    this.cartService.addToCart(product);
    const modalElement = document.getElementById('exampleModalToggle');
    const modal = new bootstrap.Modal(modalElement!);
    modal.show();
  }
}
