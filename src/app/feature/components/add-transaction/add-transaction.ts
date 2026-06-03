import { Component, inject, OnDestroy } from '@angular/core';
import { BudgetHelperService } from '../../../core/services/budget-helper.service';
import { BudgetStateService } from '../../../core/services/budget-state.service';
import { FormGroup } from '@angular/forms';
import { Observable, Subject, takeUntil } from 'rxjs';
import { FormModel, Transaction } from '../../../core/interface/transation.interface';
import { Payment } from '../../../core/interface/payment.interface';
import { CommonModule } from '@angular/common';
import { BudgetFormComponent } from '../../../core/components/budget-form.component/budget-form.component';
import { TransactionTypes } from '../../../core/constants/transaction.constant';
import { ILabelKey } from '../../../core/interface/genric.interface';
import { Category } from '../../../core/interface/category.interface';

@Component({
  selector: 'app-add-transaction',
  imports: [CommonModule, BudgetFormComponent],
  templateUrl: './add-transaction.html',
  styleUrl: './add-transaction.scss',
})
export class AddTransaction implements OnDestroy {
  helperService = inject(BudgetHelperService);
  stateService = inject(BudgetStateService);
  transactionForm: FormGroup<FormModel<Transaction>> = this.helperService.getForms();
  transactionCategories: Observable<Category[]> = this.stateService.getCategories();
  paymentType: Observable<Payment[]> = this.stateService.getPaymentMethods();
  transactionType: ILabelKey[] = TransactionTypes;

  loading = this.stateService.getLoading();
  destroy$ = new Subject();

  ngOnDestroy(): void {
    this.destroy$.next(null);
    this.destroy$.complete();
  }

  submit(event: Transaction) {
    this.stateService.setLoading(true);
    this.helperService.submitBudget(event)
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: (response: Transaction) => {
          this.transactionForm.reset();
          this.transactionForm = this.helperService.getForms();
        },
        error: (error: any) => {
          console.error('Error adding expense:', error);
        },
        complete: () => {
          this.stateService.setLoading(false);
        }
      });
  }
}
