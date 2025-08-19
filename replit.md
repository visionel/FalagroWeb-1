# Overview

This is a modern web application for "Falagro – Fahrradladen Gronau GmbH", a bicycle shop website built with React, TypeScript, and Tailwind CSS. The application features a responsive design with a blue, gray, and white color scheme, showcasing the company's services, products, and contact information. The site includes sections for concepts, variety, brands, competence, children's bikes, and comprehensive service offerings.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
- **Framework**: React 18 with TypeScript using Vite as the build tool
- **Styling**: Tailwind CSS with custom design system variables and shadcn/ui component library
- **Routing**: Wouter for lightweight client-side routing
- **State Management**: TanStack Query (React Query) for server state management
- **Component Structure**: Modular component architecture with reusable UI components in `/components/ui/`
- **Layout**: Single-page application with smooth scrolling navigation between sections

## Backend Architecture
- **Server**: Express.js with TypeScript
- **Development Setup**: Vite integration for development with HMR (Hot Module Replacement)
- **API Structure**: RESTful API with `/api` prefix routing
- **Error Handling**: Centralized error handling middleware
- **Request Logging**: Custom middleware for API request logging and performance monitoring

## Data Storage Solutions
- **Database**: PostgreSQL with Drizzle ORM for type-safe database operations
- **Schema Management**: Drizzle Kit for database migrations and schema management
- **Development Storage**: In-memory storage implementation for local development
- **Connection**: Neon Database serverless PostgreSQL for production

## Authentication and Authorization
- **User Schema**: Basic user model with username/password fields
- **Session Management**: connect-pg-simple for PostgreSQL session storage
- **Validation**: Zod schemas for runtime type validation and form validation

## External Dependencies
- **Database Provider**: Neon Database (@neondatabase/serverless)
- **UI Components**: Radix UI primitives for accessible component foundations
- **Icons**: Lucide React icons and React Icons (SiFacebook, SiInstagram, SiGoogle)
- **Form Handling**: React Hook Form with Hookform Resolvers for validation
- **Date Utilities**: date-fns for date manipulation
- **Styling**: class-variance-authority for component variant management
- **Build Tools**: esbuild for production builds, tsx for TypeScript execution
- **Fonts**: Google Fonts (Poppins and Inter) for typography
- **Development Tools**: Replit-specific plugins for development environment integration

The application follows a monorepo structure with shared schemas between client and server, enabling type safety across the full stack. The architecture supports both development and production environments with appropriate build configurations and static file serving.