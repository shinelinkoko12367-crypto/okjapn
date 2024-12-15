import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from 'src/app/services/auth.service';

import { FavoriteServices } from 'src/app/services/favorite.service';

@Component({
	selector: 'app-favorite-list',
	templateUrl: './favorite-list.component.html',
	styleUrls: ['./favorite-list.component.css']
})
export class FavoriteListComponent {

	favorite: any[] = [];
	loading = true;
	user: any;
	constructor(
		private authService: AuthService,
		private router: Router,
		private favoriteSerivce: FavoriteServices
	) {

	}
	ngOnInit() {
		if (!this.authService.isLoggedIn()) {
			this.router.navigate(['/login']);
			return;
		}
		this.user = this.authService.getUserFromLocalStorage();
		this.favoriteSerivce.getFavorite(this.user.id).subscribe((res) => {
			this.favorite = res.data;
			this.loading = false
		}, (err) => {
			this.loading = false
		})
	}


	goPreviousPage(): void {
		window.history.back();
	}
}
