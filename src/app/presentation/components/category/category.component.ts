import { Component } from '@angular/core';
import { CategoryServices } from 'src/app/services/category.service';


@Component({
  selector: 'app-category',
  templateUrl: './category.component.html',
  styleUrls: ['./category.component.css']
})
export class CategoryComponent {

  fetchLoading: boolean = true
  categories: any[] = [];

  constructor(private services: CategoryServices) { }
  ngOnInit() {
    this.services.loading$.subscribe((loading) => {
      this.fetchLoading = loading;
    });

    this.services.categories$.subscribe((categories) => {
      if (categories.length === 0) {
        this.services.getCategories();
      } else {
        this.categories = categories;
      }
    });
  }
}
