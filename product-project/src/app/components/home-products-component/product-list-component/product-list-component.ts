import { Component , inject, OnInit} from '@angular/core';
import { ProductComponent } from './product-component/product-component';
import { ProductService } from '../../../services/product-service/product-service';
import { Product } from '../../../models/Product';
import { Router } from '@angular/router';
import { PannelService } from '../../../services/pannel-service';


@Component({
  selector: 'app-product-list-component',
  imports: [ProductComponent],
  templateUrl: './product-list-component.html',
  styleUrl: './product-list-component.css',
})
export class ProductListComponent implements OnInit {
  productService = inject(ProductService);
  pannelService = inject(PannelService);
  router = inject(Router);
  
  products: Product[] | null = null;
  
  pannel = this.pannelService.pannelProducts;

  ngOnInit(): void {
    this.productService.getProducts().subscribe(prods => {
      this.products = prods;
    });
  }

  onPannelAdd(product: Product) {
    this.pannelService.addProduct(product);
  }
  
  onDeleteFromPannel(id: number) {
    this.pannelService.removeProduct(id);
  }
}

