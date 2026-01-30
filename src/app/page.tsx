"use client";

import { useState } from 'react';
import { AuthProvider, useAuth } from '@/src/contexts/AuthContext';
import { SignInForm } from '@/src/components/auth/SignInForm';
import { SignUpForm } from '@/src/components/auth/SignUpForm';
import { HumanizerInterface } from '@/src/components/humanizer/HumanizerInterface';
import { HistoryPanel } from '@/src/components/humanizer/HistoryPanel';
import { ProfileSettings } from '@/src/components/ProfileSettings';
import { Header } from '@/src/components/layout/Header';
import { Sparkles } from 'lucide-react';

function AuthPage() {
  const [isSignIn, setIsSignIn] = useState(true);

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-gradient-to-br from-primary/5 via-background to-secondary/5">
      <div className="w-full max-w-md space-y-8">
        <div className="text-center space-y-2">
          <div className="flex items-center justify-center gap-2 mb-4">
            <Sparkles className="h-12 w-12 text-primary" />
          </div>
          <h1 className="text-3xl font-bold">Humanevo AI</h1>
          <p className="text-muted-foreground">
            Transforming raw AI text into smooth, authentic human language
          </p>
        </div>
        
        {isSignIn ? (
          <SignInForm onSwitchToSignUp={() => setIsSignIn(false)} />
        ) : (
          <SignUpForm onSwitchToSignIn={() => setIsSignIn(true)} />
        )}
      </div>
    </div>
  );
}

function MainApp() {
  const { isAuthenticated, isLoading } = useAuth();
  const [currentView, setCurrentView] = useState<'humanizer' | 'history' | 'profile'>('humanizer');

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center space-y-4">
          <Sparkles className="h-12 w-12 text-primary animate-pulse mx-auto" />
          <p className="text-muted-foreground">Loading...</p>
        </div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return <AuthPage />;
  }

  const renderCurrentView = () => {
    switch (currentView) {
      case 'humanizer':
        return <HumanizerInterface />;
      case 'history':
        return <HistoryPanel />;
      case 'profile':
        return <ProfileSettings />;
      default:
        return <HumanizerInterface />;
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Header onNavigate={setCurrentView} currentView={currentView} />
      <main>
        {renderCurrentView()}
      </main>
    </div>
  );
}

export default function Home() {
  return (
    <AuthProvider>
      <MainApp />
    </AuthProvider>
  );
}