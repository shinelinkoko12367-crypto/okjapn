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

    previousOrder: any;
    currentPoin : number | undefined

    ngOnInit() {
        this.orderResponse$.subscribe((response: any) => {
            console.log('Order Response:', response);
            this.previousOrder = response.orderResponse.data;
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
