import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CategoryServices } from 'src/app/services/category.service';
import { TagServices } from 'src/app/services/tag.service';

@Component({
	selector: 'app-search-popup',
	templateUrl: './search-popup.component.html',
	styleUrls: ['./search-popup.component.css']
})
export class SearchPopupComponent {
	@Input() searchTerm: string = '';
	@Input() filteredSuggestions: string[] = [];
	@Input() showPopup: boolean = false;
	@Output() suggestionSelect = new EventEmitter<string>();

	onSuggestionSelect(suggestion: string): void {
		this.suggestionSelect.emit(suggestion);
	}
	fetchLoading: boolean = true
	categories: any[] = [];

	tags: any[] = [];

	constructor(private services: CategoryServices, private tagService: TagServices) { }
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
		this.tagService.tags$.subscribe((tags) => {
			if (tags.length === 0) {
				this.tagService.getTags();
			} else {
				this.tags = tags;
			}
		});
	}
}
