import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { BudgetRequest, Transaction } from '../interface/transation.interface';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class BudgetApiService {
  constructor(private readonly http: HttpClient) { }

  addExpense(baseApi: string, expense: BudgetRequest): Observable<Transaction> {
    return this.http.post<Transaction>(`${baseApi}/budget`, expense);
  }

  getBudgets(baseApi: string): Observable<Transaction[]> {
    return this.http.get<Transaction[]>(`${baseApi}/budget`);
  }
}
