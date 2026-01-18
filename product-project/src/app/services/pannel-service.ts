import { Injectable, signal } from '@angular/core';
import { Product } from '../models/Product';

@Injectable({
  providedIn: 'root'
})
export class PannelService {
  private pannel = signal<Product[]>([]);
  

  pannelProducts = this.pannel.asReadonly();
  
  addProduct(product: Product) {
    const current = this.pannel();
    if (!current.find(p => p.id === product.id)) {
      this.pannel.set([...current, product]);
    }
  }
  
  removeProduct(productId: number) {
    const current = this.pannel();
    this.pannel.set(current.filter(p => p.id !== productId));
  }
  
}
