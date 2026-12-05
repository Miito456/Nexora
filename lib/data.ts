export interface User {
  id: number;
  name: string;
  email: string;
  role: "Admin" | "Editor" | "Viewer";
  status: "Active" | "Away" | "Offline";
  last: string;
  tone: string;
  deals: number;
  projects: number;
}

export const USERS: User[] = [
  { id: 0, name: "Charles Leclerc", email: "charles@nexora.io", role: "Admin", status: "Active", last: "2 min ago", tone: "#3d2d22", deals: 12, projects: 5 },
  { id: 1, name: "Mitchell Kent", email: "mitchell@nexora.io", role: "Admin", status: "Active", last: "8 min ago", tone: "#2d2a26", deals: 9, projects: 4 },
  { id: 2, name: "Lucien Kriegel", email: "lucien@klaro.com", role: "Editor", status: "Active", last: "21 min ago", tone: "#4a3425", deals: 7, projects: 3 },
  { id: 3, name: "Elena Petrova", email: "elena@synthflow.ai", role: "Editor", status: "Away", last: "1 h ago", tone: "#352e29", deals: 5, projects: 6 },
  { id: 4, name: "Marcus Lee", email: "marcus@shook.co", role: "Viewer", status: "Active", last: "1 h ago", tone: "#2b332d", deals: 2, projects: 1 },
  { id: 5, name: "Sofia Romero", email: "sofia@strise.com", role: "Editor", status: "Active", last: "3 h ago", tone: "#453328", deals: 11, projects: 4 },
  { id: 6, name: "Daniel Hoffmann", email: "daniel@zero.dev", role: "Viewer", status: "Offline", last: "Yesterday", tone: "#312d29", deals: 1, projects: 2 },
  { id: 7, name: "Ryan Patel", email: "ryan@faculty.ai", role: "Editor", status: "Active", last: "Yesterday", tone: "#3c3027", deals: 6, projects: 3 },
  { id: 8, name: "Aiko Tanaka", email: "aiko@shuttle.cloud", role: "Admin", status: "Away", last: "2 days ago", tone: "#2d3530", deals: 14, projects: 7 },
  { id: 9, name: "Noah Williams", email: "noah@dmpsych.org", role: "Viewer", status: "Offline", last: "3 days ago", tone: "#3a322c", deals: 0, projects: 1 },
  { id: 10, name: "Lena Rodriguez", email: "lena@growthlab.io", role: "Editor", status: "Active", last: "4 days ago", tone: "#4d3726", deals: 8, projects: 2 },
  { id: 11, name: "Ethan Parker", email: "ethan@saasly.com", role: "Viewer", status: "Active", last: "1 week ago", tone: "#2f2c29", deals: 3, projects: 1 },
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
