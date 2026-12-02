// Központi TypeScript típusdefiníciók az APEX Combat Club adataihoz és üzleti logikájához.

export type Locale = 'hu' | 'en';

export interface LocalizedText {
  hu: string;
  en: string;
}

export interface LocalizedList {
  hu: string[];
  en: string[];
}

export type TrainingLevel =
  | 'beginner'
  | 'all-levels'
  | 'intermediate'
  | 'advanced'
  | 'competition';

export type DayOfWeek =
  | 'monday'
  | 'tuesday'
  | 'wednesday'
  | 'thursday'
  | 'friday'
  | 'saturday'
  | 'sunday';

export type TimeOfDay = 'morning' | 'midday' | 'afternoon' | 'evening' | 'weekend';

export type TrainingRoomId =
  | 'striking-zone'
  | 'grappling-arena'
  | 'mma-area'
  | 'performance-lab';

export interface TrainingRoom {
  id: TrainingRoomId;
  name: LocalizedText;
  shortName: string;
  areaSqm: number;
  summary: LocalizedText;
  equipment: LocalizedList;
  imageId: string;
}

export type DisciplineCategory = 'striking' | 'grappling' | 'mixed' | 'conditioning';

export interface Discipline {
  id: string;
  slug: string;
  category: DisciplineCategory;
  name: LocalizedText;
  tagline: LocalizedText;
  summary: LocalizedText;
  goals: LocalizedList;
  typicalStructure: {
    phase: LocalizedText;
    durationMinutes: number;
    detail: LocalizedText;
  }[];
  levelsAvailable: TrainingLevel[];
  beginnerGuidance: LocalizedText;
  advancedGuidance: LocalizedText;
  requiredEquipment: LocalizedList;
  optionalEquipment: LocalizedList;
  imageId: string;
  code: string;
}

export type SpokenLanguage = 'hu' | 'en' | 'pt' | 'de';

export interface Coach {
  id: string;
  slug: string;
  name: string;
  role: LocalizedText;
  disciplineIds: string[];
  shortBio: LocalizedText;
  philosophy: LocalizedText;
  competencies: LocalizedList;
  languages: SpokenLanguage[];
  levelsTaught: TrainingLevel[];
  offersPersonalTraining: boolean;
  ptFocus: LocalizedText;
  imageId: string;
}

export interface RecurringClass {
  id: string;
  title: LocalizedText;
  disciplineId: string;
  coachId: string;
  roomId: TrainingRoomId;
  dayOfWeek: DayOfWeek;
  /** Óra:perc formátum Europe/Budapest időzónában (pl. "18:00") */
  startTime: string;
  /** Óra:perc formátum Europe/Budapest időzónában (pl. "19:15") */
  endTime: string;
  level: TrainingLevel;
  description: LocalizedText;
  trialEligible: boolean;
  demoCapacity: number;
}

export type ScheduleExceptionType =
  | 'cancelled'
  | 'substitute-coach'
  | 'time-change'
  | 'holiday'
  | 'special-class';

export interface ScheduleException {
  id: string;
  /** ISO dátum YYYY-MM-DD formátumban (Europe/Budapest helyi nap) */
  date: string;
  type: ScheduleExceptionType;
  recurringClassId?: string;
  replacementCoachId?: string;
  newStartTime?: string;
  newEndTime?: string;
  reason: LocalizedText;
  specialClass?: Omit<RecurringClass, 'dayOfWeek'>;
}

export interface ClassOccurrence {
  occurrenceId: string;
  recurringClassId?: string;
  /** YYYY-MM-DD Europe/Budapest szerint */
  date: string;
  dayOfWeek: DayOfWeek;
  startTime: string;
  endTime: string;
  startTimestampMs: number;
  endTimestampMs: number;
  durationMinutes: number;
  title: LocalizedText;
  disciplineId: string;
  coachId: string;
  originalCoachId?: string;
  roomId: TrainingRoomId;
  level: TrainingLevel;
  description: LocalizedText;
  trialEligible: boolean;
  demoCapacity: number;
  status: 'scheduled' | 'cancelled' | 'modified' | 'special';
  statusNote?: LocalizedText;
  timeOfDay: TimeOfDay;
}

