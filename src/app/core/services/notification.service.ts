import { Injectable, inject } from '@angular/core';
import { MessageService } from 'primeng/api';

const SUCCESS_LIFE_MS = 3000;
const ERROR_LIFE_MS = 5000;

@Injectable({ providedIn: 'root' })
export class NotificationService {
  private readonly messages = inject(MessageService);

  success(detail: string): void {
    this.messages.add({ severity: 'success', summary: 'Success', detail, life: SUCCESS_LIFE_MS });
  }

  error(detail: string): void {
    this.messages.add({ severity: 'error', summary: 'Error', detail, life: ERROR_LIFE_MS });
  }
}
