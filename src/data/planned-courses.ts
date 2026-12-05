export type PlannedCourse = {
  slug: string;
  number: string;
  title: string;
  short: string;
  level: string;
  duration: string;
  selfPacedPrice: string;
  guidedPrice: string;
  intro: string;
  audience: string;
  outcomes: string[];
  modules: string[];
  exercise: string;
  output: string;
  image: string;
};

export const plannedCourses: PlannedCourse[] = [
  {
    slug: "artificial-intelligence-foundations", number: "01", title: "Artificial Intelligence Foundations",
    short: "Understand AI clearly and learn where it can make everyday work and business more effective.",
    level: "Beginner", duration: "2–3 weeks", selfPacedPrice: "₦19,500", guidedPrice: "₦45,000",
    intro: "A practical introduction to artificial intelligence for people who want to understand the tools, use them responsibly and identify real tasks AI can help them complete. No technical background or coding experience is required.",
    audience: "Beginners, professionals, students, entrepreneurs and small-business owners curious about using AI productively.",
    outcomes: ["Understand core AI concepts without technical jargon", "Choose useful AI tools for common work and business tasks", "Write clearer prompts and improve the quality of AI outputs", "Recognise limitations, privacy concerns and responsible-use principles", "Create a personal AI workflow for recurring tasks"],
    modules: ["What AI is and what it is not", "Generative AI, chatbots and everyday AI tools", "Prompting fundamentals and iterative improvement", "Research, planning and productivity workflows", "Accuracy, privacy, bias and responsible use", "Your practical AI action plan"],
    exercise: "Use an AI assistant to turn a rough business idea into a one-page concept note, then review the output for accuracy, tone and missing information.",
    output: "A personal AI-use guide and a set of tested prompts for everyday tasks.",
    image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=1400&q=85"
  },
  {
    slug: "ai-assisted-content-creation", number: "02", title: "AI-Assisted Content Creation",
    short: "Plan, draft and repurpose useful content with AI while keeping your own voice and judgement.",
    level: "Beginner to intermediate", duration: "2–3 weeks", selfPacedPrice: "₦14,500", guidedPrice: "₦35,000",
    intro: "Learn a repeatable content workflow that combines human creativity with AI assistance. Move from audience research and ideas to drafts, captions, content calendars and platform-ready variations without relying on generic, unedited AI output.",
    audience: "Content creators, social media managers, entrepreneurs, freelancers and small teams responsible for online communication.",
    outcomes: ["Generate and refine content ideas around a clear audience", "Build practical prompts for captions, scripts and articles", "Create a manageable weekly content calendar", "Repurpose one idea into multiple content formats", "Edit AI drafts for accuracy, originality and brand voice"],
    modules: ["Audience, goals and content pillars", "Prompt frameworks for ideation and drafting", "Captions, short-form video scripts and articles", "Content calendars and repurposing systems", "Editing, fact-checking and brand voice", "Build a sample content campaign"],
    exercise: "Turn one product or service brief into a week of content, including three captions, one short-video script and a simple posting schedule.",
    output: "A sample seven-day content plan and reusable prompt library.",
    image: "https://images.unsplash.com/photo-1492619375914-88005aa9e8fb?auto=format&fit=crop&w=1400&q=85"
  },
  {
    slug: "automated-digital-business-systems", number: "03", title: "Automated Digital Business Systems",
    short: "Map repetitive business tasks and connect simple digital tools into more organised workflows.",
    level: "Intermediate", duration: "3–4 weeks", selfPacedPrice: "₦29,500", guidedPrice: "₦65,000",
    intro: "Explore how small businesses can organise enquiries, customer follow-up, lead capture and routine administration with accessible digital tools. The focus is on practical workflow design, not complex software engineering.",
    audience: "Small-business owners, virtual assistants, operations coordinators, freelancers and aspiring digital service providers.",
    outcomes: ["Identify repetitive tasks worth simplifying", "Map a workflow from enquiry to follow-up", "Understand forms, spreadsheets, email and automation triggers", "Reduce missed enquiries and inconsistent follow-up", "Document a process that can be improved as the business grows"],
    modules: ["Business process mapping and workflow thinking", "Digital forms and structured data capture", "Spreadsheets as simple operating systems", "Email notifications and follow-up sequences", "No-code automation concepts and tool selection", "Build and test a sample business workflow"],
    exercise: "Design an enquiry workflow that captures a prospective customer's details, records the request in a tracker and prepares a follow-up reminder.",
    output: "A documented workflow map and a working prototype plan using accessible tools.",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1400&q=85"
  },
  {
    slug: "digital-marketing-essentials", number: "04", title: "Digital Marketing Essentials",
    short: "Build a practical foundation in online audiences, content, campaigns and performance measurement.",
    level: "Beginner", duration: "3–4 weeks", selfPacedPrice: "₦24,500", guidedPrice: "₦55,000",
    intro: "A structured introduction to digital marketing for people who need to promote a business, product, service or personal brand. Learn how channels work together and how to plan activity around measurable objectives rather than posting without a strategy.",
    audience: "Entrepreneurs, business owners, aspiring digital marketers, freelancers and communications professionals.",
    outcomes: ["Define a target audience and a clear marketing objective", "Choose suitable channels for different business goals", "Plan content around customer needs and buying stages", "Understand paid advertising fundamentals and campaign structure", "Read basic performance metrics and improve activity"],
    modules: ["Digital marketing landscape and customer journeys", "Audience research and positioning", "Content strategy and channel selection", "Search, social media and paid advertising basics", "Campaign planning, budgets and measurement", "Create a 30-day marketing plan"],
    exercise: "Prepare a 30-day launch plan for a small business, including audience, objective, channel mix, content themes and success measures.",
    output: "A practical 30-day digital marketing plan and campaign brief.",
    image: "https://images.unsplash.com/photo-1432888622747-4eb9a8efeb07?auto=format&fit=crop&w=1400&q=85"
  },
  {
    slug: "online-entrepreneurship", number: "05", title: "Online Entrepreneurship",
    short: "Turn an idea into a clearer digital offer, customer journey and simple online business model.",
    level: "Beginner", duration: "2–3 weeks", selfPacedPrice: "₦19,500", guidedPrice: "₦45,000",
    intro: "Learn the foundations of starting and organising a small online business. This learning path helps you test an idea, understand customers, shape an offer and plan the basic digital operations needed to begin responsibly.",
    audience: "Aspiring entrepreneurs, side-hustlers, creators, students and small-business owners exploring online revenue models.",
    outcomes: ["Evaluate an idea against a real customer need", "Define a simple offer and value proposition", "Explore digital product, service and e-commerce models", "Plan basic customer acquisition and fulfilment", "Understand costs, pricing and early-stage validation"],
    modules: ["Finding and validating a business idea", "Customer problems and value propositions", "Choosing a suitable online business model", "Offer design, pricing and basic cost planning", "Digital presence, sales and customer service", "Build a simple launch roadmap"],
    exercise: "Create a one-page business model canvas for a digital service or product, including customer, offer, channels, costs and revenue assumptions.",
    output: "A one-page business model and a 30-day validation roadmap.",
    image: "https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=1400&q=85"
  },
  {
    slug: "faceless-content-creation", number: "06", title: "Faceless Content Creation",
    short: "Develop a repeatable content format and production workflow without appearing on camera.",
    level: "Beginner", duration: "2–3 weeks", selfPacedPrice: "₦24,500", guidedPrice: "₦55,000",
    intro: "Learn how to plan and produce audience-focused content formats where the creator does not need to appear on camera. Explore scripting, voice options, visuals, editing structure and publishing consistency while respecting copyright and platform rules.",
    audience: "New creators, niche-page operators, digital entrepreneurs and people who prefer not to appear on camera.",
    outcomes: ["Choose a focused niche and recognisable content format", "Research topics and write concise scripts", "Plan visuals, narration and editing sequences", "Create a repeatable production checklist", "Understand copyright, originality and platform policies"],
    modules: ["Niche selection and audience promise", "Research and short-form storytelling", "Scriptwriting and voiceover options", "Visual sourcing and copyright-safe assets", "Editing structure, captions and publishing", "Build a batch-production workflow"],
    exercise: "Outline a 45-second educational video with a hook, three key points, suggested visuals, narration and a closing action.",
    output: "Three short-video concepts and a repeatable production template.",
    image: "https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?auto=format&fit=crop&w=1400&q=85"
  },
  {
    slug: "digital-brand-development", number: "07", title: "Digital Brand Development",
    short: "Shape a consistent online identity, message and content presence for a business or personal brand.",
    level: "Beginner to intermediate", duration: "2–3 weeks", selfPacedPrice: "₦19,500", guidedPrice: "₦45,000",
    intro: "Build the foundations of a credible digital brand. Learn how positioning, audience, messaging, visual consistency and platform presentation work together to make a brand easier to recognise and understand.",
    audience: "Founders, freelancers, creators, consultants and small businesses building or refreshing a digital presence.",
    outcomes: ["Clarify brand purpose, audience and positioning", "Develop a consistent tone of voice and key messages", "Create a practical visual direction and content pillars", "Improve profile and platform presentation", "Build a simple brand communication guide"],
    modules: ["Brand foundations and positioning", "Audience, differentiation and value proposition", "Brand voice, messaging and storytelling", "Visual identity basics and consistency", "Profile optimisation and content pillars", "Create a compact digital brand guide"],
    exercise: "Audit a sample business profile and produce an improved bio, positioning statement, three content pillars and a visual direction board.",
    output: "A compact digital brand guide and a profile optimisation checklist.",
    image: "https://images.unsplash.com/photo-1558655146-d09347e92766?auto=format&fit=crop&w=1400&q=85"
  }
];
