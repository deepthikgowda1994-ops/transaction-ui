import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TransactionTableComponent } from '../../../core/components/transaction-table.component/transaction-table.component';
import { Transaction } from '../../../core/interface/transation.interface';
import { TableColumn } from '../../../core/interface/table.interface';
import { BudgetHelperService } from '../../../core/services/budget-helper.service';
import { TableColumns } from '../../../core/constants/table.constant';
import { BudgetStateService } from '../../../core/services/budget-state.service';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-transaction-list',
  imports: [CommonModule, TransactionTableComponent],
  templateUrl: './transaction-list.html',
  styleUrl: './transaction-list.scss',
})
export class TransactionList implements OnInit {
  helperService = inject(BudgetHelperService);
  stateService = inject(BudgetStateService);

  transactions: Observable<Transaction[]> = this.stateService.getTransactions();
  columns: TableColumn[] = TableColumns;
  loading$ = this.stateService.getLoading();

  ngOnInit(): void {
    this.helperService.loadTransactions();
  }
}
