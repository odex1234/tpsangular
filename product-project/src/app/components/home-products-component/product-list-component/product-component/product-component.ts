import { Component, OnInit, inject, input , output} from '@angular/core';
import { Product } from '../../../../models/Product';
import { ProductService } from '../../../../services/product-service/product-service';
import { computed } from '@angular/core';
import { Router, RouterLink } from '@angular/router';


@Component({
  selector: 'app-product-component',
  imports: [RouterLink],
  templateUrl: './product-component.html',
  styleUrl: './product-component.css',
})
export class ProductComponent /*implements OnInit*/ {
  product = input<Product>();
  productService = inject(ProductService);
  randomImageIndex = computed(() => 
  Math.floor(Math.random() * (this.product()?.images?.length || 1))
);
  productPanel = output<Product>();
  productID = output<number>();
  router = inject(Router);
  isInPannel = input<Boolean>(false);


  addToPannel(product: Product) {
    this.productPanel.emit(product);
  }

  deleteFromPannel(pID: number) {
    this.productID.emit(pID);
  }
  /*
  ngOnInit(): void {
    this.productService.getProduct(10).subscribe(p => {
      this.product = p;
    });
  }*/
}
