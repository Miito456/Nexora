export interface User {
  id: number;
  name: string;
  email: string;
  role: "Admin" | "Editor" | "Viewer";
  status: "Active" | "Away" | "Offline";
  last: string;
  hue: number;
  deals: number;
  projects: number;
}

export const USERS: User[] = [
  { id: 0, name: "Charles Leclerc", email: "charles@nexora.io", role: "Admin", status: "Active", last: "2 min ago", hue: 4, deals: 12, projects: 5 },
  { id: 1, name: "Mitchell Kent", email: "mitchell@nexora.io", role: "Admin", status: "Active", last: "8 min ago", hue: 210, deals: 9, projects: 4 },
  { id: 2, name: "Lucien Kriegel", email: "lucien@klaro.com", role: "Editor", status: "Active", last: "21 min ago", hue: 32, deals: 7, projects: 3 },
  { id: 3, name: "Elena Petrova", email: "elena@synthflow.ai", role: "Editor", status: "Away", last: "1 h ago", hue: 300, deals: 5, projects: 6 },
  { id: 4, name: "Marcus Lee", email: "marcus@shook.co", role: "Viewer", status: "Active", last: "1 h ago", hue: 160, deals: 2, projects: 1 },
  { id: 5, name: "Sofia Romero", email: "sofia@strise.com", role: "Editor", status: "Active", last: "3 h ago", hue: 340, deals: 11, projects: 4 },
  { id: 6, name: "Daniel Hoffmann", email: "daniel@zero.dev", role: "Viewer", status: "Offline", last: "Yesterday", hue: 90, deals: 1, projects: 2 },
  { id: 7, name: "Ryan Patel", email: "ryan@faculty.ai", role: "Editor", status: "Active", last: "Yesterday", hue: 260, deals: 6, projects: 3 },
  { id: 8, name: "Aiko Tanaka", email: "aiko@shuttle.cloud", role: "Admin", status: "Away", last: "2 days ago", hue: 120, deals: 14, projects: 7 },
  { id: 9, name: "Noah Williams", email: "noah@dmpsych.org", role: "Viewer", status: "Offline", last: "3 days ago", hue: 50, deals: 0, projects: 1 },
  { id: 10, name: "Lena Rodriguez", email: "lena@growthlab.io", role: "Editor", status: "Active", last: "4 days ago", hue: 15, deals: 8, projects: 2 },
  { id: 11, name: "Ethan Parker", email: "ethan@saasly.com", role: "Viewer", status: "Active", last: "1 week ago", hue: 190, deals: 3, projects: 1 },
];

export interface Testimonial {
  name: string;
  role: string;
  hue: number;
  quote: string;
}

export const TESTIMONIALS: Testimonial[] = [
  { name: "Adam Mark", role: "Project Manager at Klaro", hue: 28, quote: "We finally have one place to manage our entire team. From user access and roles to projects and activity, everything is visible and easy to control. It has made managing our growing team significantly simpler." },
  { name: "Lucien Kriegel", role: "Project Manager at Klaro", hue: 32, quote: "Managing user permissions used to be a constant headache. Now we can add members, assign roles and update access in seconds — and nobody waits on IT anymore." },
  { name: "Ethan Parker", role: "Product Manager, SaaS Startup", hue: 190, quote: "The activity overview gives our team exactly the visibility we needed without adding more complexity to the workflow. It just feels calm." },
  { name: "Lena Rodriguez", role: "Growth Lead, SaaS company", hue: 15, quote: "We have much better visibility into who is working on what. It keeps our projects organized and our team accountable — every single week." },
  { name: "Marcus Lee", role: "Head of Product", hue: 160, quote: "Adding new team members and setting their permissions now takes minutes instead of hours. It's become part of our everyday workflow." },
  { name: "Daniel Hoffmann", role: "Design Operator", hue: 90, quote: "The dashboard gives us a clear picture of users, projects and account activity without switching between different tools." },
  { name: "Ryan Patel", role: "SaaS Founder", hue: 260, quote: "Simple to use, easy to scale and it actually saves us time. It took over most of our day-to-day administration." },
];

export interface Deal {
  id: string;
  title: string;
  client: string;
  value: number;
  progress: number;
  userId: number;
}

export const INITIAL_DEALS: Record<string, Deal[]> = {
  Lead: [
    { id: "d1", title: "Acme rebrand", client: "Acme Inc.", value: 12400, progress: 20, userId: 2 },
    { id: "d2", title: "Onboarding suite", client: "Strise", value: 8600, progress: 15, userId: 5 },
    { id: "d3", title: "Analytics add-on", client: "Faculty", value: 4200, progress: 30, userId: 7 },
  ],
  "In progress": [
    { id: "d4", title: "Enterprise rollout", client: "Synthflow", value: 48000, progress: 60, userId: 0 },
    { id: "d5", title: "SSO integration", client: "Zero", value: 15500, progress: 72, userId: 1 },
  ],
  Won: [
    { id: "d6", title: "Annual renewal", client: "Shook", value: 22000, progress: 100, userId: 8 },
    { id: "d7", title: "Team expansion", client: "Shuttle Cloud", value: 9800, progress: 100, userId: 3 },
  ],
};

export const INITIAL_PERMISSIONS = [
  { name: "View dashboard", a: true, e: true, v: true },
  { name: "Invite members", a: true, e: true, v: false },
  { name: "Edit projects", a: true, e: true, v: false },
  { name: "Manage billing", a: true, e: false, v: false },
  { name: "Export data", a: true, e: false, v: false },
  { name: "Delete workspace", a: true, e: false, v: false },
];
