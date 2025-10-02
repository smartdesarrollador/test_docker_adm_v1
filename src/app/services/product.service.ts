import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import {
  Product,
  ProductResponse,
  ProductSingleResponse,
  CreateProductDto,
  UpdateProductDto,
} from '../models/product.model';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root',
})
export class ProductService {
  private apiUrl = `${environment.apiUrl}/products`;

  constructor(private http: HttpClient) {}

  getProducts(): Observable<Product[]> {
    console.log('🚀 Llamando a:', this.apiUrl);
    return this.http
      .get<ProductResponse>(this.apiUrl)
      .pipe(
        map((response) => {
          console.log('📦 Respuesta recibida:', response);
          return response.data;
        })
      );
  }

  getProduct(id: number): Observable<Product> {
    return this.http
      .get<ProductSingleResponse>(`${this.apiUrl}/${id}`)
      .pipe(map((response) => response.data));
  }

  createProduct(product: CreateProductDto): Observable<Product> {
    return this.http
      .post<ProductSingleResponse>(this.apiUrl, product)
      .pipe(map((response) => response.data));
  }

  updateProduct(id: number, product: UpdateProductDto): Observable<Product> {
    return this.http
      .put<ProductSingleResponse>(`${this.apiUrl}/${id}`, product)
      .pipe(map((response) => response.data));
  }

  deleteProduct(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
}
