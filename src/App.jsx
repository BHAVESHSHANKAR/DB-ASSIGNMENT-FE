import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { SignedIn, SignedOut } from '@clerk/clerk-react';
import SearchPage from './components/SearchPage';
import Dashboard from './components/Dashboard';
import HeroSection from './components/hero-section';

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-background">
        <Routes>
          {/* Public route - Landing page */}
          <Route
            path="/"
            element={
              <>
                <SignedOut>
                  <HeroSection />
                </SignedOut>
                <SignedIn>
                  <Navigate to="/search" replace />
                </SignedIn>
              </>
            }
          />

          {/* Protected routes */}
          <Route
            path="/search"
            element={
              <SignedIn>
                <SearchPage />
              </SignedIn>
            }
          />
          <Route
            path="/dashboard"
            element={
              <SignedIn>
                <Dashboard />
              </SignedIn>
            }
          />

          {/* Catch all route */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
