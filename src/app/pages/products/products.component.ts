import { HttpClient } from '@angular/common/http';
import { Component } from '@angular/core';

@Component({
  selector: 'app-products',
  templateUrl: './products.component.html',
  styleUrls: ['./products.component.css']
})
export class ProductsComponent {
  products: any[] = [];
  sortedProducts: any[] = [];
  sortOrder: 'asc' | 'desc' = 'asc';

  constructor(private http: HttpClient) {}

  ngOnInit() {
    this.http.get<any>('https://dummyjson.com/products')
      .subscribe(res => {
        this.products = res.products;
        this.sortedProducts = [...this.products];
      });
  }

  sortByPrice() {
    this.sortOrder = this.sortOrder === 'asc' ? 'desc' : 'asc';

    this.sortedProducts.sort((a, b) =>
      this.sortOrder === 'asc'
        ? a.price - b.price
        : b.price - a.price
    );
  }
}
