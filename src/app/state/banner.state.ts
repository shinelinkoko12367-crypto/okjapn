import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class BannerState {
  private banners: any[] = [];

  setBanners(banners: any[]) {
    this.banners = banners;
  }

  getBanners(): any[] {
    return this.banners;
  }

  hasBanners(): boolean {
    return this.banners.length > 0;
  }
}
