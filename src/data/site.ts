export const company = {
  name: "Wapgudys Enterprise",
  tagline: "Connecting Commerce, Creativity and Digital Possibilities.",
  description: "A Nigerian-owned commercial enterprise connecting digital services, commerce, learning and distribution.",
  email: "wapgudysenterprise@gmail.com",
  phone: "+234 808 747 8623",
  whatsapp: "2348087478623",
  location: "Federal Capital Territory, Abuja, Nigeria"
};

export const divisions = [
  {
    number: "01",
    slug: "digital-services",
    title: "Digital Services",
    label: "Strategy, creativity & technology",
    description: "Digital growth, creative production and technology solutions for individuals, entrepreneurs and organisations.",
    image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1800&q=88",
    details: ["Social media management", "Digital marketing and advertising", "Graphic design and visual communication", "Branding and creative services", "Content creation and copywriting", "Website design and development", "WordPress and CMS solutions", "Digital consultancy"]
  },
  {
    number: "02",
    slug: "general-merchandise",
    title: "General Merchandise",
    label: "Everyday, lifestyle & business goods",
    description: "A broad commercial category focused on practical consumer, lifestyle and business products.",
    image: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=1800&q=88",
    details: ["Household and everyday consumer goods", "Lifestyle and utility products", "Office and business supplies", "Technology accessories", "Other commercially viable merchandise"]
  },
  {
    number: "03",
    slug: "ecommerce",
    title: "Online Retail & E-commerce",
    label: "Digital storefronts & customer experience",
    description: "Digital retail channels designed to support product discovery, customer engagement, sales and order fulfilment.",
    image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=1800&q=88",
    details: ["Online storefront management", "Product listings and discovery", "Digital payment channel coordination", "Order processing", "Customer support", "Delivery coordination"]
  },
  {
    number: "04",
    slug: "digital-learning",
    title: "Digital Products & AI Training",
    label: "Skills for a changing digital economy",
    description: "Digital educational resources and technology-focused learning products for modern creators, professionals and entrepreneurs.",
    image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1800&q=88",
    details: ["Artificial intelligence education", "AI-assisted content creation", "Automated digital business systems", "Digital marketing education", "Online entrepreneurship", "Faceless content creation", "Digital brand development"]
  },
  {
    number: "05",
    slug: "wholesale-distribution",
    title: "Wholesale & Distribution",
    label: "Sourcing, supply & distribution",
    description: "Procurement, bulk supply and distribution opportunities serving retail customers and business buyers.",
    image: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1800&q=88",
    details: ["Product procurement", "Wholesale merchandise", "Bulk purchasing", "Supplier relationships", "Product distribution", "Retail and business supply"]
  }
] as const;

export const featuredServices = [
  { title: "Digital Marketing", text: "Campaign planning, paid promotion and online visibility support.", category: "Growth" },
  { title: "Social Media Management", text: "Account management, content planning and community support.", category: "Management" },
  { title: "Branding & Graphic Design", text: "Visual identity, brand assets and clear communication.", category: "Creative" },
  { title: "Website Design & Development", text: "Professional business websites and practical digital experiences.", category: "Technology" }
] as const;

export const learningTracks = [
  { title: "Artificial Intelligence", text: "Understand AI tools and practical applications for work and business.", status: "Learning pathway" },
  { title: "AI Content Creation", text: "Build useful content workflows with human judgement at the centre.", status: "Learning pathway" },
  { title: "Digital Marketing", text: "Learn audience research, channel strategy and campaign measurement.", status: "Learning pathway" },
  { title: "Online Entrepreneurship", text: "Shape a business idea, customer offer and simple launch plan.", status: "Learning pathway" },
  { title: "Faceless Content Creation", text: "Develop repeatable content formats without appearing on camera.", status: "Learning pathway" },
  { title: "Digital Brand Development", text: "Create a consistent message and recognisable digital presence.", status: "Learning pathway" }
] as const;

export const wholesaleCategories = [
  { title: "Yam & Tubers", image: "https://images.unsplash.com/photo-1590165482129-1b8b27698780?auto=format&fit=crop&w=1000&q=85", text: "Sourcing enquiries for staple tubers and bulk buyers." },
  { title: "Potatoes", image: "https://images.unsplash.com/photo-1518977676601-b53f82aba655?auto=format&fit=crop&w=1000&q=85", text: "Supply enquiries for retail and food-service requirements." },
  { title: "Rice & Grains", image: "https://images.unsplash.com/photo-1586201375761-83865001e31c?auto=format&fit=crop&w=1000&q=85", text: "Bulk sourcing and wholesale enquiries." },
  { title: "Eggs", image: "https://images.unsplash.com/photo-1506976785307-8732e854ad03?auto=format&fit=crop&w=1000&q=85", text: "Table egg supply enquiries for trade buyers." },
  { title: "Chicken & Poultry", image: "https://images.unsplash.com/photo-1587593810167-a84920ea0781?auto=format&fit=crop&w=1000&q=85", text: "Poultry sourcing and supply enquiries." },
  { title: "General Merchandise", image: "https://images.unsplash.com/photo-1472851294608-062f824d29cc?auto=format&fit=crop&w=1000&q=85", text: "Commercial products for business and retail buyers." }
] as const;
