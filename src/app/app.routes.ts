import { Routes } from '@angular/router';

export const routes: Routes = [
    {
        path: 'add-transaction',
        title: 'Add Transaction',
        loadComponent: () =>
            import('./feature/components/add-transaction/add-transaction').then(c => c.AddTransaction)
    },
    {
        path: 'calculate-budget',
        title: 'Calculate Budget',
        loadComponent: () =>
            import('./feature/components/budget-calculator/budget-calculator').then(c => c.BudgetCalculator)
    },
    {
        path: 'view-transaction-list',
        title: 'View Transaction List',
        loadComponent: () =>
            import('./feature/components/transaction-list/transaction-list').then(c => c.TransactionList)
    },
];
