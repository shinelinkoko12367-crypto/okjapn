import { Component, EventEmitter, Output, Input, HostListener } from '@angular/core';

@Component({
  selector: 'app-search-input',
  templateUrl: './search-input.component.html',
  styleUrls: ['./search-input.component.css']
})
export class SearchInputComponent {

  searchTerm: string = '';
  suggestions: string[] = ['Product 1', 'Product 2', 'Product 3', 'Product 4', 'Product 5'];
  filteredSuggestions: string[] = [];
  showPopup: boolean = false;

  onSearch(): void {
    if (this.searchTerm.length > 0) {
      this.filteredSuggestions = this.suggestions.filter(suggestion =>
        suggestion.toLowerCase().includes(this.searchTerm.toLowerCase())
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
