import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { HttpClientModule } from '@angular/common/http';
import { FormsModule } from '@angular/forms';
import { AppComponent } from './app.component';
import { ProductListComponent }
import { EurPricePipe } from './shared/pipes/eur-price.pipe'; from './features/products/product-list.component';

@NgModule({
  declarations: [AppComponent, ProductListComponent, EurPricePipe],
  imports: [BrowserModule, HttpClientModule, FormsModule],
  bootstrap: [AppComponent]
})
export class AppModule {}
