import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Transaction } from '../../interface/transation.interface';
import { TableColumn } from '../../interface/table.interface';
import { ColumnValuePipe } from '../../pipes/column-value.pipe';

@Component({
    selector: 'app-transaction-table',
    standalone: true,
    imports: [CommonModule, ColumnValuePipe],
    templateUrl: './transaction-table.component.html',
    styleUrl: './transaction-table.component.scss'
})
export class TransactionTableComponent {
    @Input() transactionData: Transaction[] = [];
    @Input() columns: TableColumn[] = [];
}
