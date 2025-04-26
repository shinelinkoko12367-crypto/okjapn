import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-collection',
  templateUrl: './collection.component.html',
  styleUrls: ['./collection.component.css']
})
export class CollectionComponent {
  @Input() name: string = '';
  @Input() products: any = []
  @Input() favoriteIDs: any = [];
  @Input() showLink : boolean = true;

}
