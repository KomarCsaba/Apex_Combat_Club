import { describe, expect, it } from 'vitest';
import { MEMBERSHIPS } from '../src/content';
import {
  estimateMonthlySessions,
  recommendMembership,
} from '../src/lib/membershipEngine';

describe('membershipEngine', () => {
  it('computes documented monthly session counts accurately', () => {
    expect(estimateMonthlySessions('variable')).toBe(2);
    expect(estimateMonthlySessions('1x')).toBe(4);
    expect(estimateMonthlySessions('2x')).toBe(9);
    expect(estimateMonthlySessions('3x')).toBe(13);
    expect(estimateMonthlySessions('4plus')).toBe(17);
  });

  it('recommends Drop-In for variable frequency trying a new sport without preferring pricier plans', () => {
    const res = recommendMembership(
      {
        goal: 'try-new',
        disciplineIds: ['boxing'],
        frequency: 'variable',
        monthlyBudgetHuf: null,
      },
      MEMBERSHIPS
    );
    expect(res.noExactMatch).toBe(false);
    expect(res.primary?.membership.id).toBe('drop-in');
    expect(res.primary?.estimatedMonthlyCostHuf).toBe(9000);
  });

  it('recommends Starter for 1x/week (4 sessions/mo) as cheaper than 4 drop-ins', () => {
    const res = recommendMembership(
      {
        goal: 'try-new',
        disciplineIds: ['bjj'],
        frequency: '1x',
        monthlyBudgetHuf: null,
      },
      MEMBERSHIPS
    );
    expect(res.primary?.membership.id).toBe('starter');
    expect(res.primary?.estimatedPerSessionHuf).toBe(Math.round(15900 / 4));
  });

  it('recommends Striking for 3x/week striking-only and omits per-session cost on unlimited passes', () => {
    const res = recommendMembership(
      {
        goal: 'technique',
        disciplineIds: ['boxing', 'muay-thai'],
        frequency: '3x',
        monthlyBudgetHuf: 28000,
      },
      MEMBERSHIPS
    );
    expect(res.primary?.membership.id).toBe('striking');
    expect(res.primary?.estimatedPerSessionHuf).toBeNull();
  });

  it('recommends Unlimited for mixed striking + grappling + conditioning', () => {
    const res = recommendMembership(
      {
        goal: 'multi-sport',
        disciplineIds: ['boxing', 'bjj', 'strength-conditioning'],
        frequency: '3x',
        monthlyBudgetHuf: null,
      },
      MEMBERSHIPS
    );
    expect(res.primary?.membership.id).toBe('unlimited');
    expect(res.primary?.estimatedPerSessionHuf).toBeNull();
  });

  it('recommends Performance when goal is competition', () => {
    const res = recommendMembership(
      {
        goal: 'competition',
        disciplineIds: ['mma', 'wrestling'],
        frequency: '4plus',
        monthlyBudgetHuf: null,
      },
      MEMBERSHIPS
    );
    expect(res.primary?.membership.id).toBe('performance');
  });

  it('keeps the single-visit pass eligible at high monthly session volumes', () => {
    const dropIn = MEMBERSHIPS.find((m) => m.billingPeriod === 'single');
    expect(dropIn).toBeDefined();

    const res = recommendMembership(
      {
        goal: 'try-new',
        disciplineIds: [],
        frequency: '4plus',
        monthlyBudgetHuf: null,
      },
      [dropIn!]
    );

    expect(res.estimatedMonthlySessions).toBe(17);
    expect(res.noExactMatch).toBe(false);
    expect(res.primary?.membership.id).toBe(dropIn!.id);
    expect(res.primary?.meetsSessionVolume).toBe(true);
    expect(res.primary?.estimatedMonthlyCostHuf).toBe(dropIn!.priceHuf * 17);
  });

  it('signals noExactMatch clearly when budget cannot cover volume and scope', () => {
    const res = recommendMembership(
      {
        goal: 'multi-sport',
        disciplineIds: ['boxing', 'bjj'],
        frequency: '4plus',
        monthlyBudgetHuf: 10000,
      },
      MEMBERSHIPS
    );
    expect(res.noExactMatch).toBe(true);
    expect(res.primary).toBeNull();
    expect(res.noExactMatchReason).toBeDefined();
    expect(res.alternatives.length).toBeGreaterThan(0);
  });
});
