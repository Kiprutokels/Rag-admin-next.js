# RAG Admin - Next.js Multi-tenant Dashboard

A modern, production-ready admin dashboard for managing multi-tenant RAG (Retrieval-Augmented Generation) systems.

## Features

- 🔥 **Firebase Authentication** with multi-tenant support
- 🗄️ **Supabase PostgreSQL** with Prisma ORM
- 🎨 **Modern UI** with Tailwind CSS and Radix UI components
- 📱 **Fully responsive** design
- 🔒 **Role-based access control**
- 🚀 **Production-ready** architecture
- 📊 **Analytics and monitoring**
- 🎯 **Type-safe** throughout with TypeScript

## Tech Stack

- **Frontend**: Next.js 14, React 18, TypeScript
- **Styling**: Tailwind CSS, Radix UI
- **Database**: Supabase (PostgreSQL) with Prisma
- **Authentication**: Firebase Auth
- **State Management**: Zustand
- **Forms**: React Hook Form with Zod validation
- **Charts**: Recharts

## Getting Started

### Prerequisites

- Node.js 18+ 
- PostgreSQL database (Supabase recommended)
- Firebase project

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd rag-admin-nextjs
Install dependencies

Copynpm install
Set up environment variables

Copycp .env.example .env.local
Fill in your environment variables:

Database connection string
Firebase configuration
Backend API URL
Set up the database

Copynpx prisma generate
npx prisma db push
Run the development server

Copynpm run dev
Open your browser Navigate to http://localhost:3000

Project Structure
src/
├── app/                    # Next.js 13+ app directory
│   ├── (auth)/            # Authentication pages
│   ├── (dashboard)/       # Dashboard pages
│   └── api/               # API routes
├── components/            # React components
│   ├── ui/                # Base UI components
│   ├── auth/              # Authentication components
│   ├── dashboard/         # Dashboard-specific components
│   └── layout/            # Layout components
├── lib/                   # Utility libraries
│   ├── auth/              # Authentication logic
│   ├── api/               # API client
│   ├── database/          # Database connection
│   └── utils/             # Helper functions
└── types/                 # TypeScript type definitions
Multi-tenant Architecture
The application supports multi-tenancy through:

Organization-based isolation: Each organization has its own data space
Dynamic URL generation: Collections get unique URLs (e.g., /web/org-a/collections)
Role-based permissions: Super Admin, Admin, and Viewer roles
Firebase Authentication: Secure user management
Available Scripts
npm run dev - Start development server
npm run build - Build for production
npm run start - Start production server
npm run lint - Run ESLint
npm run type-check - Run TypeScript checks
npm run db:generate - Generate Prisma client
npm run db:push - Push schema to database
npm run db:migrate - Run database migrations
Deployment
The application is designed to be deployed on Vercel, but can be deployed anywhere that supports Next.js.

Vercel Deployment
Connect your repository to Vercel
Add environment variables
Deploy!
Contributing
Fork the repository
Create your feature branch (git checkout -b feature/amazing-feature)
Commit your changes (git commit -m 'Add some amazing feature')
Push to the branch (git push origin feature/amazing-feature)
Open a Pull Request
License
This project is licensed under the MIT License.


## Final Setup Commands

After creating all the files, run these commands:

```bash
# Install all dependencies
npm install

# Generate Prisma client
npx prisma generate

# Set up your .env.local file with your credentials

# Run the development server
npm run dev