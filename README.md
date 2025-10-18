# Monarch NPX Next.js Boilerplate

A comprehensive Next.js boilerplate template that scaffolds a modern, production-ready application with TypeScript, Tailwind CSS, and best practices.

## 🚀 Quick Start

Create a new Next.js project with this boilerplate:

```bash
npx monarch-npx-next my-awesome-app
cd my-awesome-app
npm run dev
```

## ✨ Features

### 🏗️ **Modern Architecture**
- **Next.js 14** with App Router
- **TypeScript** for type safety
- **Tailwind CSS** for styling
- **ESLint & Prettier** for code quality

### 🧪 **Testing & Quality**
- **Vitest** for unit testing
- **React Testing Library** for component testing
- **TypeScript** strict mode
- **Pre-commit hooks** (ready to configure)

### 🎨 **UI & Styling**
- **Radix UI** components for accessibility
- **Tailwind CSS** with custom design system
- **Responsive design** patterns
- **Dark mode** support ready

### 🔧 **Developer Experience**
- **Hot reloading** in development
- **TypeScript** path mapping
- **ESLint** configuration
- **Prettier** code formatting
- **VS Code** settings included

### 🚀 **Production Ready**
- **Docker** configuration
- **GitHub Actions** CI/CD
- **Environment** variable management
- **Security** headers and middleware
- **Performance** optimizations

### 📦 **State Management**
- **Zustand** for global state
- **React Hook Form** for forms
- **SWR** for data fetching
- **Custom hooks** for business logic

### 🗄️ **Database & API**
- **API Routes** structure
- **Database** migration setup
- **Validation** with Zod schemas
- **Error handling** patterns

## 📁 Project Structure

The generated project includes a well-organized structure:

```
├── .env.example                 # Environment variables template
├── .eslintrc.json              # ESLint configuration
├── .gitignore                  # Git ignore rules
├── .prettierrc                 # Prettier configuration
├── Dockerfile                  # Docker configuration
├── docker-compose.yml          # Docker Compose setup
├── next.config.mjs             # Next.js configuration
├── package.json                # Dependencies and scripts
├── tailwind.config.js          # Tailwind CSS configuration
├── tsconfig.json               # TypeScript configuration
├── vitest.config.ts            # Testing configuration
├── .github/
│   └── workflows/
│       └── ci.yml              # CI/CD pipeline
├── public/                     # Static assets
├── src/
│   ├── app/                    # Next.js App Router pages
│   │   ├── api/                # API routes
│   │   ├── auth/               # Authentication pages
│   │   ├── dashboard/          # Dashboard pages
│   │   └── [feature]/          # Dynamic feature pages
│   ├── components/             # Reusable components
│   │   ├── ui/                 # Base UI components
│   │   ├── layout/             # Layout components
│   │   └── feedback/           # Feedback components
│   ├── common/                 # Shared utilities
│   │   ├── hooks/              # Custom React hooks
│   │   ├── utils/              # Utility functions
│   │   ├── types/              # TypeScript types
│   │   ├── constants/          # Application constants
│   │   ├── validation/         # Validation schemas
│   │   ├── errors/             # Error handling
│   │   └── permissions/        # Permission helpers
│   ├── config/                 # Configuration files
│   ├── lib/                    # Core application setup
│   │   ├── i18n/               # Internationalization
│   │   └── providers/          # Context providers
│   ├── store/                  # State management
│   ├── models/                 # Domain models
│   ├── services/               # API services
│   ├── middleware.ts           # Next.js middleware
│   └── tests/                  # Test files
├── migrations/                 # Database migrations
├── db/                        # Database schema and seeds
├── infra/                     # Infrastructure as Code
└── docs/                      # Documentation
    ├── ARCHITECTURE.md         # Architecture overview
    └── openapi.yaml           # API documentation
```

## 🛠️ What's Included

### **Pages & Routes**
- Home page with hero section
- About, Contact, Terms, Privacy pages
- Authentication pages (Login/Signup)
- Dashboard with sample data
- Dynamic feature pages
- API routes with examples

### **Components**
- Reusable UI components (Button, Input, etc.)
- Layout components (Header, Footer)
- Feedback components (Loading, Error states)
- Form components with validation

### **State Management**
- User store with authentication
- Settings store for app preferences
- Custom hooks for data fetching
- Form state management

### **API & Services**
- Example API routes
- Service layer for API communication
- Error handling and validation
- Type-safe API responses

### **Testing Setup**
- Unit test examples
- Component testing setup
- Mock configurations
- Test utilities

### **Development Tools**
- ESLint configuration
- Prettier configuration
- TypeScript strict mode
- VS Code settings
- Git hooks (ready to configure)

### **Production Features**
- Docker configuration
- CI/CD pipeline
- Security middleware
- Performance optimizations
- Environment management

## 🚀 Getting Started

### 1. Create a New Project

```bash
npx monarch-npx-next my-app-name
```

### 2. Navigate to Your Project

```bash
cd my-app-name
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Set Up Environment Variables

```bash
cp .env.example .env.local
# Edit .env.local with your configuration
```

### 5. Start Development Server

```bash
npm run dev
```

### 6. Open Your Browser

Navigate to [http://localhost:3000](http://localhost:3000)

## 📝 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint
- `npm run type-check` - Run TypeScript type checking
- `npm run test` - Run tests
- `npm run test:ui` - Run tests with UI
- `npm run test:coverage` - Run tests with coverage
- `npm run format` - Format code with Prettier
- `npm run format:check` - Check code formatting

## 🐳 Docker Support

### Development

```bash
docker-compose up --build
```

### Production

```bash
docker build -t my-app .
docker run -p 3000:3000 my-app
```

## 🧪 Testing

```bash
# Run all tests
npm run test

# Run tests with UI
npm run test:ui

# Run tests with coverage
npm run test:coverage
```

## 🚀 Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Connect your repository to Vercel
3. Configure environment variables
4. Deploy automatically

### Other Platforms

The application can be deployed to any platform that supports Node.js:
- Netlify
- AWS
- Google Cloud Platform
- DigitalOcean
- Heroku

## 📚 Documentation

- [Architecture Overview](./template/docs/ARCHITECTURE.md)
- [API Documentation](./template/docs/openapi.yaml)
- [Next.js Documentation](https://nextjs.org/docs)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- [Next.js](https://nextjs.org/) - The React framework
- [Tailwind CSS](https://tailwindcss.com/) - CSS framework
- [TypeScript](https://www.typescriptlang.org/) - Type safety
- [Radix UI](https://www.radix-ui.com/) - UI components
- [Zustand](https://zustand-demo.pmnd.rs/) - State management

## 🔗 Links

- [GitHub Repository](https://github.com/your-username/monarch-npx-next)
- [NPM Package](https://www.npmjs.com/package/monarch-npx-next)
- [Documentation](https://your-docs-site.com)

---

**Happy coding! 🎉**
