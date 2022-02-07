import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { HTTP_INTERCEPTORS, HttpClientModule } from '@angular/common/http';
import { JwtInterceptor }
import { HttpErrorInterceptor } from './core/interceptors/http-error.interceptor'; from './core/interceptors/jwt.interceptor';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { ProductListComponent } from './features/products/product-list.component';
import { ProductDetailComponent } from './features/products/product-detail.component';
import { ProductFormComponent } from './features/products/product-form.component';
import { EurPricePipe }
import { LoginComponent }
import { ProductImportComponent } from './features/products/product-import.component'; from './features/auth/login.component'; from './shared/pipes/eur-price.pipe';

@NgModule({
  declarations: [AppComponent, ProductListComponent, ProductDetailComponent, ProductFormComponent, EurPricePipe, LoginComponent, ProductImportComponent],
  imports: [BrowserModule, HttpClientModule, FormsModule, ReactiveFormsModule, AppRoutingModule],
  providers: [
    { provide: HTTP_INTERCEPTORS, useClass: JwtInterceptor, multi: true },
    { provide: HTTP_INTERCEPTORS, useClass: HttpErrorInterceptor, multi: true }
  ],
  bootstrap: [AppComponent]
})
export class AppModule {}
