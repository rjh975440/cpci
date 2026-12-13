export type Locale = "zh" | "en";

/** A string that exists in both site languages. */
export type L = Record<Locale, string>;

export type Category = "calligraphy" | "painting" | "oil" | "cultural";
export type Era = "qing" | "republic" | "modern" | "contemporary";
export type Grade = "treasure" | "fine" | "regular" | "guest";

export interface Artwork {
  slug: string;
  title: L;
  artistSlug: string;
  category: Category;
  era: Era;
  grade: Grade;
  year: string;
  medium: L;
  dimensions: string;
  accession: string;
  summary: L;
  appreciation: L;
  provenance: L;
  tags: L[];
  imagePrompt: string;
  /** Uploaded main image URL; empty when the editor has not uploaded one. */
  image?: string;
  featured?: boolean;
  onView?: boolean;
}

export interface Artist {
  slug: string;
  name: L;
  title: L;
  based: L;
  born: string;
  portraitPrompt: string;
  bio: L;
  resume: L[];
  style: L;
  honors: L[];
}

export type Subject = "calligraphy" | "painting" | "seal";
export type Audience = "kids" | "teen" | "adult" | "teacher" | "corporate";
export type CourseFormat = "group" | "private" | "online" | "intensive";

export interface ClassSession {
  id: string;
  name: L;
  start: string;
  end: string;
  time: L;
  venue: L;
  capacity: number;
  enrolled: number;
  fee: string;
  deadline: string;
  status: "open" | "full" | "closed";
}

export interface Course {
  slug: string;
  name: L;
  subject: Subject;
  audience: Audience;
  format: CourseFormat;
  summary: L;
  goals: L[];
  outline: { title: L; desc: L }[];
  teacherSlug: string;
  tuition: string;
  materials: L;
  faq: { q: L; a: L }[];
  imagePrompt: string;
  /** Uploaded cover image URL; empty when the editor has not uploaded one. */
  image?: string;
  sessions: ClassSession[];
}

export type NewsCategory =
  | "gathering"
  | "exchange"
  | "exhibition"
  | "knowledge"
  | "award";

export interface NewsPost {
  slug: string;
  title: L;
  category: NewsCategory;
  date: string;
  author: L;
  excerpt: L;
  body: L[];
  coverPrompt: string;
}

export interface Exhibition {
  slug: string;
  title: L;
  type: "past" | "current" | "upcoming";
  start: string;
  end: string;
  venue: L;
  intro: L;
  posterPrompt: string;
  artworkSlugs: string[];
}

export interface TourScene {
  id: string;
  name: L;
  imagePrompt: string;
  panorama?: string;
  hotspots: { artworkSlug: string; yaw: number; pitch: number }[];
}

export interface VirtualTour {
  slug: string;
  name: L;
  coverPrompt: string;
  cover?: string;
  scenes: TourScene[];
}
