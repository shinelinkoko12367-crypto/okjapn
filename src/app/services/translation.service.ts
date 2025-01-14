import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root',
})
export class TranslationService {
  private translations: { [key: string]: string } = {};
  private currentLang = 'en';

  constructor(private http: HttpClient) {}

  // Load the language file
  loadLanguage(lang: string) {
    this.currentLang = lang;
    return this.http
      .get<{ [key: string]: string }>(`assets/i18n/${lang}.json`)
      .subscribe((data) => {
        this.translations = data;
      });
  }

  // Translate a key
  translate(key: string): string {
    return this.translations[key] || key;
  }

  // Get the current language
  getCurrentLang(): string {
    return this.currentLang;
  }
}
