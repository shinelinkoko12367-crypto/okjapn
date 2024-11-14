import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { LoginComponent } from './presentation/pages/auth/login/login.component';
import { RegisterComponent } from './presentation/pages/auth/register/register.component';
import { CheckoutComponent } from './presentation/pages/checkout/checkout.component';
import { HomeComponent } from './presentation/pages/home/home.component';
import { PaymentComponent } from './presentation/pages/payment/payment.component';
import { ProductDetailComponent } from './presentation/pages/product-detail/product-detail.component';
import { ProductListComponent } from './presentation/pages/product-list/product-list.component';
import { ProfileComponent } from './presentation/pages/profile/profile.component';

const routes: Routes = [
	{
		path: '',
		component: HomeComponent
	},
	{
		path: 'login',
		component: LoginComponent
	},
	{
		path: 'register',
		component: RegisterComponent
	},
	{
		path: 'profile',
		component: ProfileComponent
	},
	{
		path: 'product/:uid',
		component: ProductDetailComponent
	},
	{
		path: 'product/:target/:name',
		component: ProductListComponent
	},
	{
		path: 'checkout',
		component: CheckoutComponent
	},
	{
		path: 'payment',
		component: PaymentComponent
	},
	
];

@NgModule({
	imports: [RouterModule.forRoot(routes)],
	exports: [RouterModule]
})
export class AppRoutingModule { }
