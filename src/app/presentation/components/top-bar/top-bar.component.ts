import { Component, HostListener } from '@angular/core';
import { CartService } from 'src/app/services/cart.service';
import { TranslationService } from 'src/app/services/translation.service';

@Component({
  selector: 'app-top-bar',
  templateUrl: './top-bar.component.html',
  styleUrls: ['./top-bar.component.css']
})
export class TopBarComponent {
  carts: any[] = [];
  

  constructor(private cartService: CartService,private translationService: TranslationService) { }

  ngOnInit(): void {
    this.handleResize();
    this.cartService.currentCart.subscribe(cart => {
      this.carts = cart;
    });
  }

  @HostListener('window:resize', ['$event'])
  onResize(event: Event): void {
    this.handleResize();
  }

  handleResize(): void {
    const container = document.getElementById('my-container');
    this.translationService.loadLanguage('en');
    if (container) {
      if (window.innerWidth >= 768) {
        container.classList.add('mx-md-5', 'w-100', 'd-md-flex', 'justify-content-around');
        container.classList.remove('container');
      } else {
        container.classList.remove('mx-md-5', 'w-100', 'd-md-flex', 'justify-content-around');
        container.classList.add('container');
      }
    }
  }

  switchLanguage(lang: string) {
    this.translationService.loadLanguage(lang);
  }

  translate(key: string): string {
    return this.translationService.translate(key);
  }

}
