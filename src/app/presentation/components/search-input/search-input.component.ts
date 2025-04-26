import { Component, EventEmitter, Output, Input, HostListener } from '@angular/core';
import { ProductState } from 'src/app/state/product.state';

@Component({
  selector: 'app-search-input',
  templateUrl: './search-input.component.html',
  styleUrls: ['./search-input.component.css']
})
export class SearchInputComponent {

  searchTerm: string = '';
  suggestions: { name: string; uuid: string }[] = [];

  filteredSuggestions: { name: string; uuid: string }[] = [];
  showPopup: boolean = false;
  constructor(private productState: ProductState) {}

  ngOnInit(): void {
    this.suggestions = this.productState.nameAndUUID();
    // console.log(this.suggestions);
  }

  onSearch(): void {
    if (this.searchTerm.length > 0) {
      this.filteredSuggestions = this.suggestions.filter(suggestion =>
        suggestion.name.toLowerCase().includes(this.searchTerm.toLowerCase())
      );
    } else {
      this.filteredSuggestions = [];
    }
  }

  onSuggestionSelect(suggestion: string): void {
    this.searchTerm = suggestion;
    this.filteredSuggestions = [];
    this.showPopup = false;
  }

  onFocus(): void {
    this.showPopup = true;
  }

  onBlur(): void {
    this.showPopup = false;
  }

  @HostListener('document:click', ['$event'])
  onClickOutside(event: MouseEvent): void {
    const isPopupClicked = (event.target as HTMLElement).closest('#popupBox');
    const isInputClicked = (event.target as HTMLElement).closest('input');

    if (!isPopupClicked && !isInputClicked) {
      this.showPopup = false;
    }
  }
}
