import { Observable } from 'rxjs';
import { retry } from 'rxjs/operators';

export function withTransientRetry<T>(source$: Observable<T>, times = 2): Observable<T> {
  return source$.pipe(retry(times));
}
