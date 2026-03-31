# Code Sharing Documentation

## Overview

This Angular workspace contains two independent applications (Admin Portal and Customer Portal) that share code through a central shared library. This document outlines what code is shared and how each application uses it.

---

## Workspace Structure

```
angular-workspace-poc/
├── projects/
│   ├── admin-portal/          (Port 4200)
│   ├── customer-portal/       (Port 4201)
│   └── shared/                (Shared Library)
├── angular.json
├── package.json
└── tsconfig.json
```

---

## Shared Library (`projects/shared/`)

The shared library contains reusable code that both applications depend on.

### 1. Models

**File:** `projects/shared/src/lib/models/user.model.ts`

```typescript
export interface User {
  id: number;
  name: string;
  email: string;
  role: 'admin' | 'user';
  createdAt: string;
}
```

**Purpose:** Defines the User data structure used across both applications.

**Used By:**
- Admin Portal - Display users in management table
- Customer Portal - Display community members

---

### 2. Services

**File:** `projects/shared/src/lib/services/user.service.ts`

**Service:** `UserService`

```typescript
export class UserService {
  private users = signal<User[]>([...]);
  
  getUsers(): User[] { ... }
  addUser(user: User): void { ... }
  updateUser(id: number, user: Partial<User>): void { ... }
  deleteUser(id: number): void { ... }
}
```

**Features:**
- Injectable singleton (providedIn: 'root')
- Signal-based state management
- CRUD operations for users
- Shared user data across both applications

**Used By:**
- Admin Portal - Manage and display users (add, edit, delete)
- Customer Portal - Display community members (read-only)

---

### 3. Components

**File:** `projects/shared/src/lib/components/user-card.component.ts`

**Component:** `SharedUserCardComponent`

```typescript
@Component({
  selector: 'shared-user-card',
  standalone: true,
  template: `...`,
  styleUrl: './user-card.component.scss'
})
export class UserCardComponent {
  user = input.required<User>();
}
```

**Features:**
- Standalone component
- Displays individual user profile card
- Shows user name, email, role badge, and creation date
- Responsive design
- Styled with modern CSS

**Used By:**
- Admin Portal - Table rows (users management section)
- Customer Portal - Community members grid (marked with SHARED badge)

---

### 4. Form Validators

**File:** `projects/shared/src/lib/validators/form.validators.ts`

**Validators Provided:**
- `emailValidator` - Validates email format
- `passwordValidator` - Validates password strength (8+ chars, uppercase, number, special)
- `phoneValidator` - Validates phone number format
- `minLengthValidator(length)` - Validates minimum string length

**Purpose:** Reusable validation logic for form inputs.

**Used By:**
- Admin Portal (potential user registration/edit forms)
- Customer Portal (potential checkout/profile forms)

---

### 5. Public API

**File:** `projects/shared/src/public-api.ts`

Exports all shared code:
```typescript
export * from './lib/models/user.model';
export * from './lib/services/user.service';
export * from './lib/components/user-card.component';
export * from './lib/validators/form.validators';
```

**Path Alias:** `@shared/*`

---

## Admin Portal (`projects/admin-portal/`)

### What It Uses From Shared

| Shared Code | Usage | Location |
|------------|-------|----------|
| `User Model` | Type definitions for admin data | app.ts |
| `UserService` | Inject service, subscribe to users signal | app.ts |
| `UserCardComponent` | Display user info in management table | app.html (inline in table rows) |
| `Form Validators` | Validation for user input forms | Not currently used (available for future) |

### Features Using Shared Code

**1. User Management Table** (app.html)
- Lists all users from UserService
- Shows user email, role, status
- Edit and delete buttons for each user
- Integrated with UserCardComponent for styled display

**2. Quick Actions** (app.html)
- "Add User" button to create new users
- Uses UserService.addUser() method

**3. System Overview** (app.html)
- Displays total user count from UserService
- Real-time updates via signal

### Dependency Graph

```
admin-portal/app.ts
  └── UserService (inject)
        ├── getUsers() → returns User[]
        ├── addUser()
        ├── updateUser()
        └── deleteUser()
  
admin-portal/app.html
  └── UserCardComponent
        └── receives User from service
```

---

## Customer Portal (`projects/customer-portal/`)

### What It Uses From Shared

| Shared Code | Usage | Location |
|------------|-------|----------|
| `User Model` | Type definitions for community display | app.ts |
| `UserService` | Inject service, subscribe to users signal | app.ts |
| `UserCardComponent` | Display user profile cards in community grid | app.html (community members section) |
| `Form Validators` | Validation for future checkout forms | Not currently used (available for future) |

