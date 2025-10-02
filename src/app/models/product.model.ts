export interface Product {
  id: number;
  nombre: string;
  descripcion: string | null;
  precio: string;
  stock: number;
  imagen: string | null;
  activo: boolean;
  created_at: string;
  updated_at: string;
}

export interface ProductResponse {
  data: Product[];
}

export interface ProductSingleResponse {
  data: Product;
}

export interface CreateProductDto {
  nombre: string;
  descripcion?: string;
  precio: number;
  stock: number;
  imagen?: string;
  activo?: boolean;
}

export interface UpdateProductDto {
  nombre?: string;
  descripcion?: string;
  precio?: number;
  stock?: number;
  imagen?: string;
  activo?: boolean;
}
