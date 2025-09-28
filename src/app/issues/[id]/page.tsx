
'use client';

import { useState } from 'react';
import { useParams, notFound } from 'next/navigation'; // Use useParams hook
import Image from 'next/image';
import Link from 'next/link';
import { mockIssues, Issue } from '@/lib/mock-issues'; // IMPORT FROM CENTRALIZED FILE
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import {
    ArrowUp,
    Target,
    FileText,
    Database,
    MessageSquare,
    Lightbulb,
    Code2,
    Info,
    BookCopy, 
    Users
} from 'lucide-react';
import Markdown from 'react-markdown';
import { cn } from '@/lib/utils';

const getTagColor = (tag: string) => {
    // A simplified color mapping for display on the detail page
    switch (tag) {
        case 'Urgent': return 'bg-red-100 text-red-800';
        case 'High': return 'bg-orange-100 text-orange-800';
        case 'Medium': return 'bg-yellow-100 text-yellow-800';
        case 'Low': return 'bg-green-100 text-green-800';
        case 'Expert': return 'bg-purple-100 text-purple-800';
        case 'Intermediate': return 'bg-blue-100 text-blue-800';
        case 'Beginner Friendly': return 'bg-sky-100 text-sky-800';
        default: return 'bg-gray-100 text-gray-800';
    }
};

