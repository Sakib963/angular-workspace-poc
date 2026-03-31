import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { UserService, UserCardComponent } from 'shared';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, UserCardComponent],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {
  userService = inject(UserService);
  users = this.userService.getUsers();
  title = 'Customer Portal';
}
