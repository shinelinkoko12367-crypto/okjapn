import { Component } from '@angular/core';
import { CollectionServices } from 'src/app/services/collection.service';
import { FavoriteServices } from 'src/app/services/favorite.service';
import { ProductState } from 'src/app/state/product.state';
import { CollectionState } from 'src/app/state/collection.state';
@Component({
    selector: 'app-home',
    templateUrl: './home.component.html',
    styleUrls: ['./home.component.css']
})
export class HomeComponent {

    fetchLoading: boolean = true
    collections: any[] = [];
    allProducts: any[] = [];
    favoriteIDs: any;

    constructor(
        private collectionServices: CollectionServices,
        private favoriteSerivce: FavoriteServices,
        private productState: ProductState,
        private collectionState: CollectionState,

    ) { }
    ngOnInit() {
        this.getlAllCollection();
        this.getAllProduct();
        // this.favoriteSerivce.favoriteIDs$.subscribe((favoriteID) => {
        //     if (favoriteID.length === 0) {
        //         this.favoriteSerivce.getFavoriteIDs();
        //     } else {
        //         this.favoriteIDs = favoriteID;
        //     }
        // });
        // console.log(this.favoriteIDs);
    }
    getlAllCollection() {
        if (this.collectionState.hasCollections()) {
            this.collections = this.collectionState.getCollections();
            this.fetchLoading = false;
            // console.log("collection already stored data ")
        } else {
            this.collectionServices.getAll().subscribe(
                (response) => {
                    this.collections = response.data;
                    this.collectionState.setCollections(response.data);
                    this.fetchLoading = false;
                },
                (error) => {
                    this.fetchLoading = false;
                }
            );
        }
    }

    allProductLoading: boolean = true
    getAllProduct() {
        if (!this.productState.hasProducts()) {
            this.collectionServices.getAllProduct().subscribe(
                (response) => {
                    this.allProducts = response.data;
                    this.productState.setProducts(response.data);
                    this.allProductLoading = false
                },
                (error) => {
                    this.allProductLoading = false
                }
            );
        } else {
            // console.log("product already stored data ")
            this.allProducts = this.productState.getProducts();
            this.allProductLoading = false
        }
    }
}
