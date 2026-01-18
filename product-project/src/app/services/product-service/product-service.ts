import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable, map } from 'rxjs';
import { Product } from '../../models/Product';

interface ProductResponse {
  products: Product[];
}

@Injectable({
  providedIn: 'root',
})
export class ProductService {
  api: string = 'https://dummyjson.com/products';

  constructor(private http: HttpClient) {}

  getProduct(id: number): Observable<Product> {
    return this.http.get<Product>(`${this.api}/${id}`);
  }

  getProducts(): Observable<Product[]> {
    return this.http.get<{products: Product[]}>(this.api).pipe(
      map(response => response.products)
    );
  }

  deleteProduct(id: number): Observable<Product> {
    return this.http.delete<Product>(`${this.api}/${id}`);
  }
}
