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


  constructor(private cartService: CartService, private translationService: TranslationService) { }

  async ngOnInit(): Promise<void> {
    this.handleResize();
    this.cartService.currentCart.subscribe(cart => {
      this.carts = cart;
    });

    // Add the logic to fetch the logo from the API here
    try {
      const logoImg = document.getElementById('logo-img') as HTMLImageElement;
      const apiUrl = 'https://api.okstore.infinitecraftglobaltrading.com/api/themes/1';
      const response = await fetch(apiUrl);
      const data = await response.json();
      const logoUrl = data.logo_img || data.logo_png;

      if (logoImg && logoUrl) {
        logoImg.src = logoUrl;
      }

    } catch (error) {
      console.error('Error fetching logo:', error);
    }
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