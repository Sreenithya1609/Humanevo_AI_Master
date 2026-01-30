"use client";

import { useState, useRef } from 'react';
import { useAuth } from '@/src/contexts/AuthContext';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/src/components/ui/card';
import { Button } from '@/src/components/ui/button';
import { Input } from '@/src/components/ui/input';
import { Label } from '@/src/components/ui/label';
import { Avatar, AvatarFallback, AvatarImage } from '@/src/components/ui/avatar';
import { Badge } from '@/src/components/ui/badge';
import { Progress } from '@/src/components/ui/progress';
import { 
  Camera, 
  Trash2, 
  AlertTriangle, 
  Loader2,
  Eye,
  EyeOff,
  Upload,
  X
} from 'lucide-react';
import { toast } from 'sonner';

export function ProfileSettings() {
  const { user, logout, updateProfile, deleteAccount } = useAuth();
  const [name, setName] = useState(user?.name || '');
  const [email, setEmail] = useState(user?.email || '');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [profileImage, setProfileImage] = useState(user?.profileImage || '');
  const [isUploading, setIsUploading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Calculate word usage from localStorage history
  const calculateWordUsage = () => {
    if (!user?.id) return { dailyUsed: 0, monthlyUsed: 0 };
    
    const historyKey = `history_${user.id}`;
    const storedHistory = localStorage.getItem(historyKey);
    
    if (!storedHistory) return { dailyUsed: 0, monthlyUsed: 0 };

    try {
      const history = JSON.parse(storedHistory);
      const now = new Date();
      const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
      const thisMonth = new Date(now.getFullYear(), now.getMonth(), 1);

      let dailyWords = 0;
      let monthlyWords = 0;

      history.forEach((item: any) => {
        const itemDate = new Date(item.timestamp);
        const wordCount = item.original?.split(/\s+/).filter((word: string) => word.length > 0).length || 0;
        
        if (itemDate >= today) {
          dailyWords += wordCount;
        }
        if (itemDate >= thisMonth) {
          monthlyWords += wordCount;
        }
      });

      return {
        dailyUsed: dailyWords,
        monthlyUsed: monthlyWords
      };
    } catch (error) {
      console.error('Error calculating word usage:', error);
      return { dailyUsed: 0, monthlyUsed: 0 };
    }
  };

  const wordUsage = calculateWordUsage();
  
  // Usage limits
  const usageData = {
    subscriptionType: 'Standard',
    dailyLimit: 7000,
    monthlyLimit: 200000,
    dailyUsed: wordUsage.dailyUsed,
    monthlyUsed: wordUsage.monthlyUsed
  };

  const dailyPercentage = Math.min(100, (usageData.dailyUsed / usageData.dailyLimit) * 100);
  const monthlyPercentage = Math.min(100, (usageData.monthlyUsed / usageData.monthlyLimit) * 100);

  const handleImageUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    // Validate file type
    if (!file.type.startsWith('image/')) {
      toast.error('Please select an image file');
      return;
    }

    // Validate file size (max 5MB)
    if (file.size > 5 * 1024 * 1024) {
      toast.error('Image size should be less than 5MB');
      return;
    }

    setIsUploading(true);
    
    try {
      // In a real app, you would upload to your server/cloud storage
      // For demo purposes, we'll create a local URL
      const imageUrl = URL.createObjectURL(file);
      
      // Simulate upload delay
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      setProfileImage(imageUrl);
      
      // Save to user profile
      await updateProfile({ profileImage: imageUrl });
      
      toast.success('Profile picture updated successfully');
    } catch (error) {
      toast.error('Failed to upload profile picture');
      console.error('Image upload error:', error);
    } finally {
      setIsUploading(false);
      // Reset file input
      if (fileInputRef.current) {
        fileInputRef.current.value = '';
      }
    }
  };

  const handleRemoveImage = async () => {
    try {
      setProfileImage('');
      await updateProfile({ profileImage: '' });
      toast.success('Profile picture removed');
    } catch (error) {
      toast.error('Failed to remove profile picture');
    }
  };

  const handleSaveProfile = async () => {
    if (password && password !== confirmPassword) {
      toast.error('Passwords do not match');
      return;
    }

    if (password && password.length < 6) {
      toast.error('Password should be at least 6 characters long');
      return;
    }

    setIsSaving(true);
    try {
      const updateData: any = { name, email };
      if (password) {
        updateData.password = password;
      }
      if (profileImage !== user?.profileImage) {
        updateData.profileImage = profileImage;
      }

      await updateProfile(updateData);
      toast.success('Profile updated successfully');
      
      // Clear password fields after successful update
      setPassword('');
      setConfirmPassword('');
    } catch (error) {
      toast.error('Failed to update profile');
      console.error('Profile update error:', error);
    } finally {
      setIsSaving(false);
    }
  };

  const handleDeleteAccount = async () => {
    if (!showDeleteConfirm) {
      setShowDeleteConfirm(true);
      return;
    }

    setIsDeleting(true);
    try {
      await deleteAccount();
      toast.success('Account deleted successfully');
    } catch (error) {
      toast.error('Failed to delete account');
      console.error('Account deletion error:', error);
      setIsDeleting(false);
      setShowDeleteConfirm(false);
    }
  };

  const cancelDelete = () => {
    setShowDeleteConfirm(false);
  };

  const hasChanges = name !== user?.name || email !== user?.email || password || profileImage !== user?.profileImage;

  const getRemainingWords = (used: number, limit: number) => {
    const remaining = limit - used;
    return remaining > 0 ? remaining : 0;
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 to-gray-800">
      <div className="w-full max-w-4xl mx-auto p-4 md:p-6 space-y-6">
        {/* Header */}
        <div className="text-center space-y-2 mb-8">
          <h1 className="text-3xl md:text-4xl font-bold text-white">
            Profile Settings
          </h1>
          <p className="text-gray-400 text-sm md:text-base">
            Manage your account settings and preferences
          </p>
        </div>

        {/* Limitations Card */}
        <Card className="bg-gray-900 border-gray-700">
          <CardHeader>
            <CardTitle className="text-white">Usage Statistics</CardTitle>
            <CardDescription className="text-gray-400">
              Your current word usage and limits
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <Label className="text-gray-300">Subscription Type</Label>
                  <Badge variant="secondary" className="bg-blue-500/20 text-blue-300">
                    {usageData.subscriptionType}
                  </Badge>
                </div>
                
                <div className="space-y-3">
                  <div className="flex justify-between text-sm">
                    <Label className="text-gray-300">Daily Word Usage</Label>
                    <span className="text-gray-400">
                      {getRemainingWords(usageData.dailyUsed, usageData.dailyLimit).toLocaleString()} words left
                    </span>
                  </div>
                  <div className="space-y-1">
                    <Progress 
                      value={dailyPercentage} 
                      className={`h-2 bg-gray-700 ${
                        dailyPercentage > 80 ? 'bg-red-500/20' : 
                        dailyPercentage > 60 ? 'bg-yellow-500/20' : 'bg-green-500/20'
                      }`}
                    />
                    <div className="flex justify-between text-xs text-gray-400">
                      <span>{usageData.dailyUsed.toLocaleString()} used</span>
                      <span>{usageData.dailyLimit.toLocaleString()} limit</span>
                    </div>
                  </div>
                </div>

                <div className="space-y-3">
                  <div className="flex justify-between text-sm">
                    <Label className="text-gray-300">Monthly Word Usage</Label>
                    <span className="text-gray-400">
                      {getRemainingWords(usageData.monthlyUsed, usageData.monthlyLimit).toLocaleString()} words left
                    </span>
                  </div>
                  <div className="space-y-1">
                    <Progress 
                      value={monthlyPercentage} 
                      className={`h-2 bg-gray-700 ${
                        monthlyPercentage > 80 ? 'bg-red-500/20' : 
                        monthlyPercentage > 60 ? 'bg-yellow-500/20' : 'bg-green-500/20'
                      }`}
                    />
                    <div className="flex justify-between text-xs text-gray-400">
                      <span>{usageData.monthlyUsed.toLocaleString()} used</span>
                      <span>{usageData.monthlyLimit.toLocaleString()} limit</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Usage Stats Summary */}
              <div className="space-y-4">
                <div className="bg-gray-800/50 rounded-lg p-4">
                  <h4 className="text-gray-300 font-medium mb-2">Quick Stats</h4>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-gray-400">Today's Usage:</span>
                      <span className="text-white">{usageData.dailyUsed.toLocaleString()} words</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-400">This Month:</span>
                      <span className="text-white">{usageData.monthlyUsed.toLocaleString()} words</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-400">Daily Limit:</span>
                      <span className="text-white">{usageData.dailyLimit.toLocaleString()} words</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-400">Monthly Limit:</span>
                      <span className="text-white">{usageData.monthlyLimit.toLocaleString()} words</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Personal Information Card */}
        <Card className="bg-gray-900 border-gray-700">
          <CardHeader>
            <CardTitle className="text-white">Personal Information</CardTitle>
            <CardDescription className="text-gray-400">
              Update your personal details
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Photo Upload */}
            <div className="flex items-center gap-4">
              <div className="relative group">
                <Avatar className="h-20 w-20 bg-blue-600 border-2 border-gray-600 group-hover:border-blue-500 transition-colors">
                  {profileImage ? (
                    <AvatarImage src={profileImage} alt={user?.name} />
                  ) : null}
                  <AvatarFallback className="bg-blue-600 text-white text-xl font-semibold">
                    {user?.name?.split(' ').map(n => n[0]).join('').toUpperCase().substring(0, 2)}
                  </AvatarFallback>
                </Avatar>
                
                {/* Upload Button */}
                <Button
                  size="icon"
                  className="absolute -bottom-2 -right-2 h-8 w-8 rounded-full bg-blue-600 hover:bg-blue-700 border-2 border-gray-900"
                  onClick={() => fileInputRef.current?.click()}
                  disabled={isUploading}
                >
                  {isUploading ? (
                    <Loader2 className="h-3 w-3 animate-spin" />
                  ) : (
                    <Camera className="h-3 w-3" />
                  )}
                </Button>

                {/* Remove Button */}
                {profileImage && (
                  <Button
                    size="icon"
                    variant="destructive"
                    className="absolute -bottom-2 -left-2 h-8 w-8 rounded-full bg-red-600 hover:bg-red-700 border-2 border-gray-900"
                    onClick={handleRemoveImage}
                  >
                    <X className="h-3 w-3" />
                  </Button>
                )}

                <input
                  type="file"
                  ref={fileInputRef}
                  onChange={handleImageUpload}
                  accept="image/*"
                  className="hidden"
                />
              </div>
              <div>
                <Label className="text-gray-300">Profile Picture</Label>
                <p className="text-sm text-gray-400 mb-2">
                  {profileImage ? 'Click camera to change' : 'Add a profile picture'}
                </p>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => fileInputRef.current?.click()}
                  disabled={isUploading}
                  className="border-gray-600 text-gray-300 hover:bg-gray-800"
                >
                  <Upload className="h-3 w-3 mr-2" />
                  {isUploading ? 'Uploading...' : 'Choose Image'}
                </Button>
              </div>
            </div>

            {/* Name */}
            <div className="space-y-2">
              <Label htmlFor="name" className="text-gray-300">Name</Label>
              <Input
                id="name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="bg-gray-800 border-gray-600 text-white placeholder:text-gray-400"
                placeholder="Enter your name"
              />
            </div>

            {/* Email */}
            <div className="space-y-2">
              <Label htmlFor="email" className="text-gray-300">Email</Label>
              <Input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="bg-gray-800 border-gray-600 text-white placeholder:text-gray-400"
                placeholder="Enter your email"
              />
            </div>

            {/* Password */}
            <div className="space-y-2">
              <Label htmlFor="password" className="text-gray-300">Password</Label>
              <div className="relative">
                <Input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="bg-gray-800 border-gray-600 text-white placeholder:text-gray-400 pr-10"
                  placeholder="Enter your new password"
                />
                <Button
                  type="button"
                  variant="ghost"
                  size="icon"
                  className="absolute right-0 top-0 h-full px-3 py-2 hover:bg-transparent"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? (
                    <EyeOff className="h-4 w-4 text-gray-400" />
                  ) : (
                    <Eye className="h-4 w-4 text-gray-400" />
                  )}
                </Button>
              </div>
            </div>

            {/* Confirm Password */}
            <div className="space-y-2">
              <Label htmlFor="confirmPassword" className="text-gray-300">Confirm Password</Label>
              <div className="relative">
                <Input
                  id="confirmPassword"
                  type={showConfirmPassword ? "text" : "password"}
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  className="bg-gray-800 border-gray-600 text-white placeholder:text-gray-400 pr-10"
                  placeholder="Confirm your new password"
                />
                <Button
                  type="button"
                  variant="ghost"
                  size="icon"
                  className="absolute right-0 top-0 h-full px-3 py-2 hover:bg-transparent"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                >
                  {showConfirmPassword ? (
                    <EyeOff className="h-4 w-4 text-gray-400" />
                  ) : (
                    <Eye className="h-4 w-4 text-gray-400" />
                  )}
                </Button>
              </div>
            </div>

            <Button 
              onClick={handleSaveProfile} 
              disabled={!hasChanges || isSaving}
              className="bg-blue-600 hover:bg-blue-700 text-white disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isSaving ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Saving...
                </>
              ) : (
                'Save Changes'
              )}
            </Button>
          </CardContent>
        </Card>

        {/* Delete Account Card */}
        <Card className="bg-gray-900 border-gray-700 border-red-500/20">
          <CardHeader>
            <CardTitle className="text-red-400 flex items-center gap-2">
              <AlertTriangle className="h-5 w-5" />
              Delete Account
            </CardTitle>
            <CardDescription className="text-gray-400">
              Permanently remove your account and all associated data
            </CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-gray-300 text-sm mb-4">
              Upon removal, your account becomes unavailable and all the data in it is deleted.
            </p>
            
            {!showDeleteConfirm ? (
              <Button 
                variant="destructive" 
                onClick={handleDeleteAccount}
                className="bg-red-600 hover:bg-red-700 text-white"
              >
                <Trash2 className="mr-2 h-4 w-4" />
                Delete Account
              </Button>
            ) : (
              <div className="space-y-4">
                <div className="p-4 bg-red-500/10 border border-red-500/20 rounded-lg">
                  <p className="text-red-300 text-sm font-medium mb-2">
                    ⚠️ Are you absolutely sure?
                  </p>
                  <p className="text-red-400 text-xs">
                    This action cannot be undone. This will permanently delete your account 
                    and remove all your data from our servers.
                  </p>
                </div>
                <div className="flex gap-3">
                  <Button 
                    variant="destructive" 
                    onClick={handleDeleteAccount}
                    disabled={isDeleting}
                    className="bg-red-600 hover:bg-red-700 text-white flex-1"
                  >
                    {isDeleting ? (
                      <>
                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                        Deleting...
                      </>
                    ) : (
                      <>
                        <Trash2 className="mr-2 h-4 w-4" />
                        Yes, Delete My Account
                      </>
                    )}
                  </Button>
                  <Button 
                    variant="outline" 
                    onClick={cancelDelete}
                    disabled={isDeleting}
                    className="flex-1 border-gray-600 text-gray-300 hover:bg-gray-800 hover:text-white"
                  >
                    Cancel
                  </Button>
                </div>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Add some bottom padding to ensure scrollability */}
        <div className="h-20"></div>
      </div>
    </div>
  );
}