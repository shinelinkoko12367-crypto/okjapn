import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { forkJoin } from 'rxjs';
import { FailBGColor, ValidationErrorIcon } from 'src/app/config/app-config';
import { AuthService } from 'src/app/services/auth.service';

import { CartService } from 'src/app/services/cart.service';
import { CommonServices } from 'src/app/services/common.service';
import { MessageService } from 'src/app/services/message.service';

import { StoreService } from '../../../state/app.store'
import { orderSuccess, orderFailure } from '../../../state/order/order.actions';
import { Store } from '@ngrx/store';
import { Observable } from 'rxjs';

import { DeliTimes } from '../../../../app/config/staticdata'
import { TranslationService } from 'src/app/services/translation.service';



@Component({
    selector: 'app-checkout',
    templateUrl: './checkout.component.html',
    styleUrls: ['./checkout.component.css']
})
export class CheckoutComponent {

    current_lang = '';
    carts: any[] = [];
    user: any;

    regions: any[] = [];
    cities: any[] = [];
    taxPercent: number = 0;
    kiloSettings: any[] = [];
    attachedCouponList: any[] = [];
    discountedObj: any;
    isLoading = true;

    selectedRegionId: number | null = null;
    selectedCityId: number | null = null;
    filteredCities: any[] = [];
    location_fees = 0;

    selectedCouponId: number | undefined;
    selectedCoupon: any = null;
    note = '';
    address = null;
    postcode = null;
    phone = null;
    time = null;

    postLoadingStatus = false;
    orderResponse$: Observable<any> | undefined;

    deliTimes = DeliTimes;


    constructor(
        private store: StoreService,
        public cartService: CartService,
        private services: CommonServices,
        private router: Router,
        private authService: AuthService,
        private messageServiec: MessageService,
        private translationService: TranslationService
    ) {
        this.orderResponse$ = this.store.state;
    }

    ngOnInit() {
        this.current_lang = this.translationService.getCurrentLang();
        if (!this.authService.isLoggedIn()) {
            this.router.navigate(['/login']);
            return;
        }
        this.cartService.currentCart.subscribe(cart => {
            this.carts = cart;
            if(this.carts.length < 1){
                this.router.navigate(['/']);
            }
        });

        this.user = this.authService.getUserFromLocalStorage();

        forkJoin({
            locations: this.services.getLocations(),
            tax: this.services.getTax(),
            kiloSettings: this.services.getKiloSettings(),
            attachedCoupons: this.services.getAttachedCoupon(this.user.id),
            discountedAmount: this.services.getDiscountedAmount(this.cartService.calculateTotal())
        }).subscribe(
            (response) => {
                this.regions = response.locations.data.regions;
                this.cities = response.locations.data.cities;
                this.taxPercent = response.tax.data;
                this.kiloSettings = response.kiloSettings.data;
                this.attachedCouponList = response.attachedCoupons.data;
                this.discountedObj = response.discountedAmount.data;
                console.log('Discounted Object:', this.discountedObj);
                this.isLoading = false;
            },
            (error) => {
                console.error('Error occurred during API calls:', error);
                this.isLoading = false;
            }
        );
    }

    onRegionChange() {
        this.filteredCities = this.cities.filter(city => city.region_id == this.selectedRegionId);
        this.selectedCityId = null;
    }

    onCityChange() {
        this.location_fees = this.cities.find(city => city.id == this.selectedCityId)?.price || 0;
    }

    getKiloPrice() {
        const range = this.kiloSettings.find(range => this.cartService.calculateTotalKilo() >= range.from && this.cartService.calculateTotalKilo() <= range.to);
        return range ? range.price : 0;
    }
    onCouponSelected() {
        this.selectedCoupon = this.attachedCouponList.find(item => this.selectedCouponId == item.coupon.id);
    }

    calculateGrandTotal() {
        const price = this.cartService.calculateTotal() || 0;
        const deliveryFees = this.location_fees + this.getKiloPrice() || 0;
        const discount = this.discountedObj?.discounted || 0;
        const couponDiscount = this.selectedCoupon?.coupon.discount_value || 0;
        const tax = (this.taxPercent / 100) * price || 0;

        const grandTotal = parseFloat(price) + parseFloat(deliveryFees) + tax;

        // console.log('Cart Total:', typeof price);
        // console.log('Location Fees:', deliveryFees);
        // console.log('tax:', tax);
        // console.log('discount:', discount);
        // console.log('couponDiscount:', couponDiscount);
        // console.log(typeof  grandTotal);
        return grandTotal - (discount + couponDiscount);
    }


    orderNow() {
        if (this.selectedCityId == null || this.selectedCityId == undefined) {
            this.messageServiec.setMessage("Please Select City", FailBGColor, ValidationErrorIcon);
            return
        }
        if (this.address == null) {
            this.messageServiec.setMessage("Please fill address", FailBGColor, ValidationErrorIcon);
            return
        }
        this.postLoadingStatus = true;
        const currentDate = new Date();
        const formattedDate = currentDate.toISOString().split('T')[0];
        const data = {
            order_date: formattedDate,
            customer_id: this.user.id,
            coupon_id: this.selectedCouponId,
            note: this.note,
            time: this.time,
            postcode: this.postcode,
            phone: this.phone,
            shipping: {
                city: this.selectedCityId,
                address: this.address
            },
            items: this.getItems()
        }
        this.services.orderNow(data).subscribe(
            (response) => {
                this.postLoadingStatus = false;
                this.store.dispatch(orderSuccess(response))
                this.cartService.clearCart();
                this.router.navigate(['/payment']);
            },
            (error) => {
                this.store.dispatch(orderFailure(error));
                this.postLoadingStatus = false;
            })
    }
    getItems() {
        return this.carts.map(product => {
            return {
                product_id: product.product.id,
                variant_id: null,//product.product.variants.length > 0 ? product.product.variants[0].id : null, // Assuming variant_id is derived from product variants
                qty: product.quantity,
                price: this.getFinalPrice(product.product.base_price, product.product.discount_type, product.product.discount_value),
                base_price: parseFloat(product.product.base_price)
            };
        });
    }

    getFinalPrice(basePrice: any, discountType: string, discountValue: any): string {
        const price = parseFloat(basePrice);

        if (isNaN(price)) {
            return '0.00';
        }

        let finalPrice = price;

        const discount = parseFloat(discountValue);

        if (discountType === 'percentage' && !isNaN(discount)) {
            const discountAmount = (price * discount) / 100;
            finalPrice = price - discountAmount;
        } else if (discountType == "fixed" && !isNaN(discount)) {
            finalPrice = price - discount;
        }
        return finalPrice.toFixed(2);
    }

    goPreviousPage() {
        window.history.back();
    }
    translate(key: string): string {
        return this.translationService.translate(key);
      }
}
