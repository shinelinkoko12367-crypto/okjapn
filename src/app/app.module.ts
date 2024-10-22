import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { HomeComponent } from './presentation/pages/home/home.component';
import { HeaderComponent } from './presentation/components/header/header.component';

import { LoginComponent } from './presentation/pages/auth/login/login.component';
import { RegisterComponent } from './presentation/pages/auth/register/register.component';
import { TopBarComponent } from './presentation/components/top-bar/top-bar.component';
import { CardComponent } from './presentation/components/card/card.component';
import { ProductDetailComponent } from './presentation/pages/product-detail/product-detail.component';
import { FooterComponent } from './presentation/components/footer/footer.component';
import { ButtonNavBarComponent } from './presentation/components/button-nav-bar/button-nav-bar.component';
import { HttpClientModule } from '@angular/common/http';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { CardLoadingComponent } from './presentation/components/card-loading/card-loading.component';
import { BannerComponent } from './presentation/components/banner/banner.component';
import { CategoryComponent } from './presentation/components/category/category.component';
import { CartComponent } from './presentation/components/cart/cart.component';
import { ScrollableNavbarComponent } from './presentation/components/scrollable-navbar/scrollable-navbar.component';
import { ProductListComponent } from './presentation/pages/product-list/product-list.component';
import { CollectionComponent } from './presentation/components/collection/collection.component';
import { CheckoutComponent } from './presentation/pages/checkout/checkout.component';

@NgModule({
  declarations: [
    AppComponent,
    HomeComponent,
    HeaderComponent,
    BannerComponent,
    LoginComponent,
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
    CheckoutComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    HttpClientModule,
    FormsModule,
    ReactiveFormsModule,
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
