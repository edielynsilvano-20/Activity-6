import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './app.html',
  styleUrls: ['./app.css']
})
export class App {

  // PAGE CONTROL
  page: 'login' | 'register' | 'dashboard' = 'login';
  view: 'home' | 'profile' = 'home';

  // LOGIN
  username = '';
  password = '';
  isLoggedIn = false;

  // REGISTER TABLE
  users: any[] = [];

  // LOGIN
  login() {
    if (this.username && this.password) {
      this.isLoggedIn = true;
      this.page = 'dashboard';
      this.view = 'home';
    }
  }

  logout() {
    this.isLoggedIn = false;
    this.username = '';
    this.password = '';
    this.page = 'login';
  }

  // REGISTER
  registerUser() {
    this.users.push({
      username: this.username,
      password: this.password
    });
  }

  goTo(page: any) {
    this.page = page;
  }

  setView(v: any) {
    this.view = v;
  }
}