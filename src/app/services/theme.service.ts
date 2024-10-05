
import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class ThemeService {
  private themeSubject = new BehaviorSubject<string>('default-theme');
  theme$ = this.themeSubject.asObservable();

  changeTheme(theme: string) {
    this.themeSubject.next(theme);
  }
}
