import { Component } from '@angular/core';
import { Observable } from 'rxjs';
import { AuthService } from 'src/app/services/auth.service';
import { CommonServices } from 'src/app/services/common.service';
import { StoreService } from 'src/app/state/app.store';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { TitleStrategy } from '@angular/router';

@Component({
    selector: 'app-payment',
    templateUrl: './payment.component.html',
    styleUrls: ['./payment.component.css']
})
export class PaymentComponent {
    orderResponse$: Observable<any>;

    transaction_img: any;
    user: any;
    paymentLists: any;
    fetchLoadingStatus = true;

    constructor(
        private store: StoreService,
        private services: CommonServices,
        private authService: AuthService,) {
        this.orderResponse$ = this.store.state; // Select the order response from the store
    }

    paymentForm: any;
    payments_id = 5;
    customers_id = 0;
    orders_id = 0;
    paymentObj: any;
    transaction_img_preview_url: undefined;
    transactionLoading = false;

    previousOrder : any;

    ngOnInit() {
        this.orderResponse$.subscribe((response: any) => {
            console.log('Order Response:', response);
            this.previousOrder = response.orderResponse.data;
            this.orders_id = response.orderResponse.data.id
        });
        this.services.getPaymentLists().subscribe(
            (response) => {
                this.fetchLoadingStatus = false;
                this.paymentLists = response.data;
                this.paymentObj = this.paymentLists.find((payment: { id: number; }) => payment.id === 5);
            },
            (error) => {
                this.fetchLoadingStatus = false;
            });

        this.authService.getProfile().subscribe(
            (response) => {
                this.user = response.data;
                this.customers_id = this.user.id;
                this.initForm();
            },
            (error: any) => { },)

    }

    goPreviousPage() {
        window.history.back();
    }

    changePayment(id: number) {
        this.payments_id = id;  // Update the selected payment ID
        this.paymentObj = this.paymentLists.find((payment: { id: number; }) => payment.id === id);
    }

    onFileSelected = (event: any): void => {
        this.transaction_img = event.target.files[0]
        if (this.transaction_img) {
            const reader = new FileReader();
            reader.onload = (e: any) => {
                this.transaction_img_preview_url = e.target.result;
            };
            reader.readAsDataURL(this.transaction_img);
        }
    };


    private initForm = () => {
        this.paymentForm = new FormGroup({
            pay_amount: new FormControl(this.previousOrder.grand_total, [Validators.required, Validators.min(1)]),
            use_point: new FormControl('', [Validators.max(this.user.point)]),
            transaction_img: new FormControl('', Validators.required)
        });
    }

    private prepareFormData = (form: any): FormData => {
        const formData = new FormData();
        formData.append('customers_id', this.customers_id.toString());
        formData.append('orders_id', this.orders_id.toString());
        formData.append('payments_id', this.payments_id.toString());

        formData.append('pay_amount', form.pay_amount);
        formData.append('use_point', form.use_point);
        if (this.transaction_img) {
            formData.append('transaction_img', this.transaction_img, this.transaction_img.name);
        }
        console.log(formData.get("customers_id"));
        console.log(formData.get("orders_id"));
        console.log(formData.get("payments_id"));
        console.log(formData.get("pay_amount"));
        console.log(formData.get("use_point"));
        console.log(formData.get("transaction_img"));
        return formData;
    }

    public payNow = () => {
        this.transactionLoading = true;
        const formData = this.prepareFormData(this.paymentForm.value);
        this.services.newPaymentTransaction(formData).subscribe(
            (response) => {
                this.transactionLoading = false;
                console.log(response);
            },
            (error) => {
                this.transactionLoading = false;
            });
    }
}

/*
customers_id:1
orders_id:101
payments_id:3
use_point:100
pay_amount:5200
transaction_img
*/

/*
{
    "status": "success",
    "message": "Payment Success",
    "data": {
        "id": 40,
        "customers_id": "1",
        "use_point": "10",
        "transaction_img": "https://api.okstore.infinitecraftglobaltrading.com/storage/transaction_img/LjCLYMdGUGCsRRO20DOa6B8505fWaBpAJqlaE7pr.jpg",
        "orders": {
            "id": 138,
            "order_no": "ORD-20241115-kg41bD",
            "order_date": "2024-11-15",
            "grand_total": 60010,
            "paid_money": 60010,
            "used_point": 10,
            "shipping_address": "KPG",
            "delivery_fee": "10.00"
        },
        "payment": {
            "id": 5,
            "name": "Cash-On-Delivery",
            "address": "Cash-On-Delivery",
            "rate": null,
            "logo": "https://api.okstore.infinitecraftglobaltrading.com/uploads/payment/payment_66c10bf271855.jpg"
        }
    }
}
*/