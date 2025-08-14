import { Component } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { CartService } from 'src/app/services/cart.service';
import { CollectionServices } from 'src/app/services/collection.service';
import { CommonServices } from 'src/app/services/common.service';
declare var bootstrap: any; // Import Bootstrap's modal functionality   
@Component({
  selector: 'app-product-list',
  templateUrl: './product-list.component.html',
  styleUrls: ['./product-list.component.css']
})
export class ProductListComponent {

  fetchLoading: boolean = true
  products: any[] = [];
  target: string | undefined;
  name: string | undefined;
  nextUrl: any;
  previousUrl: any;

  constructor(
    private router: Router,
    private activatedRoute: ActivatedRoute,
    private services: CommonServices,
    private cartService: CartService
  ) { }

  ngOnInit(): void {
    this.activatedRoute.params.subscribe(params => {
      this.target = params['target'];
      this.name = params['name'];
    });
    this.getProduct(this.target, this.name)
  }

  getProduct(target: any, name: any): void {
    this.services.getProductByTargetAndName(target, name, null).subscribe(
      (response) => {
        this.products = response.data;
        this.nextUrl = response.next;
        this.fetchLoading = false
      },
      (error) => {
        this.fetchLoading = false
      }
    );
  }
  nextData(url:any) {
    this.fetchLoading = true;
    this.services.getProductByTargetAndName('', '', url).subscribe(
      (response) => {
        this.products = response.data;
        this.nextUrl = response.next;
        this.previousUrl = response.previous;
        this.fetchLoading = false
        window.scrollTo({
          top: 0,
          behavior: 'smooth' // optional for smooth scrolling
        });
      },
      (error) => {
        this.fetchLoading = false
      }
    );
  }
  onImageError(event: Event): void {
    const imgElement = event.target as HTMLImageElement;
    imgElement.src = 'https://developers.elementor.com/docs/assets/img/elementor-placeholder-image.png'; // Add the path to your fake image here
  }


  addProductToCart(product: any) {
    product.input_qty = 1;
    this.cartService.addToCart(product);
    const modalElement = document.getElementById('exampleModalToggle');
    const modal = new bootstrap.Modal(modalElement!);
    modal.show();
  }
}

