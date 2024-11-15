import { Component } from '@angular/core';
import { Observable } from 'rxjs';
import { AuthService } from 'src/app/services/auth.service';
import { CommonServices } from 'src/app/services/common.service';
import { StoreService } from 'src/app/state/app.store';

@Component({
    selector: 'app-payment',
    templateUrl: './payment.component.html',
    styleUrls: ['./payment.component.css']
})
export class PaymentComponent {
    orderResponse$: Observable<any>;

    user: any;
    paymentLists: any;
    fetchLoadingStatus = true;

    constructor(private store: StoreService, private services: CommonServices, private authService: AuthService,) {
        this.orderResponse$ = this.store.state; // Select the order response from the store
    }

    previousOrder = {
        id: 132,
        order_no: "ORD-20241115-3gG57A",
        order_date: "2024-11-15",
        total_sale_price: 60000,
        total_discount: null,
        total_kg: 0,
        total_kg_price: 0,
        location_fees: 3000,
        coupon_reward: 1000,
        grand_total: 62000,
        paid_money: 0,
        used_point: 0,
        shipping: {
            delivery_fee: "3000.00",
            city: "Manday",
            address: "KPG",
            country: "mm"
        },
        coupon_id: "13",
        note: "kjkk",
        time: "15:19 \"-\" 15:19",
        status: "pending",
        items: [
            {
                id: 263,
                qty: 4,
                price: "15000.0000",
                product: {
                    name: "RJ45 network cable",
                    desc: "RJ45 network cable Lan Ethernet Cat 5e /5 m/10 m/15 m/20 M",
                    thumbnail: "https://api.okstore.infinitecraftglobaltrading.com/uploads/product_thumbnail/6687ff191b546.jpg",
                    base_price: "15000.00",
                    qty: null
                },
                variant: null
            }
        ],
        system_date_time: "2024-11-15T08:49:37.000000Z"
    };
    currentPoin: number | undefined

    ngOnInit() {
        this.orderResponse$.subscribe((response: any) => {
            console.log('Order Response:', response);
            // this.previousOrder = response.orderResponse.data;
        });
        this.services.getPaymentLists().subscribe(
            (response) => {
                this.fetchLoadingStatus = false;
                this.paymentLists = response.data;
            },
            (error) => {
                this.fetchLoadingStatus = false;
            });
        this.authService.getProfile().subscribe(
            (response) => {
                this.user = response.data;
            },
            (error: any) => { },)
    }

    goPreviousPage() {
        window.history.back();
    }

}
