import { JOURNAL_ARTICLES } from './articles';
import { COACHES } from './coaches';
import { DISCIPLINES } from './disciplines';
import { FACILITIES, TRAINING_ROOMS } from './facilities';
import { FAQ_ITEMS } from './faq';
import { IMAGE_ASSETS } from './images';
import { MEMBERSHIPS, PERSONAL_TRAINING_SERVICES } from './memberships';
import { RECURRING_CLASSES, SCHEDULE_EXCEPTIONS } from './schedule';
import type {
  Coach,
  Discipline,
  Facility,
  ImageAssetMeta,
  JournalArticle,
  Membership,
  RecurringClass,
  TrainingRoom,
  TrainingRoomId,
} from '../types';

// Központi tartalom-hozzáférési réteg: az összes oldal és funkció ebből az egyetlen forrásból dolgozik.
export {
  DISCIPLINES,
  COACHES,
  TRAINING_ROOMS,
  FACILITIES,
  MEMBERSHIPS,
  PERSONAL_TRAINING_SERVICES,
  RECURRING_CLASSES,
  SCHEDULE_EXCEPTIONS,
  JOURNAL_ARTICLES,
  FAQ_ITEMS,
  IMAGE_ASSETS,
};

const disciplineById = new Map<string, Discipline>(DISCIPLINES.map((d) => [d.id, d]));
const disciplineBySlug = new Map<string, Discipline>(DISCIPLINES.map((d) => [d.slug, d]));
const coachById = new Map<string, Coach>(COACHES.map((c) => [c.id, c]));
const coachBySlug = new Map<string, Coach>(COACHES.map((c) => [c.slug, c]));
const roomById = new Map<TrainingRoomId, TrainingRoom>(TRAINING_ROOMS.map((r) => [r.id, r]));
const articleBySlug = new Map<string, JournalArticle>(JOURNAL_ARTICLES.map((a) => [a.slug, a]));
const articleById = new Map<string, JournalArticle>(JOURNAL_ARTICLES.map((a) => [a.id, a]));

export function getDisciplineById(id: string): Discipline | undefined {
  return disciplineById.get(id);
}

export function getDisciplineBySlug(slug: string): Discipline | undefined {
  return disciplineBySlug.get(slug);
}

export function getCoachById(id: string): Coach | undefined {
  return coachById.get(id);
}

export function getCoachBySlug(slug: string): Coach | undefined {
  return coachBySlug.get(slug);
}

export function getRoomById(id: TrainingRoomId): TrainingRoom | undefined {
  return roomById.get(id);
}

export function getArticleBySlug(slug: string): JournalArticle | undefined {
  return articleBySlug.get(slug);
}

export function getArticleById(id: string): JournalArticle | undefined {
  return articleById.get(id);
}

export function getImageAsset(id: string): ImageAssetMeta {
  return (
    IMAGE_ASSETS[id] ?? {
      id: 'hero-athlete',
      alt: { hu: 'APEX Combat Club sportfotó', en: 'APEX Combat Club sports photo' },
      width: 1280,
      height: 720,
      aspectRatio: '16:9',
      sourceLabel: 'APEX',
      sourceUrl: '',
      license: 'CC0',
      author: 'APEX',
    }
  );
}

export function getCoachesForDiscipline(disciplineId: string): Coach[] {
  return COACHES.filter((coach) => coach.disciplineIds.includes(disciplineId));
}

export function getMembershipsForDiscipline(disciplineId: string): Membership[] {
  return MEMBERSHIPS.filter((membership) => membership.disciplineIds.includes(disciplineId));
}

export function getClassesForCoach(coachId: string): RecurringClass[] {
  return RECURRING_CLASSES.filter((cls) => cls.coachId === coachId);
}

export function getClassesForDiscipline(disciplineId: string): RecurringClass[] {
  return RECURRING_CLASSES.filter((cls) => cls.disciplineId === disciplineId);
}

export function getClassesForRoom(roomId: TrainingRoomId): RecurringClass[] {
  return RECURRING_CLASSES.filter((cls) => cls.roomId === roomId);
}

export function getFacilityById(id: string): Facility | undefined {
  return FACILITIES.find((f) => f.id === id);
}
