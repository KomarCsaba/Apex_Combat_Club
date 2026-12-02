import { calculateDurationMinutes, parseTimeToMinutes } from './scheduleEngine';
import type {
  Coach,
  Discipline,
  Facility,
  ImageAssetMeta,
  JournalArticle,
  Membership,
  RecurringClass,
  ScheduleException,
  TrainingRoom,
} from '../types';

export interface DatasetBundle {
  disciplines: Discipline[];
  coaches: Coach[];
  rooms: TrainingRoom[];
  recurringClasses: RecurringClass[];
  exceptions: ScheduleException[];
  memberships: Membership[];
  facilities: Facility[];
  articles: JournalArticle[];
  images: Record<string, ImageAssetMeta>;
}

/**
 * Ellenőrzi a teljes tartalom-adatmodell belső konzisztenciáját:
 * egyedi azonosítók/slugok, létező hivatkozások, edzői/termi időütközések,
 * pozitív időtartamok, árak és hiánytalan kétnyelvű fordítások.
 */
export function validateAllDatasets(data: DatasetBundle): string[] {
  const errors: string[] = [];

  const checkUnique = (items: Array<{ id: string }>, label: string) => {
    const seen = new Set<string>();
    for (const item of items) {
      if (seen.has(item.id)) {
        errors.push(`Duplikált ${label} ID: ${item.id}`);
      }
      seen.add(item.id);
    }
    return seen;
  };

  const checkUniqueSlugs = (items: Array<{ slug: string }>, label: string) => {
    const seen = new Set<string>();
    for (const item of items) {
      if (seen.has(item.slug)) {
        errors.push(`Duplikált ${label} slug: ${item.slug}`);
      }
      seen.add(item.slug);
    }
  };

  const discIds = checkUnique(data.disciplines, 'sportág');
  checkUniqueSlugs(data.disciplines, 'sportág');

  const coachIds = checkUnique(data.coaches, 'edző');
  checkUniqueSlugs(data.coaches, 'edző');

  const roomIds = checkUnique(data.rooms, 'terem');
  const classIds = checkUnique(data.recurringClasses, 'edzés');
  checkUnique(data.exceptions, 'kivétel');
  checkUnique(data.memberships, 'bérlet');
  checkUnique(data.facilities, 'helyiség');
  checkUnique(data.articles, 'cikk');
  checkUniqueSlugs(data.articles, 'cikk');

  // Sportág képhivatkozások és fordítások
  for (const d of data.disciplines) {
    if (!data.images[d.imageId]) errors.push(`Hiányzó kép (sportág ${d.id}): ${d.imageId}`);
    if (!d.name.hu || !d.name.en || !d.summary.hu || !d.summary.en) {
      errors.push(`Hiányzó fordítás sportágnál: ${d.id}`);
    }
  }

  // Edző hivatkozások
  for (const c of data.coaches) {
    if (!data.images[c.imageId]) errors.push(`Hiányzó kép (edző ${c.id}): ${c.imageId}`);
    for (const did of c.disciplineIds) {
      if (!discIds.has(did)) errors.push(`Ismeretlen sportág edzőnél (${c.id}): ${did}`);
    }
    if (!c.role.hu || !c.role.en || !c.shortBio.hu || !c.shortBio.en) {
      errors.push(`Hiányzó fordítás edzőnél: ${c.id}`);
    }
  }

  // Ismétlődő edzések validálása + edzői / teremütközések
  for (let i = 0; i < data.recurringClasses.length; i++) {
    const cls = data.recurringClasses[i]!;
    if (!discIds.has(cls.disciplineId)) {
      errors.push(`Ismeretlen sportág edzésnél (${cls.id}): ${cls.disciplineId}`);
    }
    if (!coachIds.has(cls.coachId)) {
      errors.push(`Ismeretlen edző edzésnél (${cls.id}): ${cls.coachId}`);
    }
    if (!roomIds.has(cls.roomId)) {
      errors.push(`Ismeretlen terem edzésnél (${cls.id}): ${cls.roomId}`);
    }
    try {
      calculateDurationMinutes(cls.startTime, cls.endTime);
    } catch (e) {
      errors.push(`Hibás időtartam (${cls.id}): ${(e as Error).message}`);
    }

    const startA = parseTimeToMinutes(cls.startTime);
    const endA = parseTimeToMinutes(cls.endTime);

    for (let j = i + 1; j < data.recurringClasses.length; j++) {
      const other = data.recurringClasses[j]!;
      if (cls.dayOfWeek !== other.dayOfWeek) continue;
      const startB = parseTimeToMinutes(other.startTime);
      const endB = parseTimeToMinutes(other.endTime);
      const overlaps = startA < endB && startB < endA;
      if (!overlaps) continue;

      if (cls.coachId === other.coachId) {
        errors.push(
          `Edzői időpontütközés (${cls.coachId}): ${cls.id} és ${other.id} (${cls.dayOfWeek})`
        );
      }
      if (cls.roomId === other.roomId) {
        errors.push(
          `Teremütközés (${cls.roomId}): ${cls.id} és ${other.id} (${cls.dayOfWeek})`
        );
      }
    }
  }

  // Kivételek validálása
  for (const exc of data.exceptions) {
    if (exc.recurringClassId && !classIds.has(exc.recurringClassId)) {
      errors.push(`Kivétel ismeretlen órára hivatkozik (${exc.id}): ${exc.recurringClassId}`);
    }
    if (exc.replacementCoachId && !coachIds.has(exc.replacementCoachId)) {
      errors.push(`Kivétel ismeretlen helyettesítő edzőre hivatkozik (${exc.id}): ${exc.replacementCoachId}`);
    }
    if (exc.newStartTime && exc.newEndTime) {
      try {
        calculateDurationMinutes(exc.newStartTime, exc.newEndTime);
      } catch (e) {
        errors.push(`Kivétel hibás időmódosítás (${exc.id}): ${(e as Error).message}`);
      }
    }
  }

  // Bérletek validálása
  for (const m of data.memberships) {
    if (m.priceHuf <= 0) errors.push(`Nem pozitív bérletár: ${m.id}`);
    if (m.validityDays <= 0) errors.push(`Nem pozitív érvényesség: ${m.id}`);
    for (const did of m.disciplineIds) {
      if (!discIds.has(did)) errors.push(`Ismeretlen sportág bérletnél (${m.id}): ${did}`);
    }
  }

  // Cikkek és helyiségek
  for (const f of data.facilities) {
    if (!data.images[f.imageId]) errors.push(`Hiányzó kép (helyiség ${f.id}): ${f.imageId}`);
  }
  for (const a of data.articles) {
    if (!data.images[a.imageId]) errors.push(`Hiányzó kép (cikk ${a.id}): ${a.imageId}`);
    for (const did of a.relatedDisciplineIds) {
      if (!discIds.has(did)) errors.push(`Ismeretlen sportág cikknél (${a.id}): ${did}`);
    }
  }

  return errors;
}
