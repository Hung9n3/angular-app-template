import { Component } from '@angular/core';
import { AuthService } from '../services/auth.service';
import { setToken } from '../../../core/token.util';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'auth-login',
  standalone: true,
  templateUrl: './login-page.html',
  styleUrl: './login-page.scss',
})
export class LoginComponent {
  constructor(
    private authService: AuthService,
    private router: Router,
    private route: ActivatedRoute
  ) {}

  login() {
    this.authService
      .login({ username: 'emilys', password: 'emilyspass', expiresInMins: 30 })
      .subscribe({
        next: (res: any) => {
          setToken(res.token);
          const returnUrl =
            this.route.snapshot.queryParamMap.get('returnUrl') || '/todos';
          this.router.navigate([returnUrl]);
        },
        error: (err) => console.error('Login error:', err),
      });
  }
}
