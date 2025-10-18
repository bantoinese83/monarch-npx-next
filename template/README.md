# My Next.js App

A modern, full-stack Next.js application built with TypeScript, Tailwind CSS, and best practices for development.

## 🚀 Features

- **Next.js 14** with App Router
- **TypeScript** for type safety
- **Tailwind CSS** for styling
- **ESLint & Prettier** for code quality
- **Vitest** for testing
- **Docker** support
- **CI/CD** with GitHub Actions
- **Modern UI Components** with Radix UI
- **State Management** with Zustand
- **Form Handling** with React Hook Form + Zod
- **API Routes** for backend functionality

## 📁 Project Structure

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

## 🛠️ Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn
- Git

### Installation

1. **Clone the repository:**
   ```bash
   git clone <repository-url>
   cd my-nextjs-app
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Set up environment variables:**
   ```bash
   cp .env.example .env.local
   # Edit .env.local with your configuration
   ```

4. **Run the development server:**
   ```bash
   npm run dev
   ```

5. **Open your browser:**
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

## 🧪 Testing

This project uses Vitest for testing. Tests are located in the `src/tests/` directory.

```bash
# Run all tests
npm run test

# Run tests with UI
npm run test:ui

# Run tests with coverage
npm run test:coverage
```

## 🐳 Docker

### Development

```bash
# Build and run with Docker Compose
docker-compose up --build

# Run in background
docker-compose up -d
```

### Production

```bash
# Build production image
docker build -t my-nextjs-app .

# Run production container
docker run -p 3000:3000 my-nextjs-app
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

- [Architecture Overview](./docs/ARCHITECTURE.md)
- [API Documentation](./docs/openapi.yaml)
- [Contributing Guidelines](./CONTRIBUTING.md)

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
