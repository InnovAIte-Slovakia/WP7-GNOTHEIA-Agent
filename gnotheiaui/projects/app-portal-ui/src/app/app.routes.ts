import { Routes } from '@angular/router';
import { AUTH_REDIRECT_ROUTE, MAIN_ROUTES, NOT_FOUND_ROUTE, PUBLIC_ROUTES } from '@app/common/app.routes';
import { MainLayoutComponent } from '@app/common/layout/main-layout';
import { PublicLayoutComponent } from '@app/common/layout/public-layout/public-layout.component';
import { loginCanActivateChildFn } from '@app/common/services/guards/login-guard.service';

export const ROUTES: Routes = [
  AUTH_REDIRECT_ROUTE,
  {
    path: 'public',
    component: PublicLayoutComponent,
    children: PUBLIC_ROUTES
  },
  {
    path: '',
    component: MainLayoutComponent,
    canActivateChild: [loginCanActivateChildFn],
    data: { isMainLayout: true },
    children: MAIN_ROUTES
  },
  NOT_FOUND_ROUTE
];
