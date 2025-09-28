'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import {
  BarChart,
  Bookmark,
  ChevronLeft,
  Clock,
  FilePlus2,
  GitMerge,
  Home,
  Menu,
  CheckCircle2,
  FileText,
  ArrowRight,
  Trophy,
  Heart,
  Users,
  Inbox,
  LineChart,
  ShieldCheck
} from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { cn } from '@/lib/utils';
import { useIsMobile } from '@/hooks/use-mobile';
import { Progress } from '@/components/ui/progress';
import { Textarea } from "@/components/ui/textarea"
import { Input } from "@/components/ui/input"
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip"

// MOCK DATA
const orgProfile = {
  name: 'AI for Good Foundation',
  stats: [
    { label: 'Active Issues', value: 12, icon: <Inbox className="w-5 h-5 text-blue-500" /> },
    { label: 'Pending Reviews', value: 3, icon: <Clock className="w-5 h-5 text-yellow-500" /> },
    { label: 'Submissions Approved', value: 78, icon: <CheckCircle2 className="w-5 h-5 text-green-500" /> },
  ],
  impact: [
      { area: 'Model Bias Reduction', value: '15%', description: 'Reduction in gender bias in our public health model.'},
      { area: 'Policy Briefs Authored', value: 5, description: 'Influential briefs on AI ethics submitted to regulators.'},
  ],
  contributorRating: 98,
};

const issuesToReview = [
  {
    id: 'SUB-001',
    issueId: 'ISSUE-012',
    title: 'Draft Policy Brief on AI in Criminal Justice',
    contributor: 'Dr. Sarah Chen',
    date: '2023-11-02',
  },
];

const approvedIssues = [
    { id: 'APP-001', issueId: 'ISSUE-008', title: 'Reviewed "Fairness in Hiring" Model for Bias', contributor: 'Dr. Sarah Chen', date: '2023-10-28' },
    { id: 'APP-002', issueId: 'ISSUE-005', title: 'Authored Report on AI\'s Impact on Social Cohesion', contributor: 'Alex Wolfe', date: '2023-10-22' },
];

// MAIN COMPONENT
export default function OrganizationDashboard() {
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
            <NavItem icon={FilePlus2} label="Submit Issue" view="submit" activeView={activeView} onClick={handleViewChange} isCollapsed={isCollapsed} />
            <NavItem icon={ShieldCheck} label="Review Issues" view="review" activeView={activeView} onClick={handleViewChange} isCollapsed={isCollapsed} />
            <NavItem icon={Trophy} label="Approved Issues" view="approved" activeView={activeView} onClick={handleViewChange} isCollapsed={isCollapsed} />
            <NavItem icon={BarChart} label="Analytics" view="analytics" activeView={activeView} onClick={handleViewChange} isCollapsed={isCollapsed} disabled />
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
    case 'submit':
      return <SubmitIssueView />;
    case 'review':
        return <ReviewIssuesView />;
    case 'approved':
        return <ApprovedIssuesView />;
    default:
      return <PlaceholderView view={activeView} />;
  }
};


