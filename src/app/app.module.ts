import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { HomeComponent } from './presentation/pages/home/home.component';
import { HeaderComponent } from './presentation/components/header/header.component';


import { RegisterComponent } from './presentation/pages/user/auth/register/register.component';
import { TopBarComponent } from './presentation/components/top-bar/top-bar.component';
import { CardComponent } from './presentation/components/card/card.component';
import { ProductDetailComponent } from './presentation/pages/product-detail/product-detail.component';
import { FooterComponent } from './presentation/components/footer/footer.component';
import { ButtonNavBarComponent } from './presentation/components/button-nav-bar/button-nav-bar.component';
import { HttpClientModule, HTTP_INTERCEPTORS } from '@angular/common/http';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { CardLoadingComponent } from './presentation/components/card-loading/card-loading.component';
import { BannerComponent } from './presentation/components/banner/banner.component';
import { CategoryComponent } from './presentation/components/category/category.component';
import { CartComponent } from './presentation/components/cart/cart.component';
import { ScrollableNavbarComponent } from './presentation/components/scrollable-navbar/scrollable-navbar.component';
import { ProductListComponent } from './presentation/pages/product-list/product-list.component';
import { CollectionComponent } from './presentation/components/collection/collection.component';
import { CheckoutComponent } from './presentation/pages/checkout/checkout.component';

import { LoginComponent } from './presentation/pages/user/auth/login/login.component';
import { ShowMessageComponent } from './presentation/components/show-message/show-message.component';
import { GlobalHeaderInterceptor } from './interceptors/global-header.interceptor';
import { ErrorInterceptor } from './interceptors/http-error.interceptor';
import { DatePipe } from '@angular/common';
import { ProfileComponent } from './presentation/pages/user/profile/profile.component';
import { PaymentComponent } from './presentation/pages/payment/payment.component';
import { StoreModule } from '@ngrx/store';
import { SearchPopupComponent } from './presentation/components/search-popup/search-popup.component';
import { SearchInputComponent } from './presentation/components/search-input/search-input.component';
import { EditProfileComponent } from './presentation/pages/user/edit-profile/edit-profile.component';
import { ChangePasswordComponent } from './presentation/pages/user/change-password/change-password.component';
import { FavoriteListComponent } from './presentation/pages/favorite-list/favorite-list.component';
import { OrderListComponent } from './presentation/pages/order/order-list/order-list.component';
import { OrderDetailComponent } from './presentation/pages/order/order-detail/order-detail.component';
import { NotiComponent } from './presentation/pages/notifications/noti/noti.component';
import { CallCenterComponent } from './presentation/pages/call-center/call-center.component';
import { MembershipComponent } from './presentation/pages/membership/membership.component';
import { ResetPasswordComponent } from './presentation/pages/user/auth/reset-password/reset-password.component';
import { AuthHeaderComponent } from './presentation/pages/user/auth/auth-header/auth-header.component';
import { TurnstileComponent } from './turnstile/turnstile.component';
import { ReferralComponent } from './presentation/pages/user/referral/referral.component';



@NgModule({
  declarations: [
    AppComponent,
    HomeComponent,
    HeaderComponent,
    BannerComponent,
    LoginComponent,
    ShowMessageComponent,
    RegisterComponent,
    TopBarComponent,
    CardComponent,
    ProductDetailComponent,
    FooterComponent,
    ButtonNavBarComponent,
    CardLoadingComponent,
    CategoryComponent,
    CartComponent,
    ScrollableNavbarComponent,
    ProductListComponent,
    CollectionComponent,
    CheckoutComponent,
    ProfileComponent,
    PaymentComponent,
    SearchPopupComponent,
    SearchInputComponent,
    EditProfileComponent,
    ChangePasswordComponent,
    FavoriteListComponent,
    OrderListComponent,
    OrderDetailComponent,
    NotiComponent,
    CallCenterComponent,
    MembershipComponent,
    ResetPasswordComponent,
    AuthHeaderComponent,
    ReferralComponent,
    // TurnstileComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    HttpClientModule,
    FormsModule,
    ReactiveFormsModule,
    StoreModule.forRoot({}, {}),
  ],
  providers: [
    DatePipe,
        {
            provide: HTTP_INTERCEPTORS,
            useClass: GlobalHeaderInterceptor,
            multi: true,
        },
        {
            provide: HTTP_INTERCEPTORS,
            useClass: ErrorInterceptor,
            multi: true,
        },
  ],
  bootstrap: [AppComponent]
})
export class AppModule { }
