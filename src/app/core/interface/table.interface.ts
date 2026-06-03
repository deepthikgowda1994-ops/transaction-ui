export interface TableColumn {
    label: string;
    key: string;
    formatter?: (value: any) => string;
}