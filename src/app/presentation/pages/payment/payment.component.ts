import { Component } from '@angular/core';
import { Observable } from 'rxjs';
import { AuthService } from 'src/app/services/auth.service';
import { CommonServices } from 'src/app/services/common.service';
import { StoreService } from 'src/app/state/app.store';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { Router, TitleStrategy } from '@angular/router';
import { FakeOrderJSON } from 'src/app/config/fakedata';
import { PrimaryPaymentID, CashOnDeliveryID } from 'src/app/config/staticdata';
import { MessageService } from 'src/app/services/message.service';
import { FailBGColor, ValidationErrorIcon } from 'src/app/config/app-config';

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
        private messageServiec: MessageService,
        private router: Router,
        private store: StoreService,
        private services: CommonServices,
        private authService: AuthService,) {
        this.orderResponse$ = this.store.state; // Select the order response from the store
    }

    CashOnDeliveryID = CashOnDeliveryID;
    paymentForm: any;
    payments_id = PrimaryPaymentID;
    customers_id = 0;
    orders_id = 143;
    paymentObj: any;
    transaction_img_preview_url: undefined;
    transactionLoading = false;
    paid_money = 0;

    previousOrder: any;
    // previousOrder = FakeOrderJSON;

    ngOnInit() {
        this.orderResponse$.subscribe((response: any) => {
            // console.log('Order Response:', response);
            if (response.orderResponse == null) {
                this.router.navigate(['/']);
            }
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


    decreasePayamount() {
        const usedPoints = this.paymentForm.get('use_point').value;
        const pay_amount = this.previousOrder.grand_total

        // Ensure usedPoints is a valid number and not greater than the available points
        if (usedPoints > this.user.point) {
            alert("You cannot use more points than available.");
            return;
        }

        // Ensure that subtracting points doesn't result in negative pay amount
        const newPayAmount = pay_amount - usedPoints;
        if (newPayAmount < 0) {
            alert("Pay amount cannot be less than zero.");
            return;
        }

        // Update the pay_amount in the form with the new calculated value
        this.paymentForm.patchValue({
            pay_amount: newPayAmount
        });
    }



    private initForm = () => {
        this.paymentForm = new FormGroup({
            pay_amount: new FormControl(this.previousOrder.grand_total, [Validators.required, Validators.min(1)]),
            use_point: new FormControl(0, [Validators.max(this.user.point)]),
            transaction_img: new FormControl('', Validators.required)
        });
    }

    private prepareFormData = (form: any): FormData => {
        const formData = new FormData();
        formData.append('customers_id', this.customers_id.toString());
        formData.append('orders_id', this.orders_id.toString());
        formData.append('payments_id', this.payments_id.toString());
        if (this.payments_id == this.CashOnDeliveryID) {
            formData.append('pay_amount', form.pay_amount);
        } else {
            const p = this.previousOrder.grand_total + form.use_point;
            formData.append('pay_amount', p);
        }
        formData.append('use_point', form.use_point);
        if (this.transaction_img) {
            formData.append('transaction_img', this.transaction_img, this.transaction_img.name);
        }
        return formData;
    }

    public payNow = () => {
        this.transactionLoading = true;
        const formData = this.prepareFormData(this.paymentForm.value);
        this.services.newPaymentTransaction(formData).subscribe(
            (response) => {
                this.transactionLoading = false;
                const order = response.data.orders;
                const paid = order.paid_money + (order.use_point || 0);
                if (order.grand_total == paid) {
                    this.router.navigate(['/profile']);
                }
                if (paid < order.grand_total && this.payments_id != CashOnDeliveryID) {
                    const message = `${order.grand_total - paid} Outstanding,Please pay ,proceed to confrim`;
                    this.messageServiec.setMessage(message, FailBGColor, ValidationErrorIcon);
                } else {
                    this.removeBackdrop();

                    this.router.navigate(['/profile']);
                }
            },
            (error) => {
                this.transactionLoading = false;
            });
    }
    removeBackdrop() {
        const backdrop = document.querySelector('.modal-backdrop');
        if (backdrop) {
            backdrop.remove();
        }
    }

}

// {
//     "id": 74,
//     "customers_id": "1",
//     "use_point": "0",
//     "transaction_img": "https://api.okstore.infinitecraftglobaltrading.com/storage/transaction_img/MVTuWT9MfxzLJND7XKN6VBmbzKTuBIAdDdNudHnc.jpg",
//     "orders": {
//         "id": 143,
//         "order_no": "ORD-20241116-psg0tI",
//         "order_date": "2024-11-16",
//         "grand_total": 15010,
//         "paid_money": 15010,
//         "used_point": 0,
//         "shipping_address": "KPG",
//         "delivery_fee": "10.00"
//     },
//     "payment": {
//         "id": 4,
//         "name": "Spidey Man",
//         "address": "09787796698",
//         "rate": null,
//         "logo": "https://api.okstore.infinitecraftglobaltrading.com/uploads/payment/payment_66c10bf271855.jpg"
//     }
// }
/*
customers_id:1
orders_id:101
payments_id:3
use_point:100
pay_amount:5200
transaction_img
*/