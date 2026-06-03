import { Pipe, PipeTransform } from '@angular/core';
import { TableColumn } from '../interface/table.interface';

@Pipe({
    name: 'columnValue',
    standalone: true,
})
export class ColumnValuePipe implements PipeTransform {
    transform(item: any, column: TableColumn): string {
        const value = item[column.key];
        return column.formatter ? column.formatter(value) : (value || '');
    }
}
