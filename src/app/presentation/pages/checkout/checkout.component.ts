import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from 'src/app/services/auth.service';

import { CartService } from 'src/app/services/cart.service';
import { CommonServices } from 'src/app/services/common.service';
@Component({
    selector: 'app-checkout',
    templateUrl: './checkout.component.html',
    styleUrls: ['./checkout.component.css']
})
export class CheckoutComponent {


    carts: any[] = [];

    regions: any[] = [];
    cities: any[] = [];
    couponList: any[] = [];

    kiloSettings: any[] = [];

    selectedRegionId: number | null = null;
    selectedCityId: number | null = null;
    filteredCities: any[] = [];

    taxPercent: number = 0;
    location_fees: number = 0;
    discountedObj: any;
    attachedCouponList : any[] = [];


    constructor(public cartService: CartService, private services: CommonServices, private router : Router ,      private authService: AuthService,
        ) { }

    ngOnInit() {
        if (!this.authService.isLoggedIn()) {
            this.router.navigate(['/login']);
            return;
        }
        this.cartService.currentCart.subscribe(cart => this.carts = cart);
        this.services.getLocations().subscribe(
            (response) => {
                this.regions = response.data.regions;
                this.cities = response.data.cities;
            },
            (error) => { }
        );
        this.services.getTax().subscribe(
            (response) => {
                this.taxPercent = response.data;
            },
            (error) => { }
        );
        this.services.getKiloSettings().subscribe(
            (response) => {
                this.kiloSettings = response.data;
            },
            (error) => { }
        );
        this.services.getAttachedCoupon(1).subscribe(
            (response) => {
                this.attachedCouponList = response.data;
            },
            (error) => { }
        );
        this.getDiscount();
    }

    onRegionChange() {
        this.filteredCities = this.cities.filter(city => city.region_id == this.selectedRegionId);
        this.selectedCityId = null;
    }

    onCityChange() {
        this.location_fees = this.cities.find(city => city.id == this.selectedCityId)?.price || 0;
    }

    getDiscount() {
        this.services.getDiscountedAmount(this.cartService.calculateTotal()).subscribe(
            (response) => {
                this.discountedObj = response.data;
            },
            (error) => { }
        );
    }

    getKiloPrice() {
        const range = this.kiloSettings.find(range => this.cartService.calculateTotalKilo() >= range.from && this.cartService.calculateTotalKilo() <= range.to);
        return range ? range.price : 0;
    }

    goPreviousPage() {
        window.history.back();
    }
}
