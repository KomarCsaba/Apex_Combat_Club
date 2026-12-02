import { calculateDurationMinutes, findScheduleConflicts } from './scheduleEngine';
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
  }

  // Teljes edzői és termi ütközésvizsgálat az ismétlődő sablonokra és a
  // dátumspecifikus kivételek (helyettesítés, időmódosítás, különedzés) napjaira.
  for (const conflict of findScheduleConflicts(data.recurringClasses, data.exceptions)) {
    errors.push(conflict.message);
  }

  // Kivételek validálása
  for (const exc of data.exceptions) {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(exc.date)) {
      errors.push(`Kivétel érvénytelen dátuma (${exc.id}): ${exc.date}`);
    }
    if (exc.recurringClassId && !classIds.has(exc.recurringClassId)) {
      errors.push(`Kivétel ismeretlen órára hivatkozik (${exc.id}): ${exc.recurringClassId}`);
    }
    if (exc.replacementCoachId && !coachIds.has(exc.replacementCoachId)) {
      errors.push(`Kivétel ismeretlen helyettesítő edzőre hivatkozik (${exc.id}): ${exc.replacementCoachId}`);
    }
    if (exc.type === 'substitute-coach' && !exc.replacementCoachId) {
      errors.push(`Helyettesítő edző kivétel hiányos (${exc.id}).`);
    }
    if (exc.type === 'time-change' && (!exc.newStartTime || !exc.newEndTime)) {
      errors.push(`Időpontmódosítás kivétel hiányos (${exc.id}).`);
    }
    if (exc.newStartTime && exc.newEndTime) {
      try {
        calculateDurationMinutes(exc.newStartTime, exc.newEndTime);
      } catch (e) {
        errors.push(`Kivétel hibás időmódosítás (${exc.id}): ${(e as Error).message}`);
      }
    }
    if (exc.type === 'special-class') {
      const sp = exc.specialClass;
      if (!sp) {
        errors.push(`Különedzés kivétel hiányos (${exc.id}).`);
      } else {
        if (!discIds.has(sp.disciplineId)) {
          errors.push(`Különedzés ismeretlen sportágra hivatkozik (${exc.id}): ${sp.disciplineId}`);
        }
        if (!coachIds.has(sp.coachId)) {
          errors.push(`Különedzés ismeretlen edzőre hivatkozik (${exc.id}): ${sp.coachId}`);
        }
        if (!roomIds.has(sp.roomId)) {
          errors.push(`Különedzés ismeretlen teremre hivatkozik (${exc.id}): ${sp.roomId}`);
        }
        try {
          calculateDurationMinutes(sp.startTime, sp.endTime);
        } catch (e) {
          errors.push(`Különedzés hibás időtartama (${exc.id}): ${(e as Error).message}`);
        }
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
