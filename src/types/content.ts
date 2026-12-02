export type Language = 'bn' | 'en';

export type FontScale = 'sm' | 'md' | 'lg' | 'xl';

export type TopicId =
  | 'six-sifat'
  | 'gasht-etiquette'
  | 'muzakarah-topics'
  | 'fajr-bayan'
  | 'maghrib-bayan'
  | 'varsity-contacts';

export type PageRoute = 'overview' | TopicId;

export interface BilingualText {
  bn: string;
  en: string;
}

export interface SectionPart {
  label: BilingualText;
  body?: BilingualText;
  items?: BilingualText[];
}

export interface SectionGroup {
  parts: SectionPart[];
}

export interface TopicSection {
  id: string;
  number: number;
  heading?: BilingualText;
  groups?: SectionGroup[];
  paragraphs?: {
    bn: string[];
    en: string[];
  };
}

export interface TopicData {
  id: TopicId;
  order: number;
  hidden?: boolean;
  title: BilingualText;
  intro?: BilingualText[];
  collapsibleCards?: boolean;
  actionLink?: {
    targetTopicId: TopicId;
    label: BilingualText;
  };
  sections: TopicSection[];
}

export interface VarsityContact {
  id: string;
  name: BilingualText;
  department?: BilingualText;
  phone: string;
}

export interface VarsityDirectoryGroup {
  id: string;
  university: BilingualText;
  shortCode: string;
  location: BilingualText;
  contacts: VarsityContact[];
}
