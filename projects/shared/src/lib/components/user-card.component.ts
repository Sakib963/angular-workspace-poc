import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { User } from '../models/user.model';

@Component({
  selector: 'shared-user-card',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="user-card">
      <div class="user-header">
        <h3>{{ user.name }}</h3>
        <span class="role-badge" [ngClass]="'role-' + user.role">
          {{ user.role }}
        </span>
      </div>
      <div class="user-body">
        <p><strong>Email:</strong> {{ user.email }}</p>
        <p><strong>ID:</strong> {{ user.id }}</p>
        <p *ngIf="user.createdAt"><strong>Created:</strong> {{ user.createdAt | date }}</p>
      </div>
    </div>
  `,
  styles: [`
    .user-card {
      border: 1px solid #ddd;
      border-radius: 8px;
      padding: 16px;
      margin: 12px 0;
      background: #f9f9f9;
      box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
    }

    .user-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 12px;
      border-bottom: 1px solid #eee;
      padding-bottom: 8px;
    }

    .user-header h3 {
      margin: 0;
      color: #333;
    }

    .role-badge {
      padding: 4px 12px;
      border-radius: 20px;
      font-size: 12px;
      font-weight: 600;
      text-transform: uppercase;
    }

    .role-badge.role-admin {
      background: #e3f2fd;
      color: #1976d2;
    }

    .role-badge.role-customer {
      background: #f3e5f5;
      color: #7b1fa2;
    }

    .user-body {
      font-size: 14px;
      color: #666;
    }

    .user-body p {
      margin: 8px 0;
    }
  `]
})
export class UserCardComponent {
  @Input() user!: User;
}
