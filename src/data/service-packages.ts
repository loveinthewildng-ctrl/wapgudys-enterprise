export type ServicePackage = {
  name: string;
  price: string;
  period: string;
  description: string;
  features: string[];
};

export type ServicePackageCategory = {
  slug: string;
  category: string;
  intro: string;
  unit: string;
  packages: ServicePackage[];
};

export const servicePackageCategories: ServicePackageCategory[] = [
  {
    slug: "social-media-management",
    category: "Social Media Management",
    intro: "Consistent, strategic social media support for brands that want to build visibility, community and trust.",
    unit: "Monthly retainers",
    packages: [
      { name: "Presence", price: "₦120,000", period: "/ month", description: "For small businesses establishing a consistent online presence.", features: ["Management of up to 2 social platforms", "8 designed posts per month", "Monthly content calendar", "Caption writing and hashtag research", "Basic comment and message monitoring", "Monthly performance summary"] },
      { name: "Growth", price: "₦220,000", period: "/ month", description: "For growing brands ready for stronger content and audience engagement.", features: ["Management of up to 3 social platforms", "12 designed posts per month", "4 short-form videos or reels", "Stories and community engagement", "Monthly strategy and content calendar", "Monthly analytics report"] },
      { name: "Business Plus", price: "₦350,000", period: "/ month", description: "For active brands that need a fuller content and community programme.", features: ["Management of up to 4 social platforms", "16 designed posts per month", "8 short-form videos or reels", "Community management and moderation", "Campaign and promotional planning", "Monthly strategy review and report"] }
    ]
  },
  {
    slug: "website-design-development",
    category: "Website Design & Development",
    intro: "Responsive, professional websites that help customers understand your business and take action.",
    unit: "Project-based · one-time fees",
    packages: [
      { name: "Landing Page", price: "₦200,000", period: "one-time", description: "A focused single-page website for a service, campaign or product.", features: ["One responsive landing page", "Up to 6 content sections", "Contact or WhatsApp enquiry link", "Basic on-page SEO setup", "Mobile and tablet optimisation", "One revision round"] },
      { name: "Business Website", price: "₦400,000", period: "one-time", description: "A multi-page website for an established business or professional brand.", features: ["Up to 5 core pages", "Responsive desktop and mobile design", "Contact form and WhatsApp integration", "Basic SEO and analytics setup", "CMS or WordPress setup where suitable", "Two revision rounds"] },
      { name: "E-commerce Website", price: "₦700,000", period: "one-time", description: "An online store structured for product discovery and customer orders.", features: ["Online store setup", "Up to 30 initial product listings", "Product categories and search", "Payment gateway integration support", "Order and customer notification setup", "Admin handover and training"] }
    ]
  },
  {
    slug: "digital-marketing-paid-advertising",
    category: "Digital Marketing & Paid Advertising",
    intro: "Campaign planning and management across suitable digital advertising platforms to support reach, leads and sales.",
    unit: "Monthly management fees · advertising budget excluded",
    packages: [
      { name: "Campaign Starter", price: "₦80,000", period: "/ month", description: "For a focused campaign with a clear objective and modest scope.", features: ["One campaign objective", "One advertising platform", "Campaign setup and audience targeting", "Ad copy and creative direction", "Weekly optimisation checks", "End-of-campaign summary"] },
      { name: "Campaign Growth", price: "₦150,000", period: "/ month", description: "For businesses running ongoing campaigns and testing multiple audiences.", features: ["Up to 2 campaign objectives", "Up to 2 advertising platforms", "Audience and creative testing", "Conversion tracking guidance", "Weekly optimisation and monitoring", "Monthly performance report"] },
      { name: "Performance Partner", price: "₦250,000", period: "/ month", description: "For brands requiring coordinated campaigns and more active optimisation.", features: ["Multi-campaign planning and management", "Up to 3 advertising platforms", "Campaign funnel and retargeting plan", "Creative testing recommendations", "Regular optimisation reviews", "Detailed monthly performance review"] }
    ]
  },
  {
    slug: "branding-graphic-design",
    category: "Branding & Graphic Design",
    intro: "A coherent visual identity and practical design assets that help your business look credible and recognisable.",
    unit: "Project-based · one-time fees",
    packages: [
      { name: "Brand Essentials", price: "₦80,000", period: "one-time", description: "A clean starting identity for a new or early-stage business.", features: ["Primary logo concept", "Basic colour palette", "Typography selection", "Two social media design templates", "Final files for digital use", "Two revision rounds"] },
      { name: "Brand Identity", price: "₦160,000", period: "one-time", description: "A more complete identity system for a growing business.", features: ["Primary and secondary logo variations", "Colour and typography system", "Mini brand guideline document", "Five branded social media templates", "Business card design", "Three revision rounds"] },
      { name: "Complete Brand Suite", price: "₦300,000", period: "one-time", description: "A broader brand system with key business communication assets.", features: ["Full logo suite and brand identity", "Brand guideline document", "Up to 10 branded design templates", "Business stationery design", "Social media profile and cover assets", "Priority project coordination"] }
    ]
  },
  {
    slug: "content-creation-copywriting",
    category: "Content Creation & Copywriting",
    intro: "Useful, audience-aware content for social platforms, websites, campaigns and business communication.",
    unit: "Monthly packages",
    packages: [
      { name: "Content Basics", price: "₦90,000", period: "/ month", description: "For businesses that need a steady supply of clear, well-written content.", features: ["8 content pieces per month", "Caption and copywriting", "Content topic planning", "Basic creative direction", "One content revision per item", "Monthly delivery schedule"] },
      { name: "Content Builder", price: "₦180,000", period: "/ month", description: "For brands building a stronger and more varied content presence.", features: ["12 content pieces per month", "Up to 4 short-form video edits from supplied footage", "Captions and calls to action", "Monthly content plan", "Platform-specific content adaptation", "Performance-informed recommendations"] },
      { name: "Content Studio", price: "₦300,000", period: "/ month", description: "For brands that need a more complete content production workflow.", features: ["16 content pieces per month", "Up to 8 short-form video edits from supplied footage", "Campaign copy and promotional content", "Content themes and monthly calendar", "Website or email copy support", "Monthly content review"] }
    ]
  }
];
