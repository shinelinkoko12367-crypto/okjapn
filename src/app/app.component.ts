import { Component } from '@angular/core';
import { MessageService } from './services/message.service';
import { ThemeService } from './services/theme.service';
import { TranslationService } from './services/translation.service';

interface Message {
	text: string;
	bgColor?: string | null;
	icon?: string | null;
	iconType?: string | null;
}
@Component({
	selector: 'app-root',
	templateUrl: './app.component.html',
	styleUrls: ['./app.component.css']
})
export class AppComponent {
	title = 'ok-store';
	hasMessage: Message | null = null;
	constructor(private themeService: ThemeService, private messageService: MessageService,private translationService: TranslationService) { }

	ngOnInit() {
		this.translationService.loadLanguage('en');
		this.themeService.theme$.subscribe(theme => {
			document.body.className = 'primary-theme';
			document.body.classList.add(theme);
		});
		this.messageService.message$.subscribe(message => {
            this.hasMessage = message;
        });
	}


	changeTheme(theme: string) {
		this.themeService.changeTheme(theme);
	}
}
