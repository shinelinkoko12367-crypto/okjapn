import { Component } from '@angular/core';
import { CommonServices } from 'src/app/services/common.service';
import { BannerState } from 'src/app/state/banner.state';
@Component({
    selector: 'app-banner',
    templateUrl: './banner.component.html',
})
export class BannerComponent {

    fetchLoading: boolean = true
    banners: any[] = [];

    constructor(private services: CommonServices, private bannerState: BannerState) { }
    ngOnInit() {
        this.fetchLoading = true;
        if (this.bannerState.hasBanners()) {
            this.banners = this.bannerState.getBanners();
            // console.log("banner already stored data ")
            this.fetchLoading = false;
        } else {
            this.services.getBanners().subscribe(
                (response) => {
                    this.banners = response.data;
                    this.bannerState.setBanners(response.data);
                    this.fetchLoading = false;
                },
                (error) => {
                    this.fetchLoading = false;
                }
            );
        }
    }
}
