
'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import {
  Compass,
  Flame,
  User,
  Tag,
  Bookmark,
  Search,
  ChevronLeft,
  Menu,
  ArrowUp,
  MessageSquare,
  Lightbulb,
  Eye,
  Calendar,
  ExternalLink
} from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { cn } from '@/lib/utils';
import { useIsMobile } from '@/hooks/use-mobile';
import { mockIssues, Issue } from '@/lib/mock-issues'; // IMPORT FROM CENTRALIZED FILE
import { 
    Tooltip, 
    TooltipContent, 
    TooltipProvider,
    TooltipTrigger
} from '@/components/ui/tooltip';

const sectionInfo: { [key: string]: { title: string; description: string } } = {
  explore: {
    title: 'Explore All Issues',
    description: 'Browse through all available tasks and challenges across various domains.'
  },
  trending: {
    title: 'Trending Issues',
    description: 'See what issues are currently popular and generating a lot of discussion.'
  },
  foryou: {
    title: 'Issues For You',
    description: 'A curated list of issues based on your skills, interests, and contribution history.'
  },
  topics: {
    title: 'Filter by Topics & Skills',
    description: 'Find issues by specific categories like \'AI Ethics\' or \'Cognitive Science\'.'
  },
  bookmarked: {
    title: 'Bookmarked Issues',
    description: 'Revisit issues you\'ve saved to work on later or keep an eye on.'
  },
};

