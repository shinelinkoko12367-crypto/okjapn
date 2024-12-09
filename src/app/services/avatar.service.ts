import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class AvatarService {

  generateAvatar(first_name: string, last_name: string): string {
    const initials = (first_name.charAt(0) + last_name.charAt(0)).toUpperCase();

    const canvas = document.createElement('canvas');
    const context = canvas.getContext('2d');

    if (context) {
      canvas.width = 100;
      canvas.height = 100;

      context.fillStyle = '#f1c405';
      context.beginPath();
      context.arc(50, 50, 45, 0, 2 * Math.PI);
      context.fill();

      context.fillStyle = '#fff';
      context.font = '40px Arial';
      context.textAlign = 'center';
      context.textBaseline = 'middle';
      context.fillText(initials, 50, 50);
      return canvas.toDataURL();
    } else {
      return 'https://developers.elementor.com/docs/assets/img/elementor-placeholder-image.png';
    }
  }
}