export default function IssueDetailPage() {
    const params = useParams(); // Use the hook to get params
    const [upvoted, setUpvoted] = useState(false);
    const [activeTab, setActiveTab] = useState('description');

    // Access id property safely
    const issueId = params?.id as string;
    const issue = mockIssues.find(p => p.id === issueId);

    if (!issue) {
        notFound();
    }

    const coverImage = PlaceHolderImages.find(img => img.id === issue.coverImageId);

    return (
        <div className="bg-background">
            <div className="container mx-auto px-4 md:px-6 py-8">
                {/* Header */}
                <div className="md:flex md:items-start md:justify-between">
                    <div className="flex-1 min-w-0">
                        <div className="flex items-center space-x-3 mb-2">
                            <Avatar>
                                <AvatarImage src="/images/org-logo.png" alt={issue.org} />
                                <AvatarFallback>{issue.org.charAt(0)}</AvatarFallback>
                            </Avatar>
                            <span className="text-sm text-muted-foreground">{issue.org} &middot; Updated {new Date(issue.postedAt).toLocaleDateString('en-US', { year: 'numeric', month: 'long' })}</span>
                        </div>
                        <h1 className="text-4xl font-extrabold tracking-tight font-headline mb-2">{issue.title}</h1>
                        <p className="text-lg text-muted-foreground">A community challenge to advance our understanding of AI.</p>
                    </div>
                    <div className="mt-4 md:mt-0 md:ml-6 flex-shrink-0 flex flex-col items-end space-y-2">
                         <div className="flex items-center space-x-2">
                            <Button variant="outline" size="lg" onClick={() => setUpvoted(!upvoted)} className={cn(upvoted && 'border-primary text-primary')}>
                                <ArrowUp className={cn("mr-2 h-5 w-5", upvoted && "fill-primary")} /> 
                                <span>{issue.upvotes + (upvoted ? 1 : 0)}</span>
                            </Button>
                            <Button variant="outline" size="lg" disabled><Code2 className="mr-2 h-5 w-5" /> Submissions</Button>
                            <Button size="lg"><Target className="mr-2 h-5 w-5"/> Claim Issue</Button>
                        </div>
                    </div>
                </div>

                {/* Cover Image */}
                {coverImage && 
                    <div className="my-8 rounded-xl overflow-hidden border aspect-video max-h-96 mx-auto">
                        <Image src={coverImage.imageUrl} alt={issue.title} width={1200} height={675} className="object-cover w-full h-full"/>
                    </div>
                }

                {/* Tabs */}
                 <div className="border-b mb-6">
                    <nav className="-mb-px flex space-x-6">
                        <TabButton name="Description" icon={Info} activeTab={activeTab} onClick={setActiveTab} value="description" count={null} />
                        <TabButton name="Submissions" icon={BookCopy} activeTab={activeTab} onClick={setActiveTab} value="submissions" count={42} />
                        <TabButton name="Suggestions" icon={Lightbulb} activeTab={activeTab} onClick={setActiveTab} value="suggestions" count={issue.suggestions} />
                        <TabButton name="Discussion" icon={MessageSquare} activeTab={activeTab} onClick={setActiveTab} value="discussion" count={issue.comments} />
                    </nav>
                </div>

                {/* Main Content */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    <div className="lg:col-span-2">
                        {activeTab === 'description' && (
                            <Card>
                                <CardHeader><CardTitle className='text-2xl'>About this Issue</CardTitle></CardHeader>
                                <CardContent className="prose prose-stone dark:prose-invert max-w-none">
                                    <Markdown>{issue.description}</Markdown>
                                </CardContent>
                            </Card>
                        )}
                         {['submissions', 'suggestions', 'discussion'].includes(activeTab) && (
                             <Card className='text-center py-20'>
                                <CardContent>
                                    <h3 className="text-2xl font-semibold">Coming Soon!</h3>
                                    <p className="text-muted-foreground mt-2">This section is under construction. Check back later for {activeTab}.</p>
                                </CardContent>
                            </Card>
                        )}

                        <div className="mt-8">
                            <h3 className="text-2xl font-bold mb-4">Datasets</h3>
                            {issue.datasets.length > 0 ? issue.datasets.map(d => (
                                <ResourceItem key={d.name} icon={<Database className='w-5 h-5 text-blue-500'/>} name={d.name} url={d.url} />
                            )) : <p className='text-muted-foreground'>No datasets associated with this issue.</p>}
                        </div>

                        <div className="mt-8">
                            <h3 className="text-2xl font-bold mb-4">Additional Files</h3>
                             {issue.files.length > 0 ? issue.files.map(f => (
                                <ResourceItem key={f.name} icon={<FileText className='w-5 h-5 text-green-500' />} name={f.name} url={f.url} />
                            )) : <p className='text-muted-foreground'>No additional files provided.</p>}
                        </div>
                    </div>

                    {/* Right Sidebar */}
                    <div className="space-y-6">
                        <Card>
                            <CardHeader><CardTitle>Details</CardTitle></CardHeader>
                            <CardContent className="space-y-3 text-sm">
                                <div className="flex justify-between"><span>Urgency</span> <Badge className={getTagColor(issue.tags.urgency)}>{issue.tags.urgency}</Badge></div>
                                <div className="flex justify-between"><span>Difficulty</span> <Badge className={getTagColor(issue.tags.difficulty)}>{issue.tags.difficulty}</Badge></div>
                                <div className="flex justify-between"><span>License</span> <span className='text-muted-foreground'>CC BY-SA 4.0</span></div>
                            </CardContent>
                        </Card>
                        <Card>
                             <CardHeader><CardTitle>Tags</CardTitle></CardHeader>
                             <CardContent className="flex flex-wrap gap-2">
                                {[...issue.tags.skills, ...issue.tags.topics].map(tag => (
                                    <Badge key={tag} variant="secondary">{tag}</Badge>
                                ))}
                            </CardContent>
                        </Card>
                         <Card>
                             <CardHeader><CardTitle>Contributors</CardTitle></CardHeader>
                             <CardContent className="flex items-center space-x-2">
                                 <Users className='w-5 h-5 text-muted-foreground'/>
                                <span className='text-sm text-muted-foreground'>Community effort</span>
                            </CardContent>
                        </Card>
                    </div>
                </div>
            </div>
        </div>
    );
}

const TabButton = ({ name, icon: Icon, activeTab, onClick, value, count }: any) => (
    <button 
        onClick={() => onClick(value)}
        className={cn(
            'flex items-center space-x-2 px-1 py-3 border-b-2 text-lg font-medium',
            activeTab === value ? 'border-primary text-primary' : 'border-transparent text-muted-foreground hover:text-foreground'
        )}
    >
        <Icon className="h-5 w-5" />
        <span>{name}</span>
        {count !== null && <Badge variant={activeTab === value ? 'default' : 'secondary'}>{count}</Badge>}
    </button>
)

const ResourceItem = ({ icon, name, url } : { icon: React.ReactNode, name: string, url: string }) => (
    <Link href={url} passHref>
         <div className="flex items-center p-3 -mx-3 rounded-lg hover:bg-secondary cursor-pointer">
            <div className='mr-3'>{icon}</div>
            <span className='text-base font-medium text-foreground hover:text-primary transition-colors'>{name}</span>
        </div>
    </Link>
)
