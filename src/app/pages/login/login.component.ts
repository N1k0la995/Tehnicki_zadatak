import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-login',
  standalone: false,
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'

})
export class LoginComponent {

  username: string = '';
  password: string = '';
  error:string = '';

  constructor(
    private auth: AuthService,
    private router: Router
  ) {}

  onLogin() {
    const isLoggedIn = this.auth.login(this.username, this.password);

    if (isLoggedIn) {
      this.error = '';
      this.router.navigate(['/home']);
    } else {
      this.error = 'Pogresan Username ili Lozinka';
    }
  }
}
