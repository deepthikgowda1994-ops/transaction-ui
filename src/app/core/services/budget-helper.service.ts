import { Injectable, OnDestroy } from '@angular/core';
import { FormControl, FormGroup } from '@angular/forms';
import { FormModel, Transaction, BudgetRequest } from '../interface/transation.interface';
import { BudgetApiService } from './budget-api.service';
import { PaymentApiService } from './payment-api.service';
import { BudgetStateService } from './budget-state.service';
import { API_BASE_URL } from '../constants/generic.constant';
import { CategoryApiService } from './category-api.service';
import { Category } from '../interface/category.interface';
import { Payment } from '../interface/payment.interface';
import { combineLatest, Observable, Subject, takeUntil } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class BudgetHelperService implements OnDestroy {
  private destroy$ = new Subject<void>();
  constructor(
    private apiService: BudgetApiService,
    private paymentApi: PaymentApiService,
    private categoryApi: CategoryApiService,
    private stateService: BudgetStateService
  ) { }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  getForms(): FormGroup<FormModel<Transaction>> {
    return new FormGroup<FormModel<Transaction>>({
      amount: new FormControl(0),
      category: new FormControl(null),
      date: new FormControl(''),
      paymentMethod: new FormControl(null),
      notes: new FormControl(''),
      transactionType: new FormControl('Expense')
    });
  }

  init() {
    this.stateService.setLoading(true);
    combineLatest([
      this.paymentApi.getPaymentMethods(API_BASE_URL),
      this.categoryApi.getCategories(API_BASE_URL)
    ])
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: ([paymentMethods, categories]) => {
          this.stateService.setPaymentMethods(paymentMethods);
          this.stateService.setCategories(categories);
        },
        error: (error) => {
          console.error('Error fetching data:', error);
        },
        complete: () => {
          this.stateService.setLoading(false);
        }
      });
  }

  loadTransactions(): void {
    this.apiService.getBudgets(API_BASE_URL).pipe(
      takeUntil(this.destroy$)
    ).subscribe({
      next: (data) => {
        this.stateService.setTransactions(data);
      },
      error: (error) => {
        console.error('Error loading transactions:', error);
      }
    })
  }

  submitBudget(budget: Transaction): Observable<Transaction> {
    const requestBody: BudgetRequest = {
      amount: budget.amount,
      category: budget.category,
      date: budget.date,
      paymentMethod: {
        id: budget.paymentMethod?.id,
        name: budget.paymentMethod?.name
      },
      notes: budget.notes,
      transactionType: budget.transactionType
    };

    return this.apiService.addExpense(API_BASE_URL, requestBody)
  }
}
