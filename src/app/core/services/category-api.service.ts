import { HttpClient } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { Category } from "../interface/category.interface";
import { Observable } from "rxjs";

@Injectable({
    providedIn: 'root'
})
export class CategoryApiService {
    constructor(private readonly http: HttpClient) { }

    getCategories(baseApi: string): Observable<Category[]> {
        return this.http.get<Category[]>(`${baseApi}/categories`);
    }
}