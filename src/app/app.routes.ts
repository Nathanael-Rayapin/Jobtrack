import { Routes } from '@angular/router';
import { Applications } from './pages/applications/applications';

export const routes: Routes = [
    {
        path: '',
        redirectTo: '/Applications',
        pathMatch: 'full',
    },
    {
        path: 'Applications',
        component: Applications
    },
    {
        path: 'Board-view',
        loadComponent: () => import('./pages/board-view/board-view').then(m => m.BoardView),
    },
];
