import { Component } from '@angular/core';
import { ThemeService } from './services/theme.service';

@Component({
	selector: 'app-root',
	templateUrl: './app.component.html',
	styleUrls: ['./app.component.css']
})
export class AppComponent {
	title = 'ok-store';
	constructor(private themeService: ThemeService) { }

	ngOnInit() {
		this.themeService.theme$.subscribe(theme => {
			document.body.className = 'primary-theme';
			document.body.classList.add(theme);
		});
	}
	changeTheme(theme: string) {
		this.themeService.changeTheme(theme);
	}
}