export interface Membership {
  id: string;
  code: string;
  name: LocalizedText;
  tagline: LocalizedText;
  priceHuf: number;
  billingPeriod: 'single' | 'monthly';
  validityDays: number;
  /** Havi edzésszám korlát; null esetén korlátlan havi csoportos részvétel */
  monthlyLimit: number | null;
  disciplineIds: string[];
  extras: LocalizedList;
  restrictions: LocalizedList;
  highlighted?: boolean;
}

export type FitnessGoal =
  | 'try-new'
  | 'general-fitness'
  | 'technique'
  | 'multi-sport'
  | 'regular'
  | 'competition';

export type WeeklyFrequency = '1x' | '2x' | '3x' | '4plus' | 'variable';

export interface MembershipFinderInput {
  goal: FitnessGoal;
  disciplineIds: string[];
  frequency: WeeklyFrequency;
  /** Heti 4+ gyakoriságnál opcionális pontosítás (4–7 alkalom/hét). */
  weeklySessions?: number;
  monthlyBudgetHuf: number | null;
}

export interface RecommendedPlan {
  membership: Membership;
  score: number;
  estimatedMonthlyCostHuf: number;
  /** Korlátlan bérletnél vagy napi belépőnél szabály szerint null is lehet */
  estimatedPerSessionHuf: number | null;
  reasons: LocalizedList;
  fitsBudget: boolean;
  coversAllDisciplines: boolean;
  meetsSessionVolume: boolean;
}

export interface MembershipRecommendation {
  primary: RecommendedPlan | null;
  alternatives: RecommendedPlan[];
  estimatedMonthlySessions: number;
  methodologyNote: LocalizedText;
  noExactMatch: boolean;
  noExactMatchReason?: LocalizedText;
}

export type TrialExperienceLevel =
  | 'complete-beginner'
  | 'some-experience'
  | 'regular'
  | 'advanced';

export interface TrialSelection {
  disciplineId: string;
  experienceLevel: TrialExperienceLevel;
  occurrenceId: string;
  contactName: string;
  contactEmail: string;
  contactPhone: string;
}

export interface PersonalTrainingService {
  id: string;
  code: string;
  title: LocalizedText;
  summary: LocalizedText;
  durationMinutes: number;
  demoPriceHuf: number;
  format: '1on1' | '2on1' | 'pack-5';
  included: LocalizedList;
}

export interface Facility {
  id: string;
  roomId?: TrainingRoomId;
  name: LocalizedText;
  subtitle: LocalizedText;
  description: LocalizedText;
  features: LocalizedList;
  disciplineIds: string[];
  imageId: string;
  /** Sematikus SVG alaprajz koordináták (0-1000 x 0-560 viewBox) */
  svgRect: {
    x: number;
    y: number;
    width: number;
    height: number;
  };
  isTrainingZone: boolean;
}

export type ArticleCategory =
  | 'onboarding'
  | 'disciplines'
  | 'training-science'
  | 'culture';

export interface JournalArticle {
  id: string;
  slug: string;
  title: LocalizedText;
  excerpt: LocalizedText;
  category: ArticleCategory;
  publishedAt: string;
  readingMinutes: number;
  imageId: string;
  relatedDisciplineIds: string[];
  relatedArticleIds: string[];
  sections: {
    heading: LocalizedText;
    paragraphs: LocalizedList;
  }[];
  references?: {
    label: string;
    url: string;
  }[];
}

export type FAQCategory =
  | 'first-session'
  | 'equipment'
  | 'disciplines'
  | 'schedule'
  | 'memberships'
  | 'personal-training'
  | 'competition';

export interface FAQItem {
  id: string;
  category: FAQCategory;
  question: LocalizedText;
  answer: LocalizedText;
}

export interface ImageAssetMeta {
  id: string;
  alt: LocalizedText;
  width: number;
  height: number;
  aspectRatio: string;
  sourceLabel: string;
  sourceUrl: string;
  license: string;
  author: string;
  /**
   * A `photo` és `generated` értékek helyi képfájlt használnak. A `monogram`
   * értéknél nincs bináris kép: a felület determinisztikus monogramot rajzol.
   */
  kind?: 'photo' | 'generated' | 'monogram';
  /** Monogram-placeholder esetén megjelenített rövidítés (pl. "KB"). */
  initials?: string;
}
