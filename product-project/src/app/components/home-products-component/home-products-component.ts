import { Component } from '@angular/core';
import { NavbarComponent } from './navbar-component/navbar-component';
import { ProductListComponent } from './product-list-component/product-list-component';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-home-products-component',
  imports: [NavbarComponent, ProductListComponent],
  templateUrl: './home-products-component.html',
  styleUrl: './home-products-component.css',
})
export class HomeProductsComponent {

}