const getTagColor = (tag: string) => {
    // Updated to match non-technical tags
    switch (tag) {
        case 'Urgent': return 'bg-red-100 text-red-800 border-red-200';
        case 'High': return 'bg-orange-100 text-orange-800 border-orange-200';
        case 'Medium': return 'bg-yellow-100 text-yellow-800 border-yellow-200';
        case 'Low': return 'bg-green-100 text-green-800 border-green-200';
        case 'Expert': return 'bg-purple-100 text-purple-800 border-purple-200';
        case 'Intermediate': return 'bg-blue-100 text-blue-800 border-blue-200';
        case 'Beginner Friendly': return 'bg-sky-100 text-sky-800 border-sky-200';
        case 'AI Ethics': return 'bg-pink-100 text-pink-800 border-pink-200';
        case 'AI Policy': return 'bg-indigo-100 text-indigo-800 border-indigo-200';
        case 'Cognitive Science': return 'bg-teal-100 text-teal-800 border-teal-200';
        case 'Law': return 'bg-gray-200 text-gray-800 border-gray-300';
        default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
};

// Main Issues Page Component
export default function IssuesPage() {
  const [activeView, setActiveView] = useState('explore');
  const isMobile = useIsMobile();
  const [isCollapsed, setIsCollapsed] = useState(isMobile);
  const [isSheetOpen, setIsSheetOpen] = useState(false);

  useEffect(() => {
    setIsCollapsed(isMobile);
  }, [isMobile]);

  const handleViewChange = (view: string) => {
    setActiveView(view);
    if (isMobile) {
      setIsSheetOpen(false);
    }
  };

  const SidebarContent = () => (
    <>
      <div className={cn("flex items-center", isCollapsed ? "justify-center" : "justify-between", "p-4")}>
        {!isCollapsed && <span className="font-semibold text-lg">Issues</span>}
        {!isMobile && (
          <Button variant="ghost" size="icon" onClick={() => setIsCollapsed(!isCollapsed)}>
            <ChevronLeft className={cn("h-5 w-5", isCollapsed && "rotate-180")} />
          </Button>
        )}
      </div>
      <nav className="flex flex-col gap-1 px-4">
        <NavItem icon={Compass} label="Explore" view="explore" activeView={activeView} onClick={handleViewChange} isCollapsed={isCollapsed} />
        <NavItem icon={Flame} label="Trending" view="trending" activeView={activeView} onClick={handleViewChange} isCollapsed={isCollapsed} />
        <NavItem icon={User} label="For You" view="foryou" activeView={activeView} onClick={handleViewChange} isCollapsed={isCollapsed} />
        <NavItem icon={Tag} label="Topics" view="topics" activeView={activeView} onClick={handleViewChange} isCollapsed={isCollapsed} />
        <NavItem icon={Bookmark} label="Bookmarked" view="bookmarked" activeView={activeView} onClick={handleViewChange} isCollapsed={isCollapsed} />
      </nav>
    </>
  );

  return (
    <div className="flex h-[calc(100vh-theme(spacing.14))] bg-secondary/50">
      {!isMobile ? (
        <aside className={cn("bg-background border-r transition-all duration-300", isCollapsed ? "w-20" : "w-64")}>
          {SidebarContent()}
        </aside>
      ) : (
        <>
          <div className='fixed top-14 left-0 p-4 z-10'>
            <Button variant="outline" size="icon" onClick={() => setIsSheetOpen(true)}>
              <Menu className="h-5 w-5" />
            </Button>
          </div>
          {isSheetOpen && <div className="fixed inset-0 z-40 bg-black/50" onClick={() => setIsSheetOpen(false)} />}
          <div className={cn(
            "fixed top-14 left-0 h-[calc(100%-theme(spacing.14))] bg-background border-r z-50 transition-transform duration-300 transform",
            isSheetOpen ? "translate-x-0" : "-translate-x-full"
          )}>
            {SidebarContent()}
          </div>
        </>
      )}
      <main className="flex-1 p-4 md:p-8 overflow-y-auto">
        <ContentArea activeView={activeView} />
      </main>
    </div>
  );
}

// Sidebar Item Component
const NavItem = ({ icon: Icon, label, view, href, activeView, onClick, isCollapsed, disabled }: any) => {
  const isActive = activeView === view;
  const commonProps = {
    className: cn(
      "flex items-center gap-3 rounded-lg px-3 py-2 text-muted-foreground transition-all hover:text-primary",
      isCollapsed && "justify-center",
      isActive && "bg-muted text-primary"
    ),
    disabled
  };

  const content = (
    <>
      <Icon className="h-5 w-5" />
      {!isCollapsed && <span className="truncate">{label}</span>}
    </>
  );

  if (href) {
    return <Link href={href} {...commonProps}>{content}</Link>;
  }

  return <button onClick={() => onClick && onClick(view)} {...commonProps}>{content}</button>;
};

// Content Area Router
const ContentArea = ({ activeView }: { activeView: string }) => {
    const { title, description } = sectionInfo[activeView] || sectionInfo.explore;
    const [searchQuery, setSearchQuery] = useState('');
    const [activeFilters, setActiveFilters] = useState<string[]>([]);

    const toggleFilter = (filter: string) => {
        setActiveFilters(prev => 
            prev.includes(filter) ? prev.filter(f => f !== filter) : [...prev, filter]
        );
    };
    
    const trendingIssues = [...mockIssues].sort((a, b) => (b.upvotes + b.comments * 2) - (a.upvotes + a.comments * 2));
    const issuesForYou = mockIssues.filter(issue => issue.tags.skills.includes('Ethical Analysis') || issue.tags.difficulty === 'Beginner Friendly');

    let issuesToDisplay: Issue[];
    switch(activeView) {
        case 'trending':
            issuesToDisplay = trendingIssues;
            break;
        case 'foryou':
            issuesToDisplay = issuesForYou;
            break;
        case 'explore':
        default:
            issuesToDisplay = mockIssues;
            break;
    }

    const filteredIssues = issuesToDisplay.filter(issue => {
        const matchesQuery = issue.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                           issue.org.toLowerCase().includes(searchQuery.toLowerCase());
        
        const matchesFilters = activeFilters.length === 0 || activeFilters.every(filter => 
            issue.tags.urgency === filter ||
            issue.tags.difficulty === filter ||
            issue.tags.skills.includes(filter) ||
            issue.tags.topics.includes(filter)
        );

        return matchesQuery && matchesFilters;
    });
    
    const allTags = [...new Set(mockIssues.flatMap(i => [i.tags.urgency, i.tags.difficulty, ...i.tags.skills, ...i.tags.topics]))];


    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-3xl font-bold font-headline">{title}</h1>
                <p className="text-muted-foreground mt-1">{description}</p>
            </div>

            <div className="p-4 rounded-lg border bg-background">
                <div className="relative">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                    <Input 
                        placeholder="Search issues by title or organization..." 
                        className="pl-10 w-full"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                    />
                </div>
                <div className='flex flex-wrap items-center gap-2 mt-4'>
                    <span className="text-sm font-medium">Filter by:</span>
                    {allTags.slice(0, 6).map(tag => (
                       <Badge 
                            key={tag} 
                            variant={activeFilters.includes(tag) ? 'default' : 'outline'} 
                            onClick={() => toggleFilter(tag)}
                            className={cn("cursor-pointer", activeFilters.includes(tag) && getTagColor(tag))}
                        >
                            {tag}
                        </Badge>
                    ))}
                     {activeFilters.length > 0 && (
                        <Button variant="ghost" onClick={() => setActiveFilters([])} className="h-auto p-1.5 text-xs text-muted-foreground">Clear filters</Button>
                    )}
                </div>
            </div>

            {['explore', 'trending', 'foryou'].includes(activeView) ? (
                <div className="space-y-4">
                    {filteredIssues.length > 0 ? (
                        filteredIssues.map(issue => <IssueCard key={issue.id} issue={issue} />)
                    ) : (
                        <Card className="text-center py-16">
                            <CardContent>
                                <h3 className="text-xl font-semibold">No Issues Match Your Criteria</h3>
                                <p className="text-muted-foreground mt-2">Try adjusting your search or filters.</p>
                            </CardContent>
                        </Card>
                    )}
                </div>
            ) : (
                <Card className="text-center py-16">
                    <CardContent>
                        <h3 className="text-xl font-semibold">No Issues Found</h3>
                        <p className="text-muted-foreground mt-2">This section is currently empty. Check back later!</p>
                    </CardContent>
                </Card>
            )}
      </div>
    );
};


