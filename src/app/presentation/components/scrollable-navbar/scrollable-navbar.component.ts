import { Component } from '@angular/core';
import { CommonServices } from 'src/app/services/common.service';

@Component({
  selector: 'app-scrollable-navbar',
  templateUrl: './scrollable-navbar.component.html',
  styleUrls: ['./scrollable-navbar.component.css']
})
export class ScrollableNavbarComponent {
  fetchLoading: boolean = true
  tags: any[] = [];

  constructor(private services: CommonServices) { }
  ngOnInit() {
    this.services.getTags().subscribe(
      (response) => {
        this.tags = response
        this.fetchLoading = false
      },
      (error) => {
        this.fetchLoading = false
      }
    );
  }
}
