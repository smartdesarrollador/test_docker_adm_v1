import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ProductService } from '../../../services/product.service';
import { Product } from '../../../models/product.model';

@Component({
  selector: 'app-product-list',
  imports: [CommonModule],
  templateUrl: './product-list.html',
  styleUrl: './product-list.css',
})
export class ProductList implements OnInit {
  products = signal<Product[]>([]);
  loading = signal<boolean>(false);
  error = signal<string | null>(null);

  constructor(private productService: ProductService) {}

  ngOnInit(): void {
    this.loadProducts();
  }

  loadProducts(): void {
    this.loading.set(true);
    this.error.set(null);

    console.log('🔍 Iniciando carga de productos...');
    console.log('🌐 URL de la API:', 'http://localhost:8000/api/products');

    this.productService.getProducts().subscribe({
      next: (products) => {
        console.log('✅ Productos recibidos:', products);
        console.log('📊 Cantidad de productos:', products.length);
        this.products.set(products);
        this.loading.set(false);
        console.log('🔄 Estado actualizado - loading:', this.loading(), 'products.length:', this.products().length);
        console.log('🔄 Productos en el componente:', this.products());
      },
      error: (err) => {
        console.error('❌ Error completo:', err);
        console.error('📝 Estado HTTP:', err.status);
        console.error('📝 Mensaje:', err.message);
        console.error('📝 Error completo:', JSON.stringify(err, null, 2));
        this.error.set('Error al cargar los productos: ' + (err.message || err.status));
        this.loading.set(false);
      },
    });
  }

  deleteProduct(id: number): void {
    if (confirm('¿Estás seguro de eliminar este producto?')) {
      this.productService.deleteProduct(id).subscribe({
        next: () => {
          this.loadProducts();
        },
        error: (err) => {
          this.error.set('Error al eliminar el producto');
          console.error('Error:', err);
        },
      });
    }
  }
}
