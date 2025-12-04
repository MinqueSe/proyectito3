import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError } from 'rxjs/operators';
import { Producto } from '../modelos/producto.model';

@Injectable({
  providedIn: 'root'
})
export class ProductService {
  private apiUrl = 'http://localhost/api_proyecto/public/products';

  constructor(private http: HttpClient) {}

  private getAuthHeaders(): HttpHeaders {
    const token = localStorage.getItem('token'); // tu JWT o token de sesión
    return new HttpHeaders({
      Authorization: token ? `Bearer ${token}` : ''
    });
  }

  getProducts(): Observable<Producto[]> {
    return this.http.get<Producto[]>(this.apiUrl, { headers: this.getAuthHeaders() })
      .pipe(catchError(this.handleError));
  }

  getProductById(id: number): Observable<Producto> {
    return this.http.get<Producto>(`${this.apiUrl}/${id}`, { headers: this.getAuthHeaders() })
      .pipe(catchError(this.handleError));
  }

  addProduct(productoData: any): Observable<any> {
    const formData = new FormData();
    Object.keys(productoData).forEach(key => {
      if (key === 'imagen' && productoData[key] instanceof File) {
        formData.append('imagen', productoData[key], productoData[key].name);
      } else {
        formData.append(key, productoData[key]);
      }
    });

    return this.http.post(this.apiUrl, formData, { headers: this.getAuthHeaders() })
      .pipe(catchError(this.handleError));
  }

  updateProduct(id: number, productoData: any): Observable<any> {
    const formData = new FormData();
    Object.keys(productoData).forEach(key => {
      if (key === 'imagen' && productoData[key] instanceof File) {
        formData.append('imagen', productoData[key], productoData[key].name);
      } else {
        formData.append(key, productoData[key]);
      }
    });

    return this.http.put(`${this.apiUrl}/${id}`, formData, { headers: this.getAuthHeaders() })
      .pipe(catchError(this.handleError));
  }

  deleteProduct(id: number): Observable<any> {
    return this.http.delete(`${this.apiUrl}/${id}`, { headers: this.getAuthHeaders() })
      .pipe(catchError(this.handleError));
  }

  private handleError(error: any): Observable<never> {
    console.error('Error en ProductService:', error);
    let errorMessage = 'Error al conectar con el servidor';
    if (error.error instanceof ErrorEvent) {
      errorMessage = error.error.message;
    } else {
      errorMessage = error.error?.mensaje || error.message || error.statusText;
    }
    return throwError(() => new Error(errorMessage));
  }
}
