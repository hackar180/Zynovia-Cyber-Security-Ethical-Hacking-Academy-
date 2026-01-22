
export interface Tool {
  id: string;
  name: string;
  category: ToolCategory;
  description: string;
  usage: string;
}

export enum ToolCategory {
  InformationGathering = "Information Gathering",
  VulnerabilityAnalysis = "Vulnerability Analysis",
  WirelessAttacks = "Wireless Attacks",
  WebApplications = "Web Applications",
  ExploitationTools = "Exploitation Tools",
  SniffingSpoofing = "Sniffing & Spoofing",
  PostExploitation = "Post Exploitation",
  Forensics = "Forensics",
  Reporting = "Reporting",
  SocialEngineering = "Social Engineering"
}

export interface StudentProfile {
  username: string;
  email: string;
  joinDate: string;
  studentId: string;
}
