"use client";

import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/src/components/ui/card';
import { Button } from '@/src/components/ui/button';
import { Input } from '@/src/components/ui/input';
import { Badge } from '@/src/components/ui/badge';
import { useAuth } from '@/src/contexts/AuthContext';
import { Search, Trash2, Copy, Calendar, FileText, Code, Mail, FileUser, Sparkles, ChevronDown, ChevronUp } from 'lucide-react';
import { toast } from 'sonner';

interface HistoryItem {
  id: string;
  timestamp: string;
  contentType: string;
  original: string;
  humanized: string;
  readabilityScore: number;
}

export function HistoryPanel() {
  const { user } = useAuth();
  const [history, setHistory] = useState<HistoryItem[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [filterType, setFilterType] = useState<string>('all');
  const [showFilterDropdown, setShowFilterDropdown] = useState(false);

  useEffect(() => {
    loadHistory();
  }, [user]);

  const loadHistory = () => {
    if (!user) return;
    
    const historyKey = `history_${user.id}`;
    const storedHistory = localStorage.getItem(historyKey);
    
    if (storedHistory) {
      setHistory(JSON.parse(storedHistory));
    }
  };

  const deleteHistoryItem = (id: string) => {
    const updatedHistory = history.filter(item => item.id !== id);
    setHistory(updatedHistory);
    
    const historyKey = `history_${user?.id}`;
    localStorage.setItem(historyKey, JSON.stringify(updatedHistory));
    
    toast.success('History item deleted');
  };

  const clearAllHistory = () => {
    setHistory([]);
    const historyKey = `history_${user?.id}`;
    localStorage.removeItem(historyKey);
    toast.success('All history cleared');
  };

  const handleCopy = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      toast.success('Copied to clipboard!');
    } catch (error) {
      toast.error('Failed to copy text');
    }
  };

  const getContentTypeIcon = (type: string) => {
    switch (type) {
      case 'code': return <Code className="h-4 w-4" />;
      case 'resume': return <FileUser className="h-4 w-4" />;
      case 'cover-letter': return <FileText className="h-4 w-4" />;
      case 'email': return <Mail className="h-4 w-4" />;
      default: return <FileText className="h-4 w-4" />;
    }
  };

  const getContentTypeColor = (type: string) => {
    switch (type) {
      case 'code': return 'bg-purple-500/20 text-purple-300 border-purple-500/30';
      case 'resume': return 'bg-blue-500/20 text-blue-300 border-blue-500/30';
      case 'cover-letter': return 'bg-green-500/20 text-green-300 border-green-500/30';
      case 'email': return 'bg-orange-500/20 text-orange-300 border-orange-500/30';
      default: return 'bg-gray-500/20 text-gray-300 border-gray-500/30';
    }
  };

  const getFilterLabel = (type: string) => {
    switch (type) {
      case 'all': return 'All Types';
      case 'general': return 'General Text';
      case 'code': return 'Code';
      case 'resume': return 'Resume';
      case 'cover-letter': return 'Cover Letter';
      case 'email': return 'Email';
      default: return 'All Types';
    }
  };

  const filteredHistory = history.filter(item => {
    const matchesSearch = item.humanized.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         item.original.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesType = filterType === 'all' || item.contentType === filterType;
    return matchesSearch && matchesType;
  });

  const filterOptions = [
    { value: 'all', label: 'All Types' },
    { value: 'general', label: 'General Text' },
    { value: 'code', label: 'Code' },
    { value: 'resume', label: 'Resume' },
    { value: 'cover-letter', label: 'Cover Letter' },
    { value: 'email', label: 'Email' }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 to-gray-800">
      <div className="w-full max-w-7xl mx-auto p-4 md:p-6 space-y-6">
        {/* Header */}
        <div className="text-center space-y-2 mb-8">
          <h1 className="text-3xl md:text-4xl font-bold flex items-center justify-center gap-2 text-white">
            <Sparkles className="h-8 w-8 text-yellow-400" />
            Transformation History
          </h1>
          <p className="text-gray-400 text-sm md:text-base">
            View and manage your previous humanizations
          </p>
        </div>

        <Card className="bg-gray-900 border-gray-700 shadow-lg">
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="text-white">Transformation History</CardTitle>
                <CardDescription className="text-gray-400">
                  View and manage your previous humanizations
                </CardDescription>
              </div>
              {history.length > 0 && (
                <Button 
                  variant="destructive" 
                  size="sm" 
                  onClick={clearAllHistory}
                  className="bg-red-600 hover:bg-red-700 text-white"
                >
                  Clear All
                </Button>
              )}
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex flex-col sm:flex-row gap-4">
              {/* Filter Dropdown - Now on the left side */}
              <div className="relative">
                <div 
                  className="flex items-center justify-between p-3 bg-gray-800 rounded-lg border border-gray-600 cursor-pointer hover:bg-gray-750 transition-colors w-full sm:w-[200px]"
                  onClick={() => setShowFilterDropdown(!showFilterDropdown)}
                >
                  <span className="text-white text-sm">{getFilterLabel(filterType)}</span>
                  {showFilterDropdown ? (
                    <ChevronUp className="h-4 w-4 text-gray-400" />
                  ) : (
                    <ChevronDown className="h-4 w-4 text-gray-400" />
                  )}
                </div>

                {/* Dropdown Options */}
                {showFilterDropdown && (
                  <div className="absolute top-full left-0 mt-1 bg-gray-800 rounded-lg border border-gray-600 p-2 space-y-1 z-10 w-full sm:w-[200px]">
                    {filterOptions.map((option) => (
                      <div
                        key={option.value}
                        className={`flex items-center gap-2 p-2 rounded-md cursor-pointer transition-colors ${
                          filterType === option.value 
                            ? 'bg-blue-600 text-white' 
                            : 'hover:bg-gray-700 text-gray-300'
                        }`}
                        onClick={() => {
                          setFilterType(option.value);
                          setShowFilterDropdown(false);
                        }}
                      >
                        <span className="text-sm">{option.label}</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Search Input - Now on the right side */}
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                <Input
                  placeholder="Search history..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10 bg-gray-800 border-gray-600 text-white placeholder:text-gray-400 focus:border-blue-500"
                />
              </div>
            </div>

            {filteredHistory.length === 0 ? (
              <div className="text-center py-12 text-gray-400">
                <FileText className="h-12 w-12 mx-auto mb-4 opacity-50" />
                <p>No history items found</p>
                <p className="text-sm mt-2">Start humanizing content to build your history</p>
              </div>
            ) : (
              <div className="space-y-4">
                {filteredHistory.map((item) => (
                  <Card key={item.id} className="overflow-hidden bg-gray-800 border-gray-700 hover:border-gray-600 transition-colors">
                    <CardContent className="p-4">
                      <div className="flex items-start justify-between gap-4">
                        <div className="flex-1 space-y-3">
                          <div className="flex items-center gap-2 flex-wrap">
                            <Badge 
                              variant="outline" 
                              className={`gap-1 border ${getContentTypeColor(item.contentType)}`}
                            >
                              {getContentTypeIcon(item.contentType)}
                              {item.contentType}
                            </Badge>
                            <Badge variant="secondary" className="gap-1 bg-gray-700 text-white border-gray-600">
                              <Sparkles className="h-3 w-3 text-yellow-400" />
                              Score: {item.readabilityScore}/100
                            </Badge>
                            <span className="text-xs text-gray-400 flex items-center gap-1">
                              <Calendar className="h-3 w-3" />
                              {new Date(item.timestamp).toLocaleDateString()} {new Date(item.timestamp).toLocaleTimeString()}
                            </span>
                          </div>
                          <div className="text-sm">
                            <p className="text-gray-300 line-clamp-2">
                              {item.humanized.substring(0, 200)}...
                            </p>
                          </div>
                        </div>
                        <div className="flex gap-2">
                          <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => handleCopy(item.humanized)}
                            className="text-gray-400 hover:text-white hover:bg-gray-700"
                          >
                            <Copy className="h-4 w-4" />
                          </Button>
                          <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => deleteHistoryItem(item.id)}
                            className="text-gray-400 hover:text-red-400 hover:bg-gray-700"
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}
          </CardContent>
        </Card>

        {/* Stats Section */}
        {history.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Card className="bg-gray-800 border-gray-700">
              <CardContent className="p-4 text-center">
                <div className="text-2xl font-bold text-white">{history.length}</div>
                <div className="text-sm text-gray-400">Total Transformations</div>
              </CardContent>
            </Card>
            <Card className="bg-gray-800 border-gray-700">
              <CardContent className="p-4 text-center">
                <div className="text-2xl font-bold text-green-400">
                  {Math.round(history.reduce((acc, item) => acc + item.readabilityScore, 0) / history.length)}/100
                </div>
                <div className="text-sm text-gray-400">Average Score</div>
              </CardContent>
            </Card>
            <Card className="bg-gray-800 border-gray-700">
              <CardContent className="p-4 text-center">
                <div className="text-2xl font-bold text-blue-400">
                  {new Set(history.map(item => new Date(item.timestamp).toDateString())).size}
                </div>
                <div className="text-sm text-gray-400">Active Days</div>
              </CardContent>
            </Card>
          </div>
        )}

        {/* Add some bottom padding to ensure scrollability */}
        <div className="h-20"></div>
      </div>
    </div>
  );
}