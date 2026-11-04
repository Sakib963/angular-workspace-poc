# Angular Workspace PoC

Can two Angular apps live in one workspace and share code cleanly, without a monorepo tool like Nx? This repo tests that with the Angular CLI alone.

## Setup

```
projects/
├── admin-portal/      user management dashboard   (port 4200)
├── customer-portal/   storefront and community    (port 4201)
└── shared/            models, services, components, validators
```

Both apps import from `@shared/*`. The shared library holds:

- a `User` model
- a signal-based `UserService` with CRUD
- a standalone `UserCardComponent`
- form validators for email, password, and phone

## What it tests

1. Two apps running independently in one workspace
2. Code shared through a library with a public API
3. A change in shared code reaching both apps
4. Boundary violations: what happens when one app imports from the other

## Findings

- Sharing code across apps works with a path alias and a library public API. No extra tooling needed.
- Each app builds and runs on its own (about 63 kB gzipped each).
- **The Angular CLI does not enforce boundaries.** An app can import another app's code and it compiles. Keeping the structure clean depends on discipline and code review.

That last point is why the follow-up, [monorepo-architecture-poc](https://github.com/Sakib963/monorepo-architecture-poc), moves to a monorepo setup.

## Run it

```bash
npm install
npm run start:both     # admin on 4200, customer on 4201
npm run build:both
```

Full breakdown of what is shared and how each app uses it: [SHARED_CODE_DOCUMENTATION.md](SHARED_CODE_DOCUMENTATION.md)

Built with Angular 21.
