# Todo App

A modern, full-featured todo application built with Next.js, TypeScript, and Tailwind CSS. This application includes user authentication, todo management, filtering, and admin features.

## Features

### Mandatory Features ✅
- **User Authentication**: Login and Register functionality
- **Todo Management**: Create, Read, Update, Delete todos
- **Todo Status**: Mark todos as complete/incomplete
- **Filtering**: Search and filter todos by status, title, and date
- **Responsive Design**: Works on desktop and mobile devices

### Optional Features ✅
- **Admin Panel**: View all todos with user information
- **Pagination**: Efficient data loading for large datasets
- **Advanced Filtering**: Multiple filter options for todos

## Tech Stack

- **Framework**: Next.js 15 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS with Shadcn UI components
- **State Management**: Zustand
- **Data Fetching**: React Query (TanStack Query)
- **Form Handling**: React Hook Form with Zod validation
- **HTTP Client**: Axios
- **Date Handling**: Date-fns
- **Notifications**: Sonner
- **Icons**: Lucide React

## Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd my-todo-app
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. (Optional) Start the mock API server in a separate terminal:
```bash
node mock-server.js
```

The application will be available at [http://localhost:3000](http://localhost:3000).

## Project Structure

```
my-todo-app/
├── app/                    # Next.js app directory
│   ├── admin/             # Admin pages
│   ├── login/             # Authentication pages
│   ├── register/           # Registration pages
│   ├── globals.css        # Global styles
│   ├── layout.tsx         # Root layout
│   ├── page.tsx           # Home page
│   └── providers.tsx      # React Query provider
├── components/            # Reusable components
│   ├── admin/            # Admin-specific components
│   ├── auth/             # Authentication components
│   ├── todo/             # Todo-related components
│   └── ui/               # Base UI components
├── lib/                  # Utilities and configurations
│   ├── api.ts           # API service layer
│   ├── hooks.ts         # React Query hooks
│   ├── schemas.ts       # Zod validation schemas
│   ├── store.ts         # Zustand stores
│   └── types.ts         # TypeScript type definitions
└── mock-server.js       # Mock API server for development
```

## Usage

### Authentication
- **Login**: Use the login form to access your account
- **Register**: Create a new account with email and password
- **Test Credentials**:
  - Admin: `admin@example.com` / `password`
  - User: `user@example.com` / `password`

### Todo Management
- **Create**: Add new todos with title and optional description
- **Update**: Edit todo details or mark as complete/incomplete
- **Delete**: Remove todos you no longer need
- **Filter**: Search and filter todos by various criteria

### Admin Features
- **View All Todos**: See todos from all users
- **User Information**: View user details for each todo
- **Advanced Filtering**: Filter by user, status, and date
- **Pagination**: Navigate through large datasets efficiently

## API Endpoints

The application uses a mock API server with the following endpoints:

### Authentication
- `POST /api/auth/login` - User login
- `POST /api/auth/register` - User registration
- `GET /api/auth/profile` - Get user profile

### Todos
- `GET /api/todos` - Get user's todos
- `POST /api/todos` - Create new todo
- `PUT /api/todos/:id` - Update todo
- `DELETE /api/todos/:id` - Delete todo
- `PATCH /api/todos/:id/toggle` - Toggle todo status

### Admin
- `GET /api/admin/todos` - Get all todos (admin only)
- `GET /api/admin/users` - Get all users (admin only)

## Development

### Running Tests
```bash
npm run lint
```

### Building for Production
```bash
npm run build
npm start
```

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is licensed under the MIT License.
