import { Component } from '@angular/core';
import { CommonServices } from 'src/app/services/common.service';

@Component({
  selector: 'app-banner',
  templateUrl: './banner.component.html',
})
export class BannerComponent {

  fetchLoading: boolean = true
  banners: any[] = [];

  constructor(private services: CommonServices) { }
  ngOnInit() {
    this.services.getBanners().subscribe(
      (response) => {
        this.banners = response.data;
        this.fetchLoading = false
      },
      (error) => {
        this.fetchLoading = false
      }
    );
  }
}
