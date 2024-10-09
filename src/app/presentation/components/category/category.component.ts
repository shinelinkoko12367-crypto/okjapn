import { Component } from '@angular/core';
import { CommonServices } from 'src/app/services/common.service';

@Component({
  selector: 'app-category',
  templateUrl: './category.component.html',

})
export class CategoryComponent {

  fetchLoading: boolean = true
  categories: any[] = [];

  constructor(private services: CommonServices) { }
  ngOnInit() {
    this.services.getCategories().subscribe(
      (response) => {
        this.categories = response.data;
        this.fetchLoading = false
      },
      (error) => {
        this.fetchLoading = false
      }
    );
  }
}
