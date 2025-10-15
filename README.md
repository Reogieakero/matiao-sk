# Barangay Matiao Community Portal

A modern, professional community web portal for Barangay Matiao built with React.js, Next.js, and Tailwind CSS. This application provides transparency, communication, and accessibility for residents and barangay officials.

## Features

### Public Features (Residents)
- **Home Page**: Welcome section with quick access to all services
- **Announcements**: View latest barangay news and updates
- **Officials Directory**: Check barangay officials and their current status
- **Disaster Response Teams**: Emergency contacts and team information
- **Meetings & Events**: View upcoming barangay assemblies and programs
- **Report Issues**: Submit reports, suggestions, or concerns

### Admin Features (Officials)
- **Secure Login**: Protected admin dashboard with authentication
- **Dashboard**: Overview of all system statistics
- **Announcements Management**: Create, edit, and delete announcements
- **Officials Status**: Update official availability status
- **Reports Management**: Review and manage resident submissions
- **Meetings Management**: Schedule and manage events

## Technology Stack

- **Framework**: Next.js 15 (App Router)
- **Styling**: Tailwind CSS v4
- **UI Components**: shadcn/ui
- **State Management**: React Context API
- **Data Persistence**: localStorage (client-side only)
- **Deployment**: Vercel

## Admin Credentials

- **Username**: `matiao`
- **Password**: `barangay2025matiao`

## Getting Started

1. Install dependencies:
\`\`\`bash
npm install
\`\`\`

2. Run the development server:
\`\`\`bash
npm run dev
\`\`\`

3. Open [http://localhost:3000](http://localhost:3000) in your browser

## Project Structure

\`\`\`
/app
  /admin          # Admin dashboard pages
  /announcements  # Public announcements page
  /officials      # Officials directory
  /response-teams # Emergency response teams
  /meetings       # Meetings and events
  /report         # Report submission form
/components       # Reusable UI components
/context          # React Context providers
/utils            # Utility functions and localStorage helpers
/lib              # Helper functions
\`\`\`

## Data Management

All data is stored in localStorage with the following keys:
- `barangay_announcements` - Announcements
- `barangay_reports` - Resident reports
- `barangay_officials` - Officials information
- `barangay_meetings` - Meetings and events
- `barangay_response_teams` - Emergency response teams
- `barangay_admin_session` - Admin authentication

## Deployment

This application is ready for deployment on Vercel:

1. Push your code to GitHub
2. Import the repository in Vercel
3. Deploy with default settings

## Design System

- **Primary Color**: Trustworthy Blue (#1e40af)
- **Secondary Color**: Community Green (#16a34a)
- **Accent Color**: Bright Blue (#0ea5e9)
- **Typography**: Inter font family
- **Responsive**: Mobile-first design approach

## License

© 2025 Barangay Matiao. All rights reserved.
\`\`\`

```json file="" isHidden
