
export interface Issue {
  id: string;
  title: string;
  org: string;
  upvotes: number;
  comments: number;
  suggestions: number;
  postedAt: string;
  coverImageId: number;
  description: string;
  datasets: { name: string; url: string }[];
  files: { name: string; url: string }[];
  tags: {
    urgency: 'Urgent' | 'High' | 'Medium' | 'Low';
    difficulty: 'Expert' | 'Intermediate' | 'Beginner Friendly';
    topics: string[];
    skills: string[];
  };
}

export const mockIssues: Issue[] = [
    {
        id: 'ISSUE-001',
        title: 'Assess the Ethical Implications of Autonomous Decision-Making',
        org: 'Institute for Digital Philosophy',
        upvotes: 15,
        comments: 4,
        suggestions: 8,
        postedAt: '2023-11-01T10:00:00Z',
        coverImageId: 1,
        description: `### The Challenge\n\nAs AI systems become more autonomous, their capacity for independent decision-making raises profound ethical questions. This task requires a deep philosophical analysis of the implications of machine autonomy. Contributors are asked to explore frameworks for ensuring that autonomous systems operate in a manner that is safe, ethical, and aligned with human values.\n\n### Core Questions\n\n- What does it mean for a machine to make an ethical decision?\n- How can we embed human values like fairness, accountability, and transparency into autonomous systems?\n- Who is morally responsible for the actions of an autonomous agent? The programmer, the user, the manufacturer, or the agent itself?\n\n### Expected Submission\n\nA well-reasoned paper (3,000-5,000 words) that explores these questions, drawing on established ethical theories (e.g., deontology, consequentialism, virtue ethics) and applying them to the context of AI.`,
        datasets: [],
        files: [{ name: 'Reading List: Philosophy of AI', url: '#' }],
        tags: {
            urgency: 'High',
            difficulty: 'Intermediate',
            topics: ['AI Ethics', 'Philosophy'],
            skills: ['Ethical Analysis', 'Logic & Reasoning'],
        },
    },
    {
        id: 'ISSUE-002',
        title: 'Analyze Fairness in AI-Powered University Admissions',
        org: 'Center for Law & Technology',
        upvotes: 28,
        comments: 12,
        suggestions: 5,
        postedAt: '2023-10-28T14:30:00Z',
        coverImageId: 2,
        description: `### The Challenge\n\nUniversities are increasingly using AI to screen and select applicants. This creates a risk that algorithmic bias could perpetuate or even amplify existing social inequalities. This issue calls for a comprehensive analysis of a hypothetical AI admissions model to identify potential sources of bias.\n\n### Core Questions\n\n- How can historical data used to train admissions models introduce bias against underrepresented groups?\n- What statistical metrics can be used to measure fairness in an algorithmic context?\n- What legal and policy frameworks are needed to ensure accountability and transparency in AI-driven admissions?\n\n### Expected Submission\n\nA detailed audit report identifying potential biases in the provided (hypothetical) dataset and model description. The report should propose specific mitigation strategies and recommendations for a more equitable system.`,
        datasets: [{ name: 'Hypothetical Student Admissions Data', url: '#' }],
        files: [{ name: 'Model Description & Parameters', url: '#' }],
        tags: {
            urgency: 'Urgent',
            difficulty: 'Intermediate',
            topics: ['Social Justice', 'Education Policy'],
            skills: ['Policy Analysis', 'Fairness Auditing'],
        },
    },
    {
        id: 'ISSUE-003',
        title: 'Investigate Psychological Effects of Social Media Algorithms',
        org: 'Humanity Centered AI',
        upvotes: 45,
        comments: 25,
        suggestions: 12,
        postedAt: '2023-10-25T09:00:00Z',
        coverImageId: 3,
        description: `### The Challenge\n\nRecommendation algorithms on social media platforms are designed to maximize engagement, but they can have unintended psychological consequences, from addiction to the spread of misinformation. We are seeking a thorough investigation into these effects from a cognitive and behavioral science perspective.\n\n### Core Questions\n\n- What cognitive biases do social media algorithms exploit to keep users engaged?\n- Is there a correlation between algorithm-driven content consumption and increased anxiety or depression?\n- What design changes could platforms implement to promote healthier online behavior?\n\n### Expected Submission\n\nA literature review summarizing the current state of research on this topic, combined with a proposal for a new study. The proposal should outline a methodology for measuring the psychological impact of specific algorithmic features.`,
        datasets: [],
        files: [{ name: 'Anonymized Engagement Data Patterns', url: '#' }],
        tags: {
            urgency: 'High',
            difficulty: 'Expert',
            topics: ['Cognitive Science', 'Mental Health'],
            skills: ['Behavioral Psychology', 'Data Analysis'],
        },
    },
     {
        id: 'ISSUE-004',
        title: 'Draft a Governance Framework for Generative AI',
        org: 'AI For Good Foundation',
        upvotes: 32,
        comments: 18,
        suggestions: 9,
        postedAt: '2023-10-22T11:00:00Z',
        coverImageId: 4,
        description: `### The Challenge\n\nGenerative AI technologies are developing at a rapid pace, outpacing the legal and ethical frameworks needed to govern them. This task is to create a comprehensive governance document that organizations can adapt to ensure the responsible development and deployment of generative AI.\n\n### Core Questions\n\n- What principles should guide the development of generative AI (e.g., transparency, non-maleficence, human oversight)?\n- How can organizations mitigate risks related to misinformation, intellectual property, and privacy?\n- What does a practical, tiered-risk approach to governing different types of generative AI applications look like?\n\n### Expected Submission\n\nA model governance framework document that includes a set of principles, risk assessment checklists, and actionable policy recommendations for organizations.`,
        datasets: [],
        files: [{ name: 'Case Studies: Generative AI Incidents', url: '#' }],
        tags: {
            urgency: 'Medium',
            difficulty: 'Expert',
            topics: ['AI Policy', 'Law'],
            skills: ['Legal Writing', 'Policy Formulation'],
        },
    },
    {
        id: 'ISSUE-005',
        title: 'Define \'Meaningful Human Control\' in Autonomous Systems',
        org: 'Institute for Digital Philosophy',
        upvotes: 12,
        comments: 3,
        suggestions: 6,
        postedAt: '2023-10-20T17:00:00Z',
        coverImageId: 5,
        description: `### The Challenge\n\nThe concept of \"Meaningful Human Control\" is central to the safe and ethical operation of autonomous systems, particularly in high-stakes domains like defense and medicine. However, its definition remains ambiguous. This task requires a rigorous conceptual analysis to provide a clear and operationalizable definition.\n\n### Core Questions\n\n- What are the necessary and sufficient conditions for a human to be in \"meaningful control\" of an AI system?\n- How does the level of control required change based on the system\'s capabilities and the context of its use?\n- Can we develop a taxonomy of control levels?\n\n### Expected Submission\n\nA philosophical paper that presents a clear definition of \"Meaningful Human Control,\" defends it against counterarguments, and provides examples of its application in different scenarios.`,
        datasets: [],
        files: [],
        tags: {
            urgency: 'Low',
            difficulty: 'Beginner Friendly',
            topics: ['Philosophy', 'Control Systems'],
            skills: ['Conceptual Analysis'],
        },
    },
];
