import { Injectable } from '@angular/core';
import { AddCategoryRequest } from '../models/add-category-request.model';
import { Observable } from 'rxjs';
import { HttpClient } from '@angular/common/http';
import { CategoryRequestModel } from '../models/category-request.model';
import { environment } from 'src/environments/environment';
import { UpdateCategoryRequest } from '../models/update-category-request.model';
/*
export interface Category {
  id: number;
  name: string;
  urlHandle: string;
}
*/
@Injectable({
  providedIn: 'root'
})
export class CategoryService {

  constructor(private http: HttpClient) { }

  addCategory(model: AddCategoryRequest): Observable<void>{
    return this.http.post<void>(`${environment.apiBaseUrl}/api/Categories`,model)
  }

  getCategoryList(): Observable<CategoryRequestModel[]> {
    return this.http.get<CategoryRequestModel[]>(`${environment.apiBaseUrl}/api/Categories`);
    //return this.http.get<CategoryRequestModel[]>('https://localhost:7270/api/Categories');
  }

  getCategoryListTest() {
    //return this.http.get<CategoryRequestModel[]>(`${environment.apiBaseUrl}/api/Categories`);
    //return this.http.get<CategoryRequestModel[]>('https://localhost:7270/api/Categories');

    const resultat = 10 * 5;
    console.log('Résultat dans le service :', resultat);
    return resultat;
  }

  getCategoryById(id:string): Observable<CategoryRequestModel>{
    return this.http.get<CategoryRequestModel>(`${environment.apiBaseUrl}/api/Categories/${id}`);
  }

  updateCategory(id:string, updateCategoryRequest: UpdateCategoryRequest): Observable<CategoryRequestModel>{
    return this.http.put<CategoryRequestModel>(`${environment.apiBaseUrl}/api/Categories/${id}`,updateCategoryRequest)
  }
}
