import { Injectable } from '@angular/core';
import { environment } from '../../../environments/environment';

@Injectable({ providedIn: 'root' })
export class LoggerService {
  debug(message: string, payload?: unknown): void {
    if (!environment.production) {
      console.debug(message, payload);
    }
  }

  error(message: string, payload?: unknown): void {
    console.error(message, payload);
  }
}