const IssueCard = ({ issue }: { issue: Issue }) => {
    const [upvoted, setUpvoted] = useState(false);
    const [bookmarked, setBookmarked] = useState(false);

    const allTags = [issue.tags.urgency, issue.tags.difficulty, ...issue.tags.skills, ...issue.tags.topics];

    return (
    <TooltipProvider>
        <Card className="hover:border-primary/50 transition-all">
            <CardHeader>
                <div className="flex justify-between items-start">
                    <div className='flex-grow'>
                        <Link href={`/issues/${issue.id}`} passHref>
                            <CardTitle className="text-lg font-semibold hover:text-primary transition-colors cursor-pointer">{issue.title}</CardTitle>
                        </Link>
                        <p className="text-sm text-muted-foreground mt-1">from <span className='font-medium text-foreground'>{issue.org}</span></p>
                    </div>
                    <Button variant="ghost" size="icon" onClick={() => setBookmarked(!bookmarked)}>
                        <Bookmark className={cn("w-5 h-5", bookmarked && "fill-yellow-400 text-yellow-500")} />
                    </Button>
                </div>
            </CardHeader>
            <CardContent>
                <div className="flex flex-wrap gap-2">
                    {allTags.slice(0, 5).map(tag => (
                        <Badge key={tag} variant="outline" className={cn("text-xs", getTagColor(tag))}>{tag}</Badge>
                    ))}
                    {allTags.length > 5 && <Badge variant="outline" className="text-xs">+{allTags.length - 5} more</Badge>}
                </div>
            </CardContent>
            <CardFooter className="bg-secondary/50 px-6 py-3 flex justify-between items-center text-sm text-muted-foreground">
                <div className="flex gap-4">
                    <div className="flex items-center gap-1.5">
                        <Tooltip>
                            <TooltipTrigger asChild>
                                <Button variant="ghost" size="xs" className="flex items-center gap-1.5" onClick={() => setUpvoted(!upvoted)}>
                                    <ArrowUp className={cn("w-4 h-4", upvoted && "text-primary")} />
                                    <span className={cn(upvoted && "text-primary font-bold")}>{issue.upvotes + (upvoted ? 1 : 0)}</span>
                                </Button>
                            </TooltipTrigger>
                            <TooltipContent>Upvotes</TooltipContent>
                        </Tooltip>
                    </div>
                     <Tooltip>
                        <TooltipTrigger className="flex items-center gap-1.5 cursor-default">
                            <Lightbulb className="w-4 h-4" />
                            <span>{issue.suggestions}</span>
                        </TooltipTrigger>
                        <TooltipContent>Suggestions</TooltipContent>
                    </Tooltip>
                     <Tooltip>
                        <TooltipTrigger className="flex items-center gap-1.5 cursor-default">
                            <MessageSquare className="w-4 h-4" />
                            <span>{issue.comments}</span>
                        </TooltipTrigger>
                        <TooltipContent>Comments</TooltipContent>
                    </Tooltip>
                </div>
                <div className="flex items-center gap-2">
                     <Link href={`/issues/${issue.id}`} passHref>
                        <Button variant="outline" size="sm">
                            More Info
                            <ExternalLink className="w-4 h-4 ml-2"/>
                        </Button>
                    </Link>
                </div>
            </CardFooter>
        </Card>
    </TooltipProvider>
    )
}
