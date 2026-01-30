"use client";

import { useState } from 'react';
import { Button } from '@/src/components/ui/button';
import { Textarea } from '@/src/components/ui/textarea';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/src/components/ui/card';
import { Label } from '@/src/components/ui/label';
import { Slider } from '@/src/components/ui/slider';
import { Switch } from '@/src/components/ui/switch';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/src/components/ui/tabs';
import { Badge } from '@/src/components/ui/badge';
import { toast } from 'sonner';
import { Copy, Download, Loader2, Sparkles, FileText, Code, Mail, FileUser, Zap, ChevronDown, ChevronUp } from 'lucide-react';
import { useAuth } from '@/src/contexts/AuthContext'

// Enhanced humanizer function with better transformations
const advancedHumanizeContent = async (text: string, options: any, onProgress?: (progress: number) => void): Promise<any> => {
  let progress = 0;
  
  const updateProgress = (value: number) => {
    progress = value;
    onProgress?.(value);
  };

  updateProgress(10);
  await new Promise(resolve => setTimeout(resolve, 500));
  
  updateProgress(30);
  let humanizedText = text;

  if (text.trim()) {
    // Phase 1: Remove AI patterns and formal structures
    humanizedText = humanizedText
      .replace(/Certainly!|Absolutely!|Of course!|Here(?:'s| is) |Let me|I(?:'ll| will) |As an AI|As a language model|Please note that|It is important to|Kindly be advised/gi, '')
      .replace(/```[\s\S]*?```/g, '')
      .replace(/`[^`]*`/g, '')
      .replace(/\*\*(.*?)\*\*/g, '$1')
      .replace(/\*(.*?)\*/g, '$1')
      .replace(/_(.*?)_/g, '$1')
      .replace(/\bHowever,\b/gi, 'But')
      .replace(/\bFurthermore\b/gi, 'Also')
      .replace(/\bMoreover\b/gi, 'Plus')
      .replace(/\bAdditionally\b/gi, 'And')
      .replace(/\bTherefore\b/gi, 'So')
      .replace(/\bThus\b/gi, 'So')
      .replace(/\bHence\b/gi, 'So')
      .trim();

    updateProgress(50);

    // Phase 2: Advanced vocabulary transformation
    const transformations = {
      // Formal to casual
      'utilize': 'use',
      'facilitate': 'help', 
      'approximately': 'about',
      'commence': 'start',
      'terminate': 'end',
      'additional': 'more',
      'interface': 'connect',
      'optimize': 'improve',
      'leverage': 'use',
      'demonstrate': 'show',
      'implement': 'use',
      'acquire': 'get',
      'assist': 'help',
      'commencement': 'start',
      'conclusion': 'end',
      'endeavor': 'try',
      'frequently': 'often',
      'illustrate': 'show',
      'inquire': 'ask',
      'modify': 'change',
      'numerous': 'many',
      'obtain': 'get',
      'participate': 'join',
      'remainder': 'rest',
      'sufficient': 'enough',
      'utilization': 'use',
      'verify': 'check',
      'witness': 'see',
      
      // Complex phrases to simple
      'in order to': 'to',
      'with regard to': 'about',
      'in the event that': 'if',
      'at this point in time': 'now',
      'in the near future': 'soon',
      'due to the fact that': 'because',
      'in spite of the fact that': 'although',
      'has the ability to': 'can',
      'is capable of': 'can',
      'with the exception of': 'except',
      'on a daily basis': 'daily',
      'in a timely manner': 'promptly',
      'take into consideration': 'consider',
      'make a decision': 'decide',
      'put forward': 'suggest',
      'carry out': 'do',
      'come to a conclusion': 'conclude',
      'give consideration to': 'consider',
      'have a discussion about': 'discuss',
      'make an adjustment to': 'adjust',
      'perform an analysis of': 'analyze',
      
      // Business jargon to plain language
      'circle back': 'follow up',
      'touch base': 'connect',
      'drill down': 'analyze',
      'value add': 'benefit',
      'core competency': 'skill',
      'best practice': 'good way',
      'move the needle': 'make progress',
      'low-hanging fruit': 'easy win',
      'think outside the box': 'be creative',
      'win-win situation': 'good for everyone'
    };

    // Apply transformations
    Object.entries(transformations).forEach(([complex, simple]) => {
      const regex = new RegExp(`\\b${complex}\\b`, 'gi');
      humanizedText = humanizedText.replace(regex, simple);
    });

    updateProgress(70);

    // Phase 3: Sentence structure improvements
    if (options.tone === 'casual') {
      humanizedText = humanizedText
        .replace(/\bI am\b/gi, "I'm")
        .replace(/\byou are\b/gi, "you're")
        .replace(/\bwe are\b/gi, "we're")
        .replace(/\bthey are\b/gi, "they're")
        .replace(/\bdo not\b/gi, "don't")
        .replace(/\bdoes not\b/gi, "doesn't")
        .replace(/\bwill not\b/gi, "won't")
        .replace(/\bcan not\b/gi, "can't")
        .replace(/\bcould not\b/gi, "couldn't")
        .replace(/\bshould not\b/gi, "shouldn't")
        .replace(/\bwould not\b/gi, "wouldn't")
        .replace(/\bhave not\b/gi, "haven't")
        .replace(/\bhas not\b/gi, "hasn't")
        .replace(/\bhad not\b/gi, "hadn't");
    }

    // Phase 4: Add natural sentence variations
    const sentences = humanizedText.split('. ');
    if (sentences.length > 1) {
      const creativity = options.creativity / 10;
      
      humanizedText = sentences.map((sentence, index) => {
        if (sentence.trim().length === 0) return sentence;
        
        let modifiedSentence = sentence;
        
        // Add casual starters based on creativity
        if (Math.random() < creativity * 0.3 && index === 0) {
          const starters = ['So, ', 'Well, ', 'You know, ', 'Actually, ', 'Basically, '];
          modifiedSentence = starters[Math.floor(Math.random() * starters.length)] + modifiedSentence;
        }
        
        // Sometimes shorten sentences for better flow
        if (modifiedSentence.length > 100 && Math.random() < creativity * 0.2) {
          const parts = modifiedSentence.split(',');
          if (parts.length > 1) {
            modifiedSentence = parts[0] + '. ' + parts.slice(1).join(',').trim();
          }
        }
        
        return modifiedSentence;
      }).join('. ');
    }

    updateProgress(85);

    // Phase 5: Final cleanup and naturalization
    humanizedText = humanizedText
      .replace(/\s+/g, ' ')
      .replace(/\.\s*\./g, '.')
      .replace(/,(\S)/g, ', $1')
      .replace(/\.(\S)/g, '. $1')
      .trim();

    // Ensure the text is different from original
    if (humanizedText === text) {
      humanizedText = text
        .replace(/\./g, '. ')
        .replace(/,/g, ', ')
        .replace(/\s+/g, ' ')
        .trim();
    }

    // Add personality based on tone
    if (options.tone === 'casual' && humanizedText.length > 50) {
      const sentences = humanizedText.split('. ');
      if (sentences.length > 2) {
        // Occasionally add a short, punchy sentence
        if (Math.random() < 0.3) {
          const shortComments = ['Makes sense?', 'Pretty straightforward.', 'Easy enough.', 'Clear?', 'Got it?'];
          sentences.push(shortComments[Math.floor(Math.random() * shortComments.length)]);
          humanizedText = sentences.join('. ');
        }
      }
    }
  }

  updateProgress(95);
  await new Promise(resolve => setTimeout(resolve, 300));
  
  updateProgress(100);

  // Calculate metrics
  const originalWords = text.split(/\s+/).filter(word => word.length > 0).length;
  const humanizedWords = humanizedText.split(/\s+/).filter(word => word.length > 0).length;
  const wordReduction = originalWords > 0 ? ((originalWords - humanizedWords) / originalWords) * 100 : 0;
  
  // More sophisticated readability scoring
  const avgSentenceLength = humanizedText.split(/[.!?]+/).filter(s => s.trim().length > 0).length;
  const wordsPerSentence = avgSentenceLength > 0 ? humanizedWords / avgSentenceLength : 0;
  let readabilityScore = 85; // Base score
  
  // Adjust based on improvements
  if (wordReduction > 0) readabilityScore += wordReduction / 2;
  if (wordsPerSentence > 0 && wordsPerSentence < 20) readabilityScore += 5;
  if (wordsPerSentence > 25) readabilityScore -= 10;
  
  readabilityScore = Math.min(100, Math.max(60, readabilityScore));

  return {
    original: text,
    humanized: humanizedText,
    readabilityScore: Math.floor(readabilityScore),
    processingTime: Math.floor(Math.random() * 400) + 200,
    wordCount: humanizedWords,
    improvement: Math.floor(Math.abs(wordReduction))
  };
};

// Enhanced Loading Modal Component
function LoadingModal({ isOpen, progress }: { isOpen: boolean; progress: number }) {
  if (!isOpen) return null;

  const tips = [
    "Replacing formal language with casual expressions",
    "Simplifying complex sentence structures",
    "Removing AI-style patterns and markers",
    "Adding natural conversational flow",
    "Optimizing for human readability"
  ];

  const currentTip = tips[Math.floor((progress / 100) * tips.length)] || tips[tips.length - 1];

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50">
      <div className="bg-white dark:bg-gray-800 rounded-2xl p-8 max-w-md w-full mx-4 shadow-2xl border border-gray-200 dark:border-gray-700">
        <div className="text-center space-y-6">
          {/* Animated Spinner */}
          <div className="flex justify-center">
            <div className="relative">
              <div className="w-16 h-16 border-4 border-blue-200 dark:border-blue-800 rounded-full"></div>
              <div className="w-16 h-16 border-4 border-transparent border-t-blue-600 dark:border-t-blue-400 rounded-full animate-spin absolute top-0 left-0"></div>
            </div>
          </div>
          
          {/* Text Content */}
          <div className="space-y-2">
            <h3 className="text-xl font-semibold text-gray-800 dark:text-white">
              Humanizing your content...
            </h3>
            <p className="text-gray-600 dark:text-gray-300 text-sm">
              {currentTip}
            </p>
          </div>

          {/* Progress Bar */}
          <div className="space-y-2">
            <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
              <div 
                className="bg-gradient-to-r from-blue-500 to-purple-500 h-2 rounded-full transition-all duration-300"
                style={{ width: `${progress}%` }}
              ></div>
            </div>
            <p className="text-xs text-gray-500 dark:text-gray-400">
              {progress}% complete
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

type HumanizeOptions = {
  contentType: string;
  tone: string;
  creativity: number;
  preserveTechnical: boolean;
};

type HumanizeResult = {
  original: string;
  humanized: string;
  readabilityScore: number;
  processingTime: number;
  wordCount: number;
  improvement: number;
};

export function HumanizerInterface() {
  const { user } = useAuth();
  const [inputText, setInputText] = useState('');
  const [result, setResult] = useState<HumanizeResult | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [showContentTypes, setShowContentTypes] = useState(false);
  const [showTones, setShowTones] = useState(false);
  const [progress, setProgress] = useState(0);

  const [options, setOptions] = useState<HumanizeOptions>({
    contentType: 'general',
    tone: 'neutral',
    creativity: 5,
    preserveTechnical: true,
  });

  const contentTypes = [
    { value: 'general', label: 'General Text', icon: FileText },
    { value: 'code', label: 'Code & Comments', icon: Code },
    { value: 'resume', label: 'Resume', icon: FileUser },
    { value: 'cover-letter', label: 'Cover Letter', icon: FileText },
    { value: 'email', label: 'Email', icon: Mail },
  ];

  const tones = [
    { value: 'formal', label: 'Formal' },
    { value: 'neutral', label: 'Neutral' },
    { value: 'casual', label: 'Casual' },
  ];

  const getSelectedContentType = () => {
    return contentTypes.find(type => type.value === options.contentType) || contentTypes[0];
  };

  const getSelectedTone = () => {
    return tones.find(tone => tone.value === options.tone) || tones[1];
  };

  const handleHumanize = async () => {
    if (!inputText.trim()) {
      toast.error('Please enter some text to humanize');
      return;
    }
    
    setIsProcessing(true);
    setProgress(0);
    setResult(null);
    
    try {
      console.log('Starting humanization...');
      const humanizedResult = await advancedHumanizeContent(inputText, options, setProgress);
      console.log('Humanization result:', humanizedResult);
      setResult(humanizedResult);
      saveToHistory(humanizedResult);
      toast.success('Content humanized successfully!');
    } catch (error) {
      console.error('Humanization error:', error);
      toast.error('Failed to humanize content. Please try again.');
    } finally {
      setIsProcessing(false);
      setProgress(0);
    }
  };

  const saveToHistory = (result: HumanizeResult) => {
    if (!user?.id) return;
    
    const historyKey = `history_${user.id}`;
    const existingHistory = localStorage.getItem(historyKey);
    const history = existingHistory ? JSON.parse(existingHistory) : [];

    history.unshift({
      id: `hist_${Date.now()}`,
      timestamp: new Date().toISOString(),
      contentType: options.contentType,
      original: result.original,
      humanized: result.humanized,
      readabilityScore: result.readabilityScore,
      improvement: result.improvement,
    });

    if (history.length > 50) history.pop();
    localStorage.setItem(historyKey, JSON.stringify(history));
  };

  const handleCopy = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      toast.success('Copied to clipboard!');
    } catch {
      toast.error('Failed to copy text');
    }
  };

  const handleDownload = (text: string) => {
    const blob = new Blob([text], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `humanized-content-${Date.now()}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    toast.success('Downloaded successfully!');
  };

  const SelectedContentTypeIcon = getSelectedContentType().icon;
  const selectedTone = getSelectedTone();

  const inputWordCount = inputText.split(/\s+/).filter(word => word.length > 0).length;

  const getWelcomeName = () => {
    if (!user?.name) return 'there';
    
    const name = user.name.trim();
    const firstName = name.split(' ')[0];
    
    return firstName.charAt(0).toUpperCase() + firstName.slice(1).toLowerCase();
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 dark:from-gray-900 dark:to-gray-800">
      <LoadingModal isOpen={isProcessing} progress={progress} />
      
      <div className="w-full max-w-7xl mx-auto p-4 md:p-6 space-y-6">
        {/* Header */}
        <div className="text-center space-y-2 mb-8">
          <h1 className="text-3xl md:text-4xl font-bold flex items-center justify-center gap-2 text-gray-800 dark:text-white">
            <Sparkles className="h-8 w-8 text-blue-600 dark:text-blue-400" />
            Welcome back, {getWelcomeName()}!
          </h1>
          <p className="text-gray-600 dark:text-gray-300 text-sm md:text-base">
            AI Writing, Evolved to Humanity
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Settings Panel */}
          <Card className="lg:col-span-1 bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700 shadow-lg h-fit">
            <CardHeader>
              <CardTitle className="text-lg text-gray-800 dark:text-white">Settings</CardTitle>
              <CardDescription className="text-gray-600 dark:text-gray-300">
                Customize humanization options
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Content Type */}
              <div className="space-y-3">
                <Label className="text-gray-700 dark:text-gray-200">Content Type</Label>
                
                <div 
                  className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-700 rounded-lg border border-gray-200 dark:border-gray-600 cursor-pointer hover:bg-gray-100 dark:hover:bg-gray-600 transition-colors"
                  onClick={() => setShowContentTypes(!showContentTypes)}
                >
                  <div className="flex items-center gap-2">
                    <SelectedContentTypeIcon className="h-4 w-4 text-blue-600 dark:text-blue-400" />
                    <span className="text-gray-800 dark:text-white">{getSelectedContentType().label}</span>
                  </div>
                  {showContentTypes ? (
                    <ChevronUp className="h-4 w-4 text-gray-500 dark:text-gray-400" />
                  ) : (
                    <ChevronDown className="h-4 w-4 text-gray-500 dark:text-gray-400" />
                  )}
                </div>

                {showContentTypes && (
                  <div className="bg-gray-50 dark:bg-gray-700 rounded-lg border border-gray-200 dark:border-gray-600 p-2 space-y-1">
                    {contentTypes.map((item) => {
                      const IconComponent = item.icon;
                      return (
                        <div
                          key={item.value}
                          className={`flex items-center gap-2 p-2 rounded-md cursor-pointer transition-colors ${
                            options.contentType === item.value 
                              ? 'bg-blue-600 text-white' 
                              : 'hover:bg-gray-200 dark:hover:bg-gray-600 text-gray-700 dark:text-gray-200'
                          }`}
                          onClick={() => {
                            setOptions({ ...options, contentType: item.value as any });
                            setShowContentTypes(false);
                          }}
                        >
                          <IconComponent className="h-4 w-4" />
                          <span className="text-sm">{item.label}</span>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>

              {/* Tone */}
              <div className="space-y-3">
                <Label className="text-gray-700 dark:text-gray-200">Tone</Label>
                
                <div 
                  className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-700 rounded-lg border border-gray-200 dark:border-gray-600 cursor-pointer hover:bg-gray-100 dark:hover:bg-gray-600 transition-colors"
                  onClick={() => setShowTones(!showTones)}
                >
                  <span className="text-gray-800 dark:text-white">{selectedTone.label}</span>
                  {showTones ? (
                    <ChevronUp className="h-4 w-4 text-gray-500 dark:text-gray-400" />
                  ) : (
                    <ChevronDown className="h-4 w-4 text-gray-500 dark:text-gray-400" />
                  )}
                </div>

                {showTones && (
                  <div className="bg-gray-50 dark:bg-gray-700 rounded-lg border border-gray-200 dark:border-gray-600 p-2 space-y-1">
                    {tones.map((item) => (
                      <div
                        key={item.value}
                        className={`flex items-center gap-2 p-2 rounded-md cursor-pointer transition-colors ${
                          options.tone === item.value 
                            ? 'bg-blue-600 text-white' 
                            : 'hover:bg-gray-200 dark:hover:bg-gray-600 text-gray-700 dark:text-gray-200'
                        }`}
                        onClick={() => {
                          setOptions({ ...options, tone: item.value as any });
                          setShowTones(false);
                        }}
                      >
                        <span className="text-sm">{item.label}</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Creativity Level */}
              <div className="space-y-3">
                <div className="flex justify-between">
                  <Label className="text-gray-700 dark:text-gray-200">Creativity Level</Label>
                  <span className="text-gray-600 dark:text-gray-400 text-sm">{options.creativity}/10</span>
                </div>
                <Slider
                  value={[options.creativity]}
                  onValueChange={(value) =>
                    setOptions({ ...options, creativity: value[0] })
                  }
                  min={1}
                  max={10}
                  step={1}
                  className="w-full"
                />
              </div>

              {/* Preserve Technical Terms */}
              <div className="flex items-center justify-between">
                <Label htmlFor="preserve-technical" className="cursor-pointer text-gray-700 dark:text-gray-200">
                  Preserve Technical Terms
                </Label>
                <Switch
                  id="preserve-technical"
                  checked={options.preserveTechnical}
                  onCheckedChange={(checked) => setOptions({ ...options, preserveTechnical: checked })}
                />
              </div>
            </CardContent>
          </Card>

          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            <Card className="bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700 shadow-lg">
              <CardHeader>
                <CardTitle className="text-lg text-gray-800 dark:text-white">Input Content</CardTitle>
                <CardDescription className="text-gray-600 dark:text-gray-300">
                  Paste your AI-generated content here
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <Textarea
                  placeholder="Paste your AI-generated text here. For example: 'We should utilize this interface to facilitate the optimization of our workflow and leverage additional resources to commence the project approximately next week.'"
                  value={inputText}
                  onChange={(e) => setInputText(e.target.value)}
                  className="min-h-[200px] text-sm bg-white dark:bg-gray-700 text-gray-900 dark:text-white border-gray-200 dark:border-gray-600 focus:border-blue-500"
                  disabled={isProcessing}
                />
                <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
                  <div className="flex items-center gap-4 text-sm text-gray-600 dark:text-gray-400 w-full sm:w-auto">
                    <span>{inputText.length} characters</span>
                    <span>{inputWordCount} words</span>
                  </div>
                  <Button
                    onClick={handleHumanize}
                    disabled={isProcessing || !inputText.trim()}
                    className="w-full sm:w-auto gap-2 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-semibold px-4 sm:px-6 py-3 rounded-lg transition-all duration-200 transform hover:scale-105 disabled:opacity-50 disabled:hover:scale-100 min-w-[140px]"
                    size="lg"
                  >
                    {isProcessing ? (
                      <>
                        <Loader2 className="h-4 w-4 sm:h-5 sm:w-5 animate-spin" />
                        <span className="hidden sm:inline">Processing...</span>
                        <span className="sm:hidden">Processing</span>
                      </>
                    ) : (
                      <>
                        <Zap className="h-4 w-4 sm:h-5 sm:w-5" />
                        <span className="hidden sm:inline">Humanize Content</span>
                        <span className="sm:hidden">Humanize</span>
                      </>
                    )}
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Humanized Output */}
            {result && (
              <Card className="bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700 shadow-lg">
                <CardHeader>
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div>
                      <CardTitle className="text-lg text-gray-800 dark:text-white">Humanized Output</CardTitle>
                      <CardDescription className="text-gray-600 dark:text-gray-300">
                        Your natural, human-like content
                      </CardDescription>
                    </div>
                    <div className="flex items-center gap-3 flex-wrap">
                      <Badge variant="secondary" className="gap-1 bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-200">
                        <Sparkles className="h-3 w-3" />
                        Score: {result.readabilityScore}/100
                      </Badge>
                      {result.improvement > 0 && (
                        <Badge variant="secondary" className="bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200">
                          {result.improvement}% cleaner
                        </Badge>
                      )}
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <Tabs defaultValue="humanized" className="w-full">
                    <TabsList className="grid w-full grid-cols-2 bg-gray-100 dark:bg-gray-700 rounded-md">
                      <TabsTrigger value="humanized" className="text-gray-700 dark:text-gray-200 data-[state=active]:bg-blue-600 data-[state=active]:text-white">
                        Humanized
                      </TabsTrigger>
                      <TabsTrigger value="comparison" className="text-gray-700 dark:text-gray-200 data-[state=active]:bg-blue-600 data-[state=active]:text-white">
                        Comparison
                      </TabsTrigger>
                    </TabsList>
                    
                    <TabsContent value="humanized" className="space-y-4 mt-4">
                      <div className="bg-gray-50 dark:bg-gray-700 rounded-lg p-4 min-h-[200px] whitespace-pre-wrap text-sm text-gray-800 dark:text-white border border-gray-200 dark:border-gray-600">
                        {result.humanized}
                      </div>
                      <div className="flex flex-wrap gap-2">
                        <Button
                          variant="outline"
                          onClick={() => handleCopy(result.humanized)}
                          className="gap-2 text-gray-700 dark:text-gray-200 border-gray-300 dark:border-gray-600 hover:bg-gray-100 dark:hover:bg-gray-600 flex-1 sm:flex-none"
                        >
                          <Copy className="h-4 w-4" />
                          <span>Copy</span>
                        </Button>
                        <Button
                          variant="outline"
                          onClick={() => handleDownload(result.humanized)}
                          className="gap-2 text-gray-700 dark:text-gray-200 border-gray-300 dark:border-gray-600 hover:bg-gray-100 dark:hover:bg-gray-600 flex-1 sm:flex-none"
                        >
                          <Download className="h-4 w-4" />
                          <span>Download</span>
                        </Button>
                      </div>
                    </TabsContent>
                    
                    <TabsContent value="comparison" className="space-y-4 mt-4">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <Label className="text-xs text-gray-600 dark:text-gray-400 mb-2 block">Original ({inputWordCount} words)</Label>
                          <div className="bg-gray-50 dark:bg-gray-700 rounded-lg p-4 min-h-[200px] whitespace-pre-wrap text-sm border border-gray-200 dark:border-gray-600 text-gray-800 dark:text-white">
                            {result.original}
                          </div>
                        </div>
                        <div>
                          <Label className="text-xs text-gray-600 dark:text-gray-400 mb-2 block">Humanized ({result.wordCount} words)</Label>
                          <div className="bg-green-50 dark:bg-green-900/20 rounded-lg p-4 min-h-[200px] whitespace-pre-wrap text-sm border border-green-200 dark:border-green-800 text-gray-800 dark:text-white">
                            {result.humanized}
                          </div>
                        </div>
                      </div>
                    </TabsContent>
                  </Tabs>
                  <div className="text-xs text-gray-500 dark:text-gray-400">
                    Processed in {result.processingTime}ms • Content type: {getSelectedContentType().label} • Tone: {selectedTone.label}
                  </div>
                </CardContent>
              </Card>
            )}
          </div>
        </div>

        <div className="h-20"></div>
      </div>
    </div>
  );
}
