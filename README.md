# RepoStar Frontend

A modern React frontend for the RepoStar GitHub repository explorer application.

## 🛠️ Tech Stack

- **Framework**: React 18
- **Build Tool**: Vite
- **Styling**: Tailwind CSS
- **UI Components**: shadcn/ui
- **Authentication**: Clerk
- **HTTP Client**: Axios
- **Routing**: React Router DOM
- **Icons**: Lucide React
- **Animations**: Lottie React
- **State Management**: React Hooks

## 🚀 Features

- **Modern UI**: Clean, responsive design with Tailwind CSS
- **Authentication**: Secure user authentication with Clerk
- **GitHub Integration**: Search and explore GitHub repositories
- **Repository Management**: Star/unstar repositories
- **Responsive Design**: Mobile-first approach
- **Real-time Search**: Instant search with pagination
- **User Dashboard**: Personal starred repositories view
- **Professional Branding**: Custom logo and favicon

## 📋 Prerequisites

- Node.js (v16 or higher)
- npm or yarn package manager
- Clerk account for authentication

## ⚙️ Environment Variables

Create a `.env` file in the frontend directory:

```env
VITE_API_URL=http://localhost:5000/api
VITE_CLERK_PUBLISHABLE_KEY=pk_test_your_clerk_publishable_key
```

For production, create `.env.production`:

```env
VITE_API_URL=https://your-backend-domain.vercel.app/api
VITE_CLERK_PUBLISHABLE_KEY=pk_test_your_clerk_publishable_key
```

## 🔧 Installation & Setup

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Set up environment variables**:
   - Copy `.env.example` to `.env`
   - Fill in your API URL and Clerk publishable key

3. **Start development server**:
   ```bash
   npm run dev
   ```

4. **Build for production**:
   ```bash
   npm run build
   ```

5. **Preview production build**:
   ```bash
   npm run preview
   ```

## 📁 Project Structure

```
src/
├── components/           # React components
│   ├── Dashboard.jsx    # Starred repositories page
│   ├── SearchPage.jsx   # Repository search page
│   ├── LandingPage.jsx  # Landing page for non-authenticated users
│   ├── header.jsx       # Navigation header
│   ├── hero-section.jsx # Hero section with animations
│   ├── logo.jsx         # Custom RepoStar logo
│   └── RepositoryCard.jsx # Repository display component
├── utils/               # Utility functions
│   ├── api.js          # API configuration
│   └── axios.js        # Axios instance
├── assets/             # Static assets
│   └── Searching (1).json # Lottie animation
├── App.jsx             # Main app component
├── main.jsx           # App entry point
└── index.css          # Global styles
```

## 🎨 UI Components

### Core Components
- **LandingPage**: Welcome page with feature highlights
- **SearchPage**: GitHub repository search interface
- **Dashboard**: User's starred repositories
- **RepositoryCard**: Individual repository display
- **Header**: Navigation with authentication

### Design System
- **Colors**: Professional blue and gray palette
- **Typography**: Clean, readable fonts
- **Spacing**: Consistent spacing scale
- **Responsive**: Mobile-first breakpoints

## 🔐 Authentication Flow

1. **Landing Page**: Non-authenticated users see welcome page
2. **Sign In**: Click "Sign In" to open Clerk modal
3. **Authentication**: Clerk handles sign-up/sign-in
4. **Protected Routes**: Access to search and dashboard
5. **User Management**: Profile and settings via Clerk

## 🚀 Deployment

### Vercel Deployment

1. **Install Vercel CLI**:
   ```bash
   npm i -g vercel
   ```

2. **Build the project**:
   ```bash
   npm run build
   ```

3. **Deploy**:
   ```bash
   vercel
   ```

4. **Set environment variables** in Vercel dashboard:
   - `VITE_API_URL`
   - `VITE_CLERK_PUBLISHABLE_KEY`

### Build Configuration
- **Vite Config**: Optimized for production builds
- **Vercel Config**: SPA routing with rewrites
- **Environment**: Automatic environment detection

## 📱 Responsive Design

- **Mobile**: Optimized for mobile devices
- **Tablet**: Adapted layouts for tablets
- **Desktop**: Full-featured desktop experience
- **Breakpoints**: Tailwind CSS responsive utilities

## 🎯 Key Features

### Search Experience
- Google-style search interface
- Real-time search results
- Pagination support
- Loading states and error handling

### Repository Management
- Star/unstar repositories
- Personal dashboard
- Repository details display
- User-specific data

### User Experience
- Smooth animations with Lottie
- Intuitive navigation
- Professional branding
- Accessibility considerations

## 📝 Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## 🔧 Development Tools

- **Vite**: Fast build tool and dev server
- **ESLint**: Code linting and formatting
- **Tailwind CSS**: Utility-first CSS framework
- **PostCSS**: CSS processing

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License.