// VIEWS
const HomeView = () => (
    <div className="space-y-8">
        <h1 className="text-3xl font-bold font-headline">{orgProfile.name}</h1>
        <div className="grid gap-6 md:grid-cols-3">
            {orgProfile.stats.map(stat => (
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

        <div className="grid gap-6 md:grid-cols-2">
             <Card>
                <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                        <Heart className="w-6 h-6 text-red-500" /> Contributor Satisfaction
                    </CardTitle>
                </CardHeader>
                <CardContent className="flex items-center gap-4">
                    <div className="w-full bg-muted rounded-full h-4">
                         <div className="bg-red-500 h-4 rounded-full" style={{width: `${orgProfile.contributorRating}%`}}></div>
                    </div>
                    <span className="text-lg font-bold">{orgProfile.contributorRating}%</span>
                </CardContent>
            </Card>
            <Card>
                <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                        <LineChart className="w-6 h-6 text-indigo-500"/> Real-World Impact
                    </CardTitle>
                </CardHeader>
                <CardContent className="space-y-2">
                    {orgProfile.impact.map(item => (
                        <div key={item.area}>
                            <p className="text-sm font-semibold">{item.area}: <span className="text-green-600 font-bold">{item.value}</span></p>
                            <p className="text-xs text-muted-foreground">{item.description}</p>
                        </div>
                    ))}
                </CardContent>
            </Card>
        </div>
    </div>
);

const SubmitIssueView = () => (
    <div className="space-y-6">
        <h2 className="text-2xl font-bold">Submit a New Issue</h2>
        <Card>
            <CardContent className="p-6 space-y-4">
                <div>
                    <label htmlFor="issue-title" className="block text-sm font-medium text-gray-700 mb-1">Issue Title</label>
                    <Input id="issue-title" placeholder="e.g., Assess Ethical Risks in a New Recommendation Algorithm" />
                </div>
                <div>
                    <label htmlFor="issue-desc" className="block text-sm font-medium text-gray-700 mb-1">Description</label>
                    <Textarea id="issue-desc" placeholder="Provide a detailed description of the task, the context, and what a successful submission looks like." rows={6} />
                </div>
                <div>
                    <label htmlFor="issue-tags" className="block text-sm font-medium text-gray-700 mb-1">Tags</label>
                    <Input id="issue-tags" placeholder="e.g., Ethics, Bias, Psychology, Policy (comma-separated)" />
                </div>
                 <div>
                    <label htmlFor="issue-files" className="block text-sm font-medium text-gray-700 mb-1">Attach Files</label>
                    <Input id="issue-files" type="file" className="file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-primary/10 file:text-primary hover:file:bg-primary/20"/>
                </div>
            </CardContent>
            <CardFooter className="flex justify-end">
                <Button>Submit Issue to Board</Button>
            </CardFooter>
        </Card>
    </div>
);

const ReviewIssuesView = () => (
    <div className="space-y-4">
        <h2 className="text-2xl font-bold">Review Submissions</h2>
        {issuesToReview.length > 0 ? (
             <div className="space-y-4">
                {issuesToReview.map(issue => (
                    <Card key={issue.id}>
                        <CardHeader>
                            <CardTitle>{issue.title}</CardTitle>
                            <CardDescription>Submission from {issue.contributor} on {new Date(issue.date).toLocaleDateString()}</CardDescription>
                        </CardHeader>
                        <CardFooter className="flex justify-end gap-2">
                            <Button variant="outline">Request Changes</Button>
                            <Button>Approve Submission</Button>
                        </CardFooter>
                    </Card>
                ))}
            </div>
        ) : (
            <p>No new submissions to review.</p>
        )}
    </div>
);

const ApprovedIssuesView = () => (
    <div className="space-y-4">
        <h2 className="text-2xl font-bold">Approved Submissions</h2>
         <div className="space-y-4">
            {approvedIssues.map(issue => (
                 <Card key={issue.id} className="border-l-4 border-green-500">
                    <CardHeader>
                        <div className="flex justify-between items-start">
                           <div>
                                <CardTitle className="text-lg">
                                   <Link href={`/issues/${issue.issueId}`} className="hover:text-primary transition-colors">
                                       {issue.title}
                                   </Link>
                               </CardTitle>
                               <CardDescription>by {issue.contributor} on {new Date(issue.date).toLocaleDateString()}</CardDescription>
                           </div>
                       </div>
                    </CardHeader>
                </Card>
            ))}
        </div>
    </div>
);

const PlaceholderView = ({ view } : any) => (
  <div className="text-center">
    <h1 className="text-2xl font-bold">{view.charAt(0).toUpperCase() + view.slice(1)}</h1>
    <p className="text-muted-foreground">This section is under construction.</p>
  </div>
);
