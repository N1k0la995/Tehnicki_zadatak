import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
private loggedIn = false;

  login(username: string, password: string): boolean {
    const user = username.trim().toLowerCase();
    const pass = password.trim().toLowerCase();

    if (user === 'test' && pass === 'test123') {
      this.loggedIn = true;
      return true;
    }
    return false;
  }

  isLoggedIn(): boolean {
    return this.loggedIn;
  }
}