import { importProvidersFrom } from '@angular/core';
import { bootstrapApplication } from '@angular/platform-browser';
import { HttpClientModule, HTTP_INTERCEPTORS } from '@angular/common/http';
import { provideRouter } from '@angular/router';
import { AppComponent } from './app/app.component';
import { authGuardFn } from './app/core/guards/auth.fn';
import { HttpErrorInterceptor } from './app/core/interceptors/http-error.interceptor';
import { JwtInterceptor } from './app/core/interceptors/jwt.interceptor';
import { LoginComponent } from './app/features/auth/login.component';
import { ProductDetailComponent } from './app/features/products/product-detail.component';
import { ProductListComponent } from './app/features/products/product-list.component';

bootstrapApplication(AppComponent, {
  providers: [
    importProvidersFrom(HttpClientModule),
    { provide: HTTP_INTERCEPTORS, useClass: JwtInterceptor, multi: true },
    { provide: HTTP_INTERCEPTORS, useClass: HttpErrorInterceptor, multi: true },
    provideRouter([
      { path: 'login', component: LoginComponent },
      { path: '', component: ProductListComponent, canActivate: [authGuardFn] },
      { path: 'products/:id', component: ProductDetailComponent, canActivate: [authGuardFn] },
      { path: '**', redirectTo: '' }
    ])
  ]
}).catch((err) => console.error(err));
