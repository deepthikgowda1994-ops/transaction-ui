import { Component, EventEmitter, Input, Output } from '@angular/core';
import { FormGroup, ReactiveFormsModule } from '@angular/forms';
import { Transaction } from '../../interface/transation.interface';
import { Payment } from '../../interface/payment.interface';
import { CommonModule } from '@angular/common';
import { BtnDirective } from '../../directives/btn.directive';
import { BtnColorDirective } from '../../directives/btn-color.directive';
import { ILabelKey } from '../../interface/genric.interface';
import { Category } from '../../interface/category.interface';

@Component({
  selector: 'app-budget-form',
  imports: [CommonModule, ReactiveFormsModule, BtnDirective, BtnColorDirective],
  templateUrl: './budget-form.component.html',
  styleUrl: './budget-form.component.scss',
})
export class BudgetFormComponent {
  @Input() budgetForm: FormGroup = new FormGroup({});

  @Input() budgetCategories: Category[] = [];

  @Input() paymentType: Payment[] = [];

  @Input() transactionType: ILabelKey[] = [];

  @Output() formSubmit = new EventEmitter<Transaction>();

  submit() {
    this.formSubmit.emit(this.budgetForm.value);
  }
}
