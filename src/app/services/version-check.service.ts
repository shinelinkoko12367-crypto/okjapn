
import { Injectable } from '@angular/core';
import { environment } from './../config/environment';

@Injectable({
  providedIn: 'root'
})
export class VersionCheckService {
  private versionKey = 'app_version';

  constructor() {}

  checkVersionAndClearStorage(): void {
    const storedVersion = localStorage.getItem(this.versionKey);
    const currentVersion = environment.appVersion;

    if (storedVersion !== currentVersion) {
      localStorage.clear(); // Delete all localStorage data
      localStorage.setItem(this.versionKey, currentVersion);
    }
  }
}
