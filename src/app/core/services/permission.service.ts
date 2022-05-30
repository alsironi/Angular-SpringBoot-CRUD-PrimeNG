import { Injectable } from '@angular/core';

export type AppRole = 'ADMIN' | 'EDITOR' | 'VIEWER';

@Injectable({ providedIn: 'root' })
export class PermissionService {
  private roles: AppRole[] = ['VIEWER'];

  setRoles(roles: AppRole[]): void {
    this.roles = roles;
  }

  can(permission: 'read' | 'write' | 'delete'): boolean {
    if (permission === 'read') return this.roles.length > 0;
    if (permission === 'write') return this.roles.includes('ADMIN') || this.roles.includes('EDITOR');
    return this.roles.includes('ADMIN');
  }
}
