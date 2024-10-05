import { Component, Input } from '@angular/core';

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
}
