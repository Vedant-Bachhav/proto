
'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {
  BarChart,
  Bookmark,
  ChevronLeft,
  Clock,
  Compass,
  GitMerge,
  Home,
  Menu,
  PlusSquare,
  Settings,
  Star,
  TestTube2,
  Users,
  CheckCircle2,
  FileText,
  ArrowRight,
  Trophy,
  BrainCircuit,
  GraduationCap,
  Globe,
  Medal,
  Lightbulb
} from 'lucide-react';
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { cn } from '@/lib/utils';
import { useIsMobile } from '@/hooks/use-mobile';
import { Progress } from '@/components/ui/progress';
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip"

// MOCK DATA
const userProfile = {
  name: 'Dr. Sarah Chen',
  avatar: '/images/user-avatar.png',
  stats: [
    { label: 'Global Ranking', value: '1,234', icon: <Globe className="w-5 h-5 text-blue-500" /> },
    { label: 'Total Points', value: '15,890', icon: <Star className="w-5 h-5 text-yellow-500" /> },
    { label: 'Country Ranking', value: '142', icon: <Medal className="w-5 h-5 text-green-500" /> },
    { label: 'Issues Fixed', value: '28', icon: <CheckCircle2 className="w-5 h-5 text-purple-500" /> },
    { label: 'Issues Reported', value: '12', icon: <PlusSquare className="w-5 h-5 text-orange-500" /> },
    { label: 'Suggestions Given', value: '45', icon: <Lightbulb className="w-5 h-5 text-indigo-500" /> },
  ],
  skills: ['Cognitive Biases', 'Ethical Frameworks', 'Linguistic Analysis', 'Policy Review', 'Behavioral Psychology', 'Logic & Reasoning'],
  expertise: [
      { area: 'Ethical AI Auditing', description: 'Audited machine learning models for fairness, transparency, and accountability.'},
      { area: 'Bias Detection in Language Models', description: 'Identified and proposed mitigation strategies for cultural and cognitive biases in large language models.'},
  ]
};

const recentActivity = [
    { id: 'ACT-001', issueId: 'ISSUE-008', title: 'Reviewed "Fairness in Hiring" Model for Bias', org: 'AI For Good Foundation', date: '2023-10-28', status: 'Approved' },
    { id: 'ACT-002', issueId: 'ISSUE-005', title: 'Authored Report on AI\'s Impact on Social Cohesion', org: 'Humanity Centered AI', date: '2023-10-22', status: 'Approved' },
];

const myTasks = [
  {
    id: 'TASK-001',
    issueId: 'ISSUE-001',
    title: 'Analyze Philosophical Implications of AI Consciousness',
    status: 'In Progress',
    org: 'Institute for Digital Philosophy',
    lastUpdate: '3 hours ago',
    progress: 60,
    tags: ['Ethics', 'Philosophy', 'Consciousness'],
  },
  {
    id: 'TASK-002',
    issueId: 'ISSUE-012',
    title: 'Draft Policy Brief on AI in Criminal Justice',
    status: 'Pending Review',
    org: 'Center for Law & Technology',
    lastUpdate: '2 days ago',
    progress: 100,
    tags: ['Law', 'Policy', 'Social Justice'],
  },
];


