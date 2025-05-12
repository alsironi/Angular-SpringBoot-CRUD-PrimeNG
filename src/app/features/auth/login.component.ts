import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../core/services/auth.service';
import { NotificationService } from '../../core/services/notification.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent {
  private readonly auth = inject(AuthService);
  private readonly router = inject(Router);
  private readonly notifications = inject(NotificationService);

  username = '';
  password = '';
  error = '';
  submitting = false;

  submit(): void {
    if (this.submitting) return;
    this.submitting = true;
    this.auth.login(this.username, this.password).subscribe({
      next: () => {
        this.submitting = false;
        this.notifications.success('Signed in');
        this.router.navigateByUrl('/');
      },
      error: () => {
        this.submitting = false;
        this.error = 'Invalid credentials';
        this.notifications.error('Invalid credentials');
      }
    });
  }
}
