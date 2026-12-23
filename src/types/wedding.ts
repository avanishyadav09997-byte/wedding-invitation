export interface SubScheduleItem {
  time: string;
  label: string;
}

export interface WeddingEvent {
  id: string;
  dayLabel: string;
  title: string;
  timeRange: string;
  venue: string;
  address: string;
  attire: string;
  description: string;
  mapUrl: string;
  imageUrl: string;
  imageVariant?: 'normal' | 'fireworks-night';
  subSchedule?: SubScheduleItem[];
  calendarStart?: string; // YYYYMMDDTHHMMSS
  calendarEnd?: string;   // YYYYMMDDTHHMMSS
  isPending?: boolean;
}

export interface GalleryItem {
  id: string;
  imageUrl: string;
  caption: string;
  objectPosition?: string;
  filterClass?: string;
  isUserUploaded?: boolean;
}

export interface WeddingData {
  groomFirst: string;
  brideFirst: string;
  familyLabel: string;
  hostName: string;
  hostMessage: string;
  weddingDateIso: string; // ISO string for countdown
  weddingDisplayDate: string; // e.g. "Friday, 25 December 2026"
  weddingDisplayTime: string; // e.g. "4:00 PM"
  mainVenue: string;
  mainCity: string;
  mainMapUrl: string;
  dressCodeSummary: string;
  groomParents: string;
  brideParents: string;
  storyParagraph1: string;
  storyParagraph2: string;
  hashtag: string;
  invocationSanskrit: string;
  shlokaLine1: string;
  shlokaLine2: string;
  events: WeddingEvent[];
  gallery: GalleryItem[];
}
