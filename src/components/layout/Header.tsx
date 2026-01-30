"use client";

import { useAuth } from '@/src/contexts/AuthContext';
import { Button } from '@/src/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/src/components/ui/avatar';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/src/components/ui/dropdown-menu';
import { LogOut, User, History, Sparkles, Settings } from 'lucide-react';

interface HeaderProps {
  onNavigate: (view: 'humanizer' | 'history' | 'profile') => void;
  currentView: 'humanizer' | 'history' | 'profile';
}

export function Header({ onNavigate, currentView }: HeaderProps) {
  const { user, logout } = useAuth();

  const getInitials = (name: string) => {
    return name
      .split(' ')
      .map(n => n[0])
      .join('')
      .toUpperCase()
      .substring(0, 2);
  };

  const handleLogoClick = () => {
    // Redirect to home page (humanizer) when logo is clicked
    if (currentView !== 'humanizer') {
      onNavigate('humanizer');
    }
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-gray-900/95 backdrop-blur supports-[backdrop-filter]:bg-gray-900/60 border-gray-700">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        <div className="flex items-center gap-6">
          {/* Logo - Clickable to redirect to home */}
          <div 
            className="flex items-center gap-2 cursor-pointer hover:opacity-80 transition-opacity"
            onClick={handleLogoClick}
          >
            <Sparkles className="h-6 w-6 text-yellow-400" />
            <span className="font-bold text-xl hidden sm:inline text-white">AI Humanizer</span>
          </div>
          
          {/* Navigation */}
          <nav className="hidden md:flex gap-4">
            <Button
              variant={currentView === 'humanizer' ? 'default' : 'ghost'}
              onClick={() => onNavigate('humanizer')}
              className={`gap-2 ${
                currentView === 'humanizer' 
                  ? 'bg-blue-600 hover:bg-blue-700 text-white' 
                  : 'text-gray-300 hover:text-white hover:bg-gray-800'
              }`}
            >
              <Sparkles className="h-4 w-4" />
              Humanizer
            </Button>
            <Button
              variant={currentView === 'history' ? 'default' : 'ghost'}
              onClick={() => onNavigate('history')}
              className={`gap-2 ${
                currentView === 'history' 
                  ? 'bg-blue-600 hover:bg-blue-700 text-white' 
                  : 'text-gray-300 hover:text-white hover:bg-gray-800'
              }`}
            >
              <History className="h-4 w-4" />
              History
            </Button>
          </nav>
        </div>

        <div className="flex items-center gap-4">
          {/* User Dropdown */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" className="relative h-10 w-10 rounded-full p-0 hover:bg-blue-100 dark:hover:bg-blue-900/20 transition-colors">
                <Avatar className="h-10 w-10 border-2 border-blue-500 shadow-lg">
                  {/* Show profile image if available */}
                  {user?.profileImage ? (
                    <AvatarImage 
                      src={user.profileImage} 
                      alt={user.name} 
                      className="object-cover"
                    />
                  ) : null}
                  {/* Fallback with blue circle and white initials */}
                  <AvatarFallback className="bg-gradient-to-br from-blue-500 to-blue-600 text-white font-semibold text-sm shadow-inner">
                    {getInitials(user?.name || 'U')}
                  </AvatarFallback>
                </Avatar>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent className="w-64 bg-gray-800 border-gray-700" align="end">
              {/* User Info */}
              <DropdownMenuLabel className="font-normal p-4">
                <div className="flex flex-col space-y-2">
                  <p className="text-sm font-medium leading-none text-white">{user?.name}</p>
                  <p className="text-xs leading-none text-gray-400">
                    {user?.email}
                  </p>
                </div>
              </DropdownMenuLabel>
              <DropdownMenuSeparator className="bg-gray-700" />
              
              {/* Profile Settings */}
              <DropdownMenuItem 
                className="text-gray-300 hover:text-white hover:bg-gray-700 focus:bg-gray-700 focus:text-white p-3 cursor-pointer flex items-center gap-3"
                onClick={() => onNavigate('profile')}
              >
                <User className="h-4 w-4" />
                <span className="text-sm">Profile Settings</span>
              </DropdownMenuItem>

              {/* Mobile Navigation Items */}
              <DropdownMenuItem 
                className="md:hidden text-gray-300 hover:text-white hover:bg-gray-700 focus:bg-gray-700 focus:text-white p-3 cursor-pointer flex items-center gap-3"
                onClick={() => onNavigate('humanizer')}
              >
                <Sparkles className="h-4 w-4" />
                <span>Humanizer</span>
              </DropdownMenuItem>
              <DropdownMenuItem 
                className="md:hidden text-gray-300 hover:text-white hover:bg-gray-700 focus:bg-gray-700 focus:text-white p-3 cursor-pointer flex items-center gap-3"
                onClick={() => onNavigate('history')}
              >
                <History className="h-4 w-4" />
                <span>History</span>
              </DropdownMenuItem>
              
              <DropdownMenuSeparator className="bg-gray-700" />
              
              {/* Logout */}
              <DropdownMenuItem 
                onClick={logout} 
                className="text-gray-300 hover:text-white hover:bg-gray-700 focus:bg-gray-700 focus:text-white p-3 cursor-pointer flex items-center gap-3"
              >
                <LogOut className="h-4 w-4" />
                <span>Log out</span>
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
    </header>
  );
}