### Features Using Shared Code

**1. Community Members Section** (app.html)
- Displays all registered users from UserService
- Uses UserCardComponent to render each user profile
- Marked with SHARED badge to indicate reused component
- Grid layout (auto-fill with 180px minimum)

**2. Real-Time User Display**
- Reads from same UserService singleton
- Any users added in Admin Portal appear here
- Any users deleted in Admin Portal are removed here

### Dependency Graph

```
customer-portal/app.ts
  └── UserService (inject)
        └── getUsers() → returns User[]
  
customer-portal/app.html
  └── UserCardComponent (in community section)
        └── receives User from service
```

---

## Data Flow Between Applications

### Scenario: Admin Adds a New User

1. **Admin Portal** - User clicks "Add User" button
2. **Admin Portal** - UserService.addUser() is called
3. **UserService** (Shared) - User signal is updated
4. **Customer Portal** - Community Members section automatically updates
5. **Result:** New user appears in both apps in real-time

### Scenario: Admin Edits a User

1. **Admin Portal** - User clicks "Edit" on a user
2. **Admin Portal** - UserService.updateUser() is called
3. **UserService** (Shared) - User signal is updated
4. **Customer Portal** - Community Members section reflects changes
5. **Result:** Updated user info appears in both apps

### Scenario: Admin Deletes a User

1. **Admin Portal** - User clicks "Delete" button
2. **Admin Portal** - UserService.deleteUser() is called
3. **UserService** (Shared) - User is removed from signal
4. **Customer Portal** - Community Members section no longer shows deleted user
5. **Result:** User is removed from both apps

---

## Import Examples

### In Admin Portal

```typescript
// admin-portal/src/app/app.ts
import { UserService } from '@shared/lib/services/user.service';
import { User } from '@shared/lib/models/user.model';
import { UserCardComponent } from '@shared/lib/components/user-card.component';

export class AppComponent {
  userService = inject(UserService);
  users = computed(() => this.userService.getUsers());
}
```

### In Customer Portal

```typescript
// customer-portal/src/app/app.ts
import { UserService } from '@shared/lib/services/user.service';
import { User } from '@shared/lib/models/user.model';
import { UserCardComponent } from '@shared/lib/components/user-card.component';

export class AppComponent {
  userService = inject(UserService);
  users = computed(() => this.userService.getUsers());
}
```

---

## Build Information

### Admin Portal
- **Build Size:** 247.67 kB (65.03 kB gzipped)
- **Type:** Application
- **Port:** 4200
- **Shared Dependencies:** 3/4 (Models, Service, Component)

### Customer Portal
- **Build Size:** 235.09 kB (62.88 kB gzipped)
- **Type:** Application
- **Port:** 4201
- **Shared Dependencies:** 3/4 (Models, Service, Component)

---

## Path Aliases Configuration

The workspace uses TypeScript path aliases for clean imports:

```json
{
  "compilerOptions": {
    "paths": {
      "@shared/*": ["projects/shared/src/*"]
    }
  }
}
```

This allows imports like:
```typescript
import { UserService } from '@shared/lib/services/user.service';
// Instead of:
// import { UserService } from '../../../projects/shared/src/lib/services/user.service';
```

---

## Summary

### What's Shared (4 Items)

1. **User Model** - Consistent data structure
2. **UserService** - Singleton for user state management
3. **UserCardComponent** - Reusable UI for displaying users
4. **Form Validators** - Reusable validation logic (optional, for future)

### Admin Portal Responsibilities

- User management (CRUD operations)
- Dashboard view with statistics
- User table with edit/delete capabilities
- System monitoring and quick actions

### Customer Portal Responsibilities

- E-commerce shopping interface
- Product catalog and shopping cart
- Order history and wishlist
- Community member display

### Key Benefits

✅ **Single Source of Truth** - UserService manages user data for both apps  
✅ **Code Reusability** - UserCardComponent used in both places  
✅ **Consistent Data Types** - User Model shared across applications  
✅ **Real-Time Sync** - Changes in one app reflect in the other  
✅ **Maintainability** - Updates to shared code benefit both apps  
✅ **Independent Deployment** - Each app can build and run separately  

---

## Running Both Applications

```bash
# Start both servers (Admin on 4200, Customer on 4201)
npm run start:both

# Open both in browser
npm run start:both:open

# Build for production
npm run build:both
```

