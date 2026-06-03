import { TableColumn } from "../../core/interface/table.interface";

export const BudgetColumns: TableColumn[] = [
    { label: 'ID', key: 'id' },
    { label: 'Amount', key: 'amount' },
    { label: 'Category', key: 'category' },
    {
        label: 'Date',
        key: 'date',
        formatter: (value: string) => new Date(value).toLocaleDateString('en-US')
    },
    { label: 'Payment Method', key: 'paymentMethod', formatter: (value: any) => value?.name || '' },
    { label: 'Notes', key: 'notes' },
    {
        label: 'Type',
        key: 'transactionType',
        formatter: (value: string) => value
    }
]