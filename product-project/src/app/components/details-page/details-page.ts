import { Component, inject, numberAttribute, OnInit } from '@angular/core';
import { NavbarComponent } from '../home-products-component/navbar-component/navbar-component';
import { ActivatedRoute } from '@angular/router';
import { Product } from '../../models/Product';
import { ProductService } from '../../services/product-service/product-service';
import { ProductDetails } from '../product-details/product-details';

@Component({
  selector: 'app-details-page',
  imports: [NavbarComponent, ProductDetails],
  templateUrl: './details-page.html',
  styleUrl: './details-page.css',
})
export class DetailsPage implements OnInit {
  constructor(private route: ActivatedRoute){

  }
  productService = inject(ProductService);
  product: Product | null = null;

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    this.productService.getProduct(Number(id)).subscribe( p => {
      this.product = p ;
    })
  }
}
