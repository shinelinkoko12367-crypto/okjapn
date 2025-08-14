import { API_URL } from '../config/url';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { HttpClient, HttpHeaders } from '@angular/common/http';

@Injectable({
    providedIn: 'root',
})
export class CommonRepo {

    constructor(private http: HttpClient) { }

    getBanners(): Observable<any[]> {
        return this.http.get<any[]>(API_URL + 'banners');
    }

    getCategories(): Observable<any[]> {
        return this.http.get<any[]>(API_URL + 'categories');
    }

    getTags(): Observable<any[]> {
        return this.http.get<any[]>(API_URL + 'tags');
    }

    getUserDetails(): Observable<any> {
        return this.http.get<any>(`${API_URL}user/profile`);
    }

    getLocations(): Observable<any[]> {
        return this.http.get<any[]>(API_URL + 'locations');
    }

    getTax(): Observable<any[]> {
        return this.http.get<any[]>(API_URL + 'tax');
    }

    getKiloSettings(): Observable<any[]> {
        return this.http.get<any[]>(API_URL + 'kilo-settings');
    }

    getDiscountedAmount(price: number) {
        return this.http.get<any>(`${API_URL}discount?total_sale_price=${price}`);
    }

    getAttachedCoupon(c_id: number) {
        return this.http.get<any[]>(API_URL + 'get-attached-coupon/' + c_id);
    }

    getProductByTargetAndName(target: string, name: string, fullurl: any): Observable<any[]> {
        if (target == 'tag') {
            return this.http.get<any[]>(API_URL + 'products/tags/' + name);
        }
        if (target == 'collection') {
            return this.http.get<any[]>(API_URL + 'collections/' + name);
        }
        if (target == 'category') {
            return this.http.get<any[]>(API_URL + 'products/category/' + name);
        }
        return this.http.get<any[]>(fullurl);
    }

    orderNow(data: any) {
        return this.http.post<any[]>(API_URL + 'orders', data);
    }

    getPaymentLists() {
        return this.http.get<any[]>(API_URL + 'payments/methods');
    }

    newPaymentTransaction(data: any) {
        return this.http.post<any[]>(API_URL + 'payments/transaction/new', data);
    }

    toggleFavorite(data: any) {
        return this.http.post<any[]>(API_URL + 'favorite/toggle', data);
    }

    getFavorite(customer_id: number) {
        return this.http.get<any[]>(API_URL + 'favorite?customer_id=' + customer_id);
    }

    getNoti(customer_id: number) {
        return this.http.get<any[]>(API_URL + 'noti?customer_id=' + customer_id);
    }

    getFavoriteIDs(customer_id: number) {
        return this.http.get<any[]>(API_URL + 'favorite/get-only-ids/?customer_id=' + customer_id);
    }


    getOrderSummary(c_id: number, from: any, to: any) {
        return this.http.get<any[]>(API_URL + `orders/summary/?c_id= ${c_id}&from=${from}&to=${to}`);
    }

    getOrderDetail(c_id: number, order_no: string) {
        return this.http.get<any[]>(API_URL + `orders/detail/?c_id= ${c_id}&order_no=${order_no}`);
    }

    readNoti(id: number) {
        return this.http.post<any[]>(API_URL + `noti/${id}`, {});
    }

    getMembership() {
        return this.http.get<any[]>(API_URL + `membership`);
    }
    sendMembership(id: number) {
        return this.http.get<any[]>(API_URL + `user/member-request?customer_id=${id}`);
    }
}
