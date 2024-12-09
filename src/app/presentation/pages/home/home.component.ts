import { Component } from '@angular/core';
import { CollectionServices } from 'src/app/services/collection.service';
import { FavoriteServices } from 'src/app/services/favorite.service';

@Component({
    selector: 'app-home',
    templateUrl: './home.component.html',
    styleUrls: ['./home.component.css']
})
export class HomeComponent {

    fetchLoading: boolean = true
    collections: any[] = [];
    favoriteIDs: any;

    constructor(private collectionServices: CollectionServices,private favoriteSerivce : FavoriteServices) { }
    ngOnInit() {
        this.getlAll();
        // this.favoriteSerivce.favoriteIDs$.subscribe((favoriteID) => {
        //     if (favoriteID.length === 0) {
        //         this.favoriteSerivce.getFavoriteIDs();
        //     } else {
        //         this.favoriteIDs = favoriteID;
        //     }
        // });
        // console.log(this.favoriteIDs);
    }
    
    
    getlAll() {
        this.collectionServices.getAll().subscribe(
            (response) => {
                this.collections = response.data;
                this.fetchLoading = false
            },
            (error) => {
                this.fetchLoading = false
            }
        );
    }
}
