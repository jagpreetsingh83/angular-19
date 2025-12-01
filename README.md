# Banking Application

A comprehensive banking application built with Angular 19, Ionic 8, and Capacitor 7.

## Features

- **Authentication**: Secure login, registration, and biometric authentication
- **Dashboard**: Account overview, recent transactions, and quick actions
- **Accounts**: Multiple account types with detailed views
- **Transactions**: Complete transaction history with filtering and search
- **Transfers**: Internal and external money transfers
- **Bill Payments**: Pay bills and manage payees
- **Cards Management**: View, block, unblock, and manage card limits
- **Settings**: Profile management, security settings, and preferences

## Getting Started

### Prerequisites

- Node.js 18+ and npm
- Angular CLI 19
- Ionic CLI

### Installation

```bash
npm install
```

### Development

```bash
npm start
```

### Build

```bash
npm run build
```

### Capacitor

```bash
# Sync Capacitor
npm run cap:sync

# Open native project
npm run cap:open
```

## Project Structure

```
src/
├── app/
│   ├── core/           # Core services, guards, interceptors
│   ├── shared/         # Shared components, pipes, directives
│   ├── features/       # Feature modules
│   │   ├── auth/       # Authentication
│   │   ├── dashboard/  # Dashboard
│   │   ├── accounts/   # Accounts management
│   │   ├── transactions/ # Transactions
│   │   ├── transfers/  # Money transfers
│   │   ├── payments/   # Bill payments
│   │   ├── cards/      # Cards management
│   │   └── settings/   # Settings
│   └── app.component.ts
├── assets/             # Static assets
├── theme/              # Theme variables
└── global.scss         # Global styles
```

## Technologies

- Angular 19
- Ionic 8
- Capacitor 7
- TypeScript
- SCSS

