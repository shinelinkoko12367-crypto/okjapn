import { Component } from '@angular/core';
import { CollectionServices } from 'src/app/services/collection.service';

@Component({
    selector: 'app-home',
    templateUrl: './home.component.html',
    styleUrls: ['./home.component.css']
})
export class HomeComponent {

    fetchLoading: boolean = true
    collections: any[] = [];

    constructor(private collectionServices: CollectionServices) { }
    ngOnInit() {
        this.getlAll();
    }
    getlAll() {
        this.collectionServices.getAll().subscribe(
            (response) => {
                this.collections = response.data;
                console.log(this.collections);
                this.fetchLoading = false
            },
            (error) => {
                this.fetchLoading = false
            }
        );
    }
}
