import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { CollectionRepository } from '../repositories/collection.repository';
import { CommonRepo } from '../repositories/common.repo';
import { AuthService } from './auth.service';

@Injectable({
    providedIn: 'root'
})
export class CommonServices {

    constructor(private repo: CommonRepo, private authService: AuthService) { }

    public getBanners(): Observable<any> {
        return this.repo.getBanners();
    }

    public getTags(): Observable<any> {
        return this.repo.getTags();
    }

    public getLocations(): Observable<any> {
        return this.repo.getLocations();
    }

    public getTax(): Observable<any> {
        return this.repo.getTax();
    }

    public getKiloSettings(): Observable<any> {
        return this.repo.getKiloSettings();
    }

    public getAttachedCoupon(c_id: number): Observable<any> {
        return this.repo.getAttachedCoupon(c_id);
    }

    getDiscountedAmount(price: number): Observable<any> {
        return this.repo.getDiscountedAmount(price);
    }

    getProductByTargetAndName(target: string, name: string,fullurl :any): Observable<any> {
        return this.repo.getProductByTargetAndName(target, name,fullurl);
    }

    orderNow(data: any): Observable<any> {
        return this.repo.orderNow(data)
    }

    getPaymentLists(): Observable<any> {
        return this.repo.getPaymentLists();
    }

    newPaymentTransaction(data: any): Observable<any> {
        return this.repo.newPaymentTransaction(data);
    }

    getOrderSummary(c_id: number, from: any, to: any): Observable<any> {
        return this.repo.getOrderSummary(c_id, from, to);
    }

    getOrderDetail(c_id: number, order_no: string,): Observable<any> {
        return this.repo.getOrderDetail(c_id, order_no);
    }

    getNoti(c_id: number): Observable<any> {
        return this.repo.getNoti(c_id);
    }

    readNoti(id:number){
        return this.repo.readNoti(id);
    }

    getMembership(){
        return this.repo.getMembership();
    }
    sendMembership(id:number){
        return this.repo.sendMembership(id);
    }

}