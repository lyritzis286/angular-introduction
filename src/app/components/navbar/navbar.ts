import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { UserService } from '../../shared/services/user.service';
import { MatIconModule } from '@angular/material/icon';
import { CommonModule } from '@angular/common';
import { GoogleService } from '../../shared/services/google.service';
@Component({
  imports: [RouterLink, MatIconModule, CommonModule],
  selector: 'app-navbar',
  styleUrl: './navbar.css',
  templateUrl: './navbar.html',
})
export class Navbar {
  userService = inject(UserService);
  user = this.userService.user;

  googleService = inject(GoogleService);
  googleUser = this.googleService.googleUser;

  logout() {
    this.userService.logoutUser();
  }
}
