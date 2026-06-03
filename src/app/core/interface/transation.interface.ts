import { FormControl } from "@angular/forms";
import { Payment } from "./payment.interface";
import { Category } from "./category.interface";

export interface Transaction {
    id?: string;
    amount: number;
    category: Category;
    date: string;
    paymentMethod: Payment;
    notes?: string;
    transactionType: string;
}

export interface BudgetRequest {
    amount: number;
    category: Category;
    date: string;
    paymentMethod: Payment;
    notes?: string;
    transactionType: string;
}

export type FormModel<T> = {
    [K in keyof T]: FormControl<T[K] | null>;
};