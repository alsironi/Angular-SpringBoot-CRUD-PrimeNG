import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { environment } from '../../../environments/environment';
import { AuthService } from './auth.service';

describe('AuthService', () => {
  let service: AuthService;
  let http: HttpTestingController;

  beforeEach(() => {
    localStorage.clear();
    TestBed.configureTestingModule({ imports: [HttpClientTestingModule] });
    service = TestBed.inject(AuthService);
    http = TestBed.inject(HttpTestingController);
  });

  afterEach(() => http.verify());

  it('stores access token on login', () => {
    service.login('admin', 'secret').subscribe();
    const req = http.expectOne(`${environment.apiBaseUrl}/auth/login`);
    req.flush({ accessToken: 'jwt-token' });
    expect(service.token()).toBe('jwt-token');
  });

  it('clears token on logout', () => {
    localStorage.setItem('access_token', 'x');
    service.logout();
    expect(service.token()).toBeNull();
  });
});
