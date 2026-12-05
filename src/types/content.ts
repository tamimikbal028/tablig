export type FontScale = 'sm' | 'md' | 'lg' | 'xl';

export type TopicId =
  | 'six-sifat'
  | 'gasht-etiquette'
  | 'muzakarah-topics'
  | 'fajr-bayan'
  | 'maghrib-bayan'
  | 'nasihat'
  | 'samana'
  | 'microbus-contacts'
  | 'varsity-contacts';

export type PageRoute = 'overview' | 'admin' | TopicId;

export interface SectionPart {
  label: string;
  body?: string;
  paragraphs?: string[];
  items?: string[];
}

export interface SectionGroup {
  parts: SectionPart[];
}

export interface TopicSection {
  id: string;
  number: number;
  heading?: string;
  speaker?: string;
  groups?: SectionGroup[];
  paragraphs?: string[];
}

export interface TopicData {
  id: TopicId;
  order: number;
  hidden?: boolean;
  title: string;
  intro?: string[];
  note?: string;
  collapsibleCards?: boolean;
  actionLink?: {
    targetTopicId: TopicId;
    label: string;
  };
  sections: TopicSection[];
}

export interface VarsityContact {
  id: string;
  name: string;
  department?: string;
  phone: string;
}

export interface VarsityDirectoryGroup {
  id: string;
  university: string;
  shortCode: string;
  location: string;
  contacts: VarsityContact[];
}

export interface SamanaList {
  id: string;
  access_code: string;
  title: string;
  created_at: string;
}

export interface SamanaItem {
  id: string;
  name: string;
  quantity: string;
  holder: string | null;
  created_at: string;
  updated_at: string;
}

export interface MicrobusContact {
  id: string;
  area: string;
  driver_name: string;
  vehicle_info: string | null;
  phone: string;
  notes: string | null;
  created_at: string;
  updated_at: string;
}
