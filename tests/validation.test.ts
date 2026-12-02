import { describe, expect, it } from 'vitest';
import {
  COACHES,
  DISCIPLINES,
  FACILITIES,
  IMAGE_ASSETS,
  JOURNAL_ARTICLES,
  MEMBERSHIPS,
  RECURRING_CLASSES,
  SCHEDULE_EXCEPTIONS,
  TRAINING_ROOMS,
} from '../src/content';
import { validateAllDatasets } from '../src/lib/validation';

describe('central dataset validation', () => {
  it('passes all referential, translation, pricing, and conflict checks with zero errors', () => {
    const errors = validateAllDatasets({
      disciplines: DISCIPLINES,
      coaches: COACHES,
      rooms: TRAINING_ROOMS,
      recurringClasses: RECURRING_CLASSES,
      exceptions: SCHEDULE_EXCEPTIONS,
      memberships: MEMBERSHIPS,
      facilities: FACILITIES,
      articles: JOURNAL_ARTICLES,
      images: IMAGE_ASSETS,
    });
    expect(errors).toEqual([]);
  });

  it('meets minimum domain content counts', () => {
    expect(DISCIPLINES.length).toBeGreaterThanOrEqual(9);
    expect(COACHES.length).toBeGreaterThanOrEqual(8);
    expect(RECURRING_CLASSES.length).toBeGreaterThanOrEqual(35);
    expect(MEMBERSHIPS.length).toBeGreaterThanOrEqual(6);
    expect(JOURNAL_ARTICLES.length).toBeGreaterThanOrEqual(6);
    expect(Object.keys(IMAGE_ASSETS).length).toBeGreaterThanOrEqual(30);
  });
});