// MAIN COMPONENT
export default function ContributorDashboard() {
  const [activeView, setActiveView] = useState('home');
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
            {!isCollapsed && <span className="font-semibold text-lg">Workspace</span>}
            {!isMobile && (
              <Button variant="ghost" size="icon" onClick={() => setIsCollapsed(!isCollapsed)}>
                <ChevronLeft className={cn("h-5 w-5", isCollapsed && "rotate-180")} />
              </Button>
            )}
          </div>
          <nav className="flex flex-col gap-1 px-4">
            <NavItem icon={Home} label="Home" view="home" activeView={activeView} onClick={handleViewChange} isCollapsed={isCollapsed} />
            <NavItem icon={Clock} label="Recent Activity" view="activity" activeView={activeView} onClick={handleViewChange} isCollapsed={isCollapsed} />
            <NavItem icon={GitMerge} label="My Tasks" view="tasks" activeView={activeView} onClick={handleViewChange} isCollapsed={isCollapsed} />
            <NavItem icon={PlusSquare} label="New Issue" href="/issues" isCollapsed={isCollapsed} />
            <NavItem icon={TestTube2} label="Find Issue" view="sandbox" activeView={activeView} onClick={handleViewChange} isCollapsed={isCollapsed} />
            <NavItem icon={BarChart} label="Contribution Analytics" view="analytics" activeView={activeView} onClick={handleViewChange} isCollapsed={isCollapsed} disabled />
          </nav>
          <div className="mt-auto p-4">
            <div className={cn("border-t pt-4", isCollapsed && "border-none")}>
              <NavItem icon={Bookmark} label="Bookmarked" view="bookmarks" activeView={activeView} onClick={handleViewChange} isCollapsed={isCollapsed} disabled />
            </div>
          </div>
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

// NAVIGATION ITEM
const NavItem = ({ icon: Icon, label, view, href, activeView, onClick, isCollapsed, disabled }: any) => {
    const isActive = activeView === view;
    const linkClasses = cn(
      "flex items-center gap-3 rounded-lg px-3 py-2 text-muted-foreground transition-all hover:text-primary",
      isCollapsed && "justify-center",
      isActive && "bg-muted text-primary",
      disabled && "opacity-50 cursor-not-allowed"
    );
  
    const content = (
      <TooltipProvider delayDuration={0}>
        <Tooltip>
          <TooltipTrigger asChild>
             <div className="flex items-center gap-3">
                <Icon className="h-5 w-5" />
                {!isCollapsed && <span className="truncate">{label}</span>}
            </div>
          </TooltipTrigger>
          {isCollapsed && <TooltipContent side="right"><p>{label}</p></TooltipContent>}
        </Tooltip>
      </TooltipProvider>
    );
  
    if (href && !disabled) {
      return <Link href={href} className={linkClasses}>{content}</Link>;
    }
  
    return <button onClick={() => !disabled && onClick(view)} className={linkClasses} disabled={disabled}>{content}</button>;
  };

// CONTENT AREA ROUTER
const ContentArea = ({ activeView }: any) => {
  switch (activeView) {
    case 'home':
      return <HomeView />;
    case 'activity':
      return <RecentActivityView />;
    case 'tasks':
      return <MyTasksView />;
    case 'sandbox':
      return <SandboxView />;
    default:
      return <PlaceholderView view={activeView} />;
  }
};


// VIEWS
const HomeView = () => (
    <div className="space-y-8">
        <h1 className="text-3xl font-bold font-headline">Welcome back, {userProfile.name}</h1>
        <div className="grid gap-4 md:grid-cols-3">
            {userProfile.stats.map(stat => (
                <Card key={stat.label}>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">{stat.label}</CardTitle>
                        {stat.icon}
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">{stat.value}</div>
                    </CardContent>
                </Card>
            ))}
        </div>

        <Card>
            <CardHeader>
                <CardTitle>Skills</CardTitle>
            </CardHeader>
            <CardContent className="flex flex-wrap gap-2">
                {userProfile.skills.map(skill => (
                    <Badge key={skill} variant="secondary" className="text-base">{skill}</Badge>
                ))}
            </CardContent>
        </Card>

        <Card>
            <CardHeader>
                <CardTitle>Areas of Expertise</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
                {userProfile.expertise.map(exp => (
                    <div key={exp.area} className="flex items-start gap-4">
                        <GraduationCap className="w-6 h-6 text-primary mt-1" />
                        <div>
                            <h3 className="font-semibold">{exp.area}</h3>
                            <p className="text-sm text-muted-foreground">{exp.description}</p>
                        </div>
                    </div>
                ))}
            </CardContent>
        </Card>
    </div>
);

const RecentActivityView = () => (
    <div className="space-y-4">
        <h2 className="text-2xl font-bold">Recent Activity</h2>
        <div className="space-y-4">
            {recentActivity.map(activity => (
                 <Card key={activity.id} className="hover:border-primary/50 transition-colors">
                    <CardHeader>
                        <div className="flex justify-between items-start">
                           <div>
                                <CardTitle className="text-lg">
                                   <Link href={`/issues/${activity.issueId}`} className="hover:text-primary transition-colors">
                                       {activity.title}
                                   </Link>
                               </CardTitle>
                               <CardDescription>from {activity.org}</CardDescription>
                           </div>
                            <Link href={`/issues/${activity.issueId}`} passHref>
                               <Button variant="ghost" size="icon">
                                   <ArrowRight className="w-5 h-5 text-muted-foreground"/>
                               </Button>
                            </Link>
                       </div>
                    </CardHeader>
                    <CardFooter className="flex justify-between items-center">
                        <Badge className="bg-green-100 text-green-700 hover:bg-green-100/80">
                            <CheckCircle2 className="w-4 h-4 mr-2"/> {activity.status}
                        </Badge>
                        <p className="text-sm text-muted-foreground">
                            Completed on {new Date(activity.date).toLocaleDateString()}
                        </p>
                    </CardFooter>
                </Card>
            ))}
        </div>
    </div>
);

const MyTasksView = () => (
    <div className="space-y-4">
        <h2 className="text-2xl font-bold">My Tasks</h2>
        {myTasks.length > 0 ? (
            <div className="space-y-4">
                {myTasks.map(task => <TaskCard key={task.id} task={task} />)}
            </div>
        ) : (
            <Card>
                <CardHeader>
                    <CardTitle>You're All Caught Up!</CardTitle>
                    <CardDescription>You have no active tasks. Claim an issue to get started.</CardDescription>
                </CardHeader>
                <CardContent>
                    <Button asChild>
                        <Link href="/issues">
                            <TestTube2 className="mr-2 h-4 w-4" /> Find Your First Issue
                        </Link>
                    </Button>
                </CardContent>
            </Card>
        )}
    </div>
);

const SandboxView = () => (
    <div className="text-center flex flex-col items-center justify-center h-full">
      <div className="p-8 rounded-lg max-w-2xl mx-auto">
        <TestTube2 className="w-16 h-16 mx-auto text-primary"/>
        <h1 className="text-4xl font-bold font-headline mt-6">AI Model Sandbox</h1>
        <p className="text-lg text-muted-foreground mt-3">An integrated environment for testing AI models, reviewing datasets, and providing feedback.</p>
        <Badge variant="outline" className="mt-6 text-base py-1 px-4">Coming Soon</Badge>
      </div>
    </div>
);

const PlaceholderView = ({ view }: any) => (
  <div className="text-center">
    <h1 className="text-2xl font-bold">{view.charAt(0).toUpperCase() + view.slice(1)}</h1>
    <p className="text-muted-foreground">This section is under construction.</p>
  </div>
);


// SUB-COMPONENTS
const TaskCard = ({ task }: any) => {
    const statusConfig = {
        'In Progress': { color: 'text-blue-500', bgColor: 'bg-blue-500/10', icon: <GitMerge className="w-4 h-4"/> },
        'Pending Review': { color: 'text-yellow-500', bgColor: 'bg-yellow-500/10', icon: <Clock className="w-4 h-4"/> },
    }[task.status] || { color: 'text-gray-500', bgColor: 'bg-gray-500/10', icon: <FileText className="w-4 h-4"/> };

    return (
        <Card className="hover:border-primary/50 transition-colors">
            <CardHeader>
                 <div className="flex justify-between items-start">
                    <div>
                         <CardTitle className="text-lg">
                            <Link href={`/issues/${task.issueId}`} className="hover:text-primary transition-colors">
                                {task.title}
                            </Link>
                        </CardTitle>
                        <CardDescription>from {task.org}</CardDescription>
                    </div>
                     <Link href={`/issues/${task.issueId}`} passHref>
                        <Button variant="ghost" size="icon">
                            <ArrowRight className="w-5 h-5 text-muted-foreground"/>
                        </Button>
                     </Link>
                </div>
            </CardHeader>
            <CardContent className="space-y-3">
                <div className="flex justify-between items-center">
                    <div className={cn("flex items-center gap-2 text-sm font-medium py-1 px-3 rounded-full", statusConfig.bgColor, statusConfig.color)}>
                        {statusConfig.icon}
                        <span>{task.status}</span>
                    </div>
                    <p className="text-sm text-muted-foreground">Last update: {task.lastUpdate}</p>
                </div>
                <div>
                    <Progress value={task.progress} className="h-2" />
                    <p className="text-xs text-muted-foreground mt-1.5 text-right">{task.progress}% complete</p>
                </div>
            </CardContent>
            <CardFooter>
                <div className="flex flex-wrap gap-2">
                    {task.tags.map((tag : string) => (
                        <Badge key={tag} variant="secondary">{tag}</Badge>
                    ))}
                </div>
            </CardFooter>
        </Card>
    );
}
