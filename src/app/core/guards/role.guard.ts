import { Injectable } from '@angular/core';
import { CanActivate, Router } from '@angular/router';
import { PermissionService } from '../services/permission.service';

@Injectable({ providedIn: 'root' })
export class RoleGuard implements CanActivate {
  constructor(private readonly permissions: PermissionService, private readonly router: Router) {}
  canActivate(): boolean {
    if (this.permissions.can('read')) return true;
    this.router.navigateByUrl('/login');
    return false;
  }
}
