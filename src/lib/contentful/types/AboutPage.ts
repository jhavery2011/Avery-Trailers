import { Document } from "@contentful/rich-text-types";

export interface AboutPage {
  title: string;
  storyTitle: string;
  storyContent: string | Document;
  valuesTitle: string;
  valuesList: string[];
  teamTitle: string;
  teamMembers: TeamMember[];
}

export interface TeamMember {
  name: string;
  role: string;
  photo: string;
  dealerId?: string;
}
