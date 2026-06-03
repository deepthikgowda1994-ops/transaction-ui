import { TableColumn } from "../interface/table.interface";

export const TableColumns: TableColumn[] = [
    { label: 'Amount', key: 'amount' },
    {
        label: 'Category',
        key: 'category',
        formatter: (value: any) => value?.name || ''
    },
    {
        label: 'Date',
        key: 'date',
        formatter: (value: string) => new Date(value).toLocaleDateString('en-US')
    },
    { label: 'Payment Method', key: 'paymentMethod', formatter: (value: any) => value?.name || '' },
    {
        label: 'Type',
        key: 'transactionType',
        formatter: (value: string) => value
    },
    { label: 'Notes', key: 'notes' },
]