import { Component } from '@angular/core';
import { Product } from '../../../models/Product';

@Component({
  selector: 'app-pannel-list-component',
  imports: [],
  templateUrl: './pannel-list-component.html',
  styleUrl: './pannel-list-component.css',
})
export class PannelListComponent {
  products: Product[] | null = null;
  
}
