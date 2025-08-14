import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { LoginComponent } from './presentation/pages/user/auth/login/login.component';
import { RegisterComponent } from './presentation/pages/user/auth/register/register.component';
import { CategoryComponent } from './presentation/pages/category/category.component';
import { CheckoutComponent } from './presentation/pages/checkout/checkout.component';
import { HomeComponent } from './presentation/pages/home/home.component';
import { PaymentComponent } from './presentation/pages/payment/payment.component';
import { ProductDetailComponent } from './presentation/pages/product-detail/product-detail.component';
import { ProductListComponent } from './presentation/pages/product-list/product-list.component';
import { ProfileComponent } from './presentation/pages/user/profile/profile.component';
import { EditProfileComponent } from './presentation/pages/user/edit-profile/edit-profile.component';
import { ChangePasswordComponent } from './presentation/pages/user/change-password/change-password.component';
import { FavoriteListComponent } from './presentation/pages/favorite-list/favorite-list.component';
import { OrderListComponent } from './presentation/pages/order/order-list/order-list.component';
import { OrderDetailComponent } from './presentation/pages/order/order-detail/order-detail.component';
import { NotiComponent } from './presentation/pages/notifications/noti/noti.component';
import { CallCenterComponent } from './presentation/pages/call-center/call-center.component';
import { MembershipComponent } from './presentation/pages/membership/membership.component';
import { ResetPasswordComponent } from './presentation/pages/user/auth/reset-password/reset-password.component';
import { ReferralComponent } from './presentation/pages/user/referral/referral.component';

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
		path: 'reset-password',
		component: ResetPasswordComponent
	},
	{
		path: 'profile',
		component: ProfileComponent
	},
	{
		path: 'profile/edit',
		component: EditProfileComponent
	},
	{
		path: 'profile/change-password',
		component: ChangePasswordComponent
	},

	{
		path: 'favorite',
		component: FavoriteListComponent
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
	{
		path: 'categories',
		component: CategoryComponent
	},

	{
		path: 'orders',
		component: OrderListComponent
	},
	{
		path: 'orders/detail/:no',
		component: OrderDetailComponent
	},
	{
		path: 'noti',
		component: NotiComponent
	},
	{
		path: 'call-center',
		component: CallCenterComponent
	},
	{
		path: 'membership',
		component: MembershipComponent
	},
	{
		path: 'referral',
		component: ReferralComponent
	},
];

@NgModule({
	imports: [RouterModule.forRoot(routes)],
	exports: [RouterModule]
})
export class AppRoutingModule { }
