import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { Payment } from '../interface/payment.interface';
import { Category } from '../interface/category.interface';
import { Transaction } from '../interface/transation.interface';

@Injectable({
  providedIn: 'root',
})
export class BudgetStateService {
  private readonly paymentMethod: BehaviorSubject<Payment[]> = new BehaviorSubject<Payment[]>([]);
  private readonly categories: BehaviorSubject<Category[]> = new BehaviorSubject<Category[]>([]);
  private readonly loading: BehaviorSubject<boolean> = new BehaviorSubject<boolean>(false);
  private readonly transactionsList: BehaviorSubject<Transaction[]> = new BehaviorSubject<Transaction[]>([]);

  setTransactions(transactions: Transaction[]): void {
    this.transactionsList.next(transactions);
  }

  getTransactions(): Observable<Transaction[]> {
    return this.transactionsList.asObservable();
  }

  setPaymentMethods(methods: Payment[]) {
    this.paymentMethod.next(methods);
  }

  getPaymentMethods(): Observable<Payment[]> {
    return this.paymentMethod.asObservable();
  }

  setCategories(categories: Category[]): void {
    this.categories.next(categories);
  }

  getCategories(): Observable<Category[]> {
    return this.categories.asObservable();
  }

  setLoading(isLoading: boolean): void {
    this.loading.next(isLoading);
  }

  getLoading(): Observable<boolean> {
    return this.loading.asObservable();
  }
}
