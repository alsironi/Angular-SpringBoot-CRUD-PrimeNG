import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { Router, RouterOutlet } from '@angular/router';
import { MessageService } from 'primeng/api';
import { ToastModule } from 'primeng/toast';
import { ButtonModule } from 'primeng/button';
import { AsyncPipe } from '@angular/common';
import { environment } from '../environments/environment';
import { AuthService } from './core/services/auth.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, ToastModule, ButtonModule, AsyncPipe],
  providers: [MessageService],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  private readonly auth = inject(AuthService);
  private readonly router = inject(Router);

  title = 'Products CRUD';
  apiBaseUrl = environment.apiBaseUrl;
  isLoggedIn$ = this.auth.isLoggedIn();

  logout(): void {
    this.auth.logout();
    this.router.navigateByUrl('/login');
  }
}
