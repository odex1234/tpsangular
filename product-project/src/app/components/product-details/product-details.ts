import { Component, inject, input } from '@angular/core';
import { Product } from '../../models/Product';
import { PannelService } from '../../services/pannel-service';

@Component({
  selector: 'app-product-details',
  imports: [],
  templateUrl: './product-details.html',
  styleUrl: './product-details.css',
})
export class ProductDetails {
  product = input<Product>();
  pannelService = inject(PannelService);

  addToPannel(product: Product){
    this.pannelService.addProduct(product);
  }
}
