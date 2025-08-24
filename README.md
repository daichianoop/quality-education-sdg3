# Quality Education Platform

A comprehensive online learning platform focused on quality education and sustainable development.

## Features

- 🎓 **Course Catalog**: Browse 20+ free courses on quality education topics
- 👨‍💼 **Admin Dashboard**: Full CRUD operations for course management
- 🤖 **AI Chatbot**: Grok-powered assistant for course recommendations
- 📧 **Contact System**: User inquiries with admin management
- 🔐 **Admin Authentication**: Secure admin access (admin/Admin123)
- 📱 **Responsive Design**: Mobile-first approach with Tailwind CSS

## Tech Stack

- **Frontend**: Next.js 14, React, Tailwind CSS
- **Backend**: Next.js API Routes, Supabase
- **Database**: PostgreSQL (via Supabase)
- **AI**: Grok (xAI) for chatbot and course descriptions
- **Authentication**: Custom admin auth system
- **Deployment**: Vercel

## Environment Variables

All environment variables are automatically configured through Vercel integrations:

- **Supabase Integration**: Provides database and auth configuration
- **Grok Integration**: Provides AI capabilities

For local development, copy `.env.example` to `.env.local` and fill in your values from:
- Supabase: Project Settings → API
- Grok: xAI Console → API Keys

## Database Setup

Run the following SQL scripts in order:

1. `scripts/001_create_courses_table.sql` - Creates courses table
2. `scripts/002_create_contact_submissions_table.sql` - Creates contact submissions table  
3. `scripts/003_create_course_modules_table.sql` - Creates course modules table
4. `scripts/005_update_courses_quality_education.sql` - Seeds quality education courses
5. `scripts/006_fix_contact_submissions_rls.sql` - Fixes contact form permissions

## Admin Access

- **URL**: `/admin`
- **Username**: `admin`
- **Password**: `Admin123`

## Course Categories

- Educational Leadership & Management
- Curriculum Development & Assessment
- Inclusive Education & Special Needs
- Technology in Education
- Teacher Professional Development
- Educational Research & Data Analysis

## Getting Started

1. Clone the repository
2. Install dependencies: `npm install`
3. Run database scripts in Supabase
4. Start development server: `npm run dev`
5. Visit `http://localhost:3000`

## Project Structure

\`\`\`
├── app/                    # Next.js app directory
│   ├── admin/             # Admin dashboard pages
│   ├── courses/           # Course catalog and details
│   ├── contact/           # Contact form
│   └── api/               # API routes
├── components/            # Reusable components
├── lib/                   # Utilities and configurations
└── scripts/               # Database scripts
