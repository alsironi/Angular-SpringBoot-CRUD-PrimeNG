import { Injectable } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class NotificationService {
  success(detail: string): void {
    console.info('[success]', detail);
  }

  error(detail: string): void {
    console.error('[error]', detail);
  }
}
