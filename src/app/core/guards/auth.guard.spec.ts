import { TestBed } from '@angular/core/testing';
import { Router } from '@angular/router';
import { RouterTestingModule } from '@angular/router/testing';
import { of } from 'rxjs';
import { AuthService } from '../services/auth.service';
import { AuthGuard } from './auth.guard';

describe('AuthGuard', () => {
  it('allows activation when logged in', (done) => {
    TestBed.configureTestingModule({
      imports: [RouterTestingModule],
      providers: [
        AuthGuard,
        { provide: AuthService, useValue: { isLoggedIn: () => of(true) } }
      ]
    });
    const guard = TestBed.inject(AuthGuard);
    guard.canActivate().subscribe((result) => {
      expect(result).toBeTrue();
      done();
    });
  });
});
