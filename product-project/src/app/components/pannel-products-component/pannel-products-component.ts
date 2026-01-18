import { Component } from '@angular/core';
import { NavbarComponent } from '../home-products-component/navbar-component/navbar-component';
import { ProductListComponent } from "../home-products-component/product-list-component/product-list-component";

@Component({
  selector: 'app-pannel-products-component',
  imports: [NavbarComponent, ProductListComponent],
  templateUrl: './pannel-products-component.html',
  styleUrl: './pannel-products-component.css',
})
export class PannelProductsComponent {

}
