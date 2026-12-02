import { WEEKS_PER_MONTH_FACTOR } from '../config/site';
import type {
  Membership,
  MembershipFinderInput,
  MembershipRecommendation,
  RecommendedPlan,
  WeeklyFrequency,
} from '../types';

/**
 * Dokumentált havi alkalomszám-becslés:
 * - 'variable' -> 2 alkalom/hó
 * - '1x' -> kerekítve 1 * 4.33 = 4 alkalom/hó
 * - '2x' -> kerekítve 2 * 4.33 = 9 alkalom/hó
 * - '3x' -> kerekítve 3 * 4.33 = 13 alkalom/hó
 * - '4plus' -> alapértelmezésben 4 * 4.33 = 17 alkalom/hó; opcionális
 *   `weeklySessions` értékkel (4–7) pontosítható a tényleges heti számra.
 */
export function estimateMonthlySessions(
  frequency: WeeklyFrequency,
  weeklySessions?: number
): number {
  if (
    frequency === '4plus' &&
    weeklySessions !== undefined &&
    Number.isFinite(weeklySessions)
  ) {
    const clamped = Math.min(7, Math.max(4, Math.round(weeklySessions)));
    return Math.round(clamped * WEEKS_PER_MONTH_FACTOR);
  }

  switch (frequency) {
    case 'variable':
      return 2;
    case '1x':
      return Math.round(1 * WEEKS_PER_MONTH_FACTOR);
    case '2x':
      return Math.round(2 * WEEKS_PER_MONTH_FACTOR);
    case '3x':
      return Math.round(3 * WEEKS_PER_MONTH_FACTOR);
    case '4plus':
      return Math.round(4 * WEEKS_PER_MONTH_FACTOR);
  }
}

/**
 * Determinisztikus, átlátható szabályokon alapuló bérletajánló algoritmus.
 * Nem részesíti automatikusan előnyben a drágább csomagot: a legkisebb költséggel
 * minden feltételt teljesítő bérlet kapja a legmagasabb pontszámot.
 * Korlátlan bérleteknél az alkalmonkénti ár szigorúan null.
 */
export function recommendMembership(
  input: MembershipFinderInput,
  memberships: Membership[]
): MembershipRecommendation {
  const estimatedMonthlySessions = estimateMonthlySessions(
    input.frequency,
    input.weeklySessions
  );
  const dropInPlan = memberships.find((m) => m.billingPeriod === 'single');
  const dropInPrice = dropInPlan?.priceHuf ?? 4500;

  const evaluated: RecommendedPlan[] = memberships.map((membership) => {
    const coversAllDisciplines =
      input.disciplineIds.length === 0 ||
      input.disciplineIds.every((id) => membership.disciplineIds.includes(id));

    const competitionRequired = input.goal === 'competition';
    const supportsCompetition = !competitionRequired || membership.id === 'performance';

    let estimatedMonthlyCostHuf = membership.priceHuf;
    let meetsSessionVolume = true;
    let estimatedPerSessionHuf: number | null = null;

    if (membership.billingPeriod === 'single') {
      // Az egyalkalmas belépőt nem zárjuk ki önkényesen magasabb havi alkalomszámnál:
      // a becsült összköltség alapján továbbra is összevethető a többi csomaggal.
      estimatedMonthlyCostHuf = membership.priceHuf * estimatedMonthlySessions;
      estimatedPerSessionHuf = membership.priceHuf;
    } else if (membership.monthlyLimit !== null) {
      if (estimatedMonthlySessions > membership.monthlyLimit) {
        meetsSessionVolume = false;
        const extra = estimatedMonthlySessions - membership.monthlyLimit;
        estimatedMonthlyCostHuf = membership.priceHuf + extra * dropInPrice;
      } else {
        estimatedPerSessionHuf = Math.round(membership.priceHuf / estimatedMonthlySessions);
      }
    } else {
      // Korlátlan havi bérleteknél szándékosan nem számolunk fix alkalmonkénti árat.
      estimatedPerSessionHuf = null;
    }

    const fitsBudget =
      input.monthlyBudgetHuf === null || estimatedMonthlyCostHuf <= input.monthlyBudgetHuf;

    const reasonsHu: string[] = [];
    const reasonsEn: string[] = [];

    if (coversAllDisciplines) {
      reasonsHu.push('Lefedi az összes kiválasztott sportágat.');
      reasonsEn.push('Covers all of your selected disciplines.');
    } else {
      reasonsHu.push('Nem tartalmazza az összes kiválasztott sportágat.');
      reasonsEn.push('Does not include every selected discipline.');
    }

    if (membership.billingPeriod === 'single') {
      reasonsHu.push(
        `Egyalkalmas belépő: a becsült ${estimatedMonthlySessions} alkalom egyenként ${membership.priceHuf} Ft, összesen ${estimatedMonthlyCostHuf} Ft.`
      );
      reasonsEn.push(
        `Single-visit pass: your estimated ${estimatedMonthlySessions} visits cost ${membership.priceHuf} HUF each, ${estimatedMonthlyCostHuf} HUF total.`
      );
    } else if (meetsSessionVolume) {
      if (membership.monthlyLimit === null) {
        reasonsHu.push(
          `Korlátlan havi részvételt biztosít a becsült ${estimatedMonthlySessions} alkalomhoz.`
        );
        reasonsEn.push(
          `Provides unlimited monthly sessions for your estimated ${estimatedMonthlySessions} visits.`
        );
      } else {
        reasonsHu.push(
          `Alkalomszáma illeszkedik a becsült havi ${estimatedMonthlySessions} edzéshez.`
        );
        reasonsEn.push(
          `Session allowance fits your estimated ${estimatedMonthlySessions} monthly workouts.`
        );
      }
    } else {
      reasonsHu.push(
        `A választott gyakoriság (${estimatedMonthlySessions} alk./hó) meghaladja ennek a csomagnak az alkalomkeretét.`
      );
      reasonsEn.push(
        `Your planned volume (${estimatedMonthlySessions}/mo) exceeds this tier's session structure.`
      );
    }

    if (fitsBudget) {
      if (input.monthlyBudgetHuf !== null) {
        reasonsHu.push('Belefér a megadott havi költségkeretbe.');
        reasonsEn.push('Fits within your selected monthly budget.');
      }
    } else {
      reasonsHu.push('A becsült havi költsége meghaladja a megadott keretet.');
      reasonsEn.push('Estimated monthly cost exceeds your specified budget.');
    }

    if (competitionRequired && membership.id !== 'performance') {
      reasonsHu.push('A versenyzői programblokkokhoz a Performance csomag és edzői jóváhagyás ajánlott.');
      reasonsEn.push('Competition pathway blocks require the Performance tier plus coach approval.');
    } else if (competitionRequired && membership.id === 'performance') {
      reasonsHu.push('Tartalmazza a Performance Lab sávokat és a versenyzői program elérését (edzői jóváhagyással).');
      reasonsEn.push('Includes Performance Lab access and coach-approved competition pathway eligibility.');
    }

    // Determinisztikus pontozás:
    // 1. Kemény feltételek teljesülése (+1000 ha minden feltétel teljesül)
    const allConstraintsMet =
      coversAllDisciplines && meetsSessionVolume && fitsBudget && supportsCompetition;
    let score = allConstraintsMet ? 1000 : 0;
    if (coversAllDisciplines) score += 250;
    if (meetsSessionVolume) score += 200;
    if (fitsBudget) score += 150;
    if (supportsCompetition) score += 120;

    // 2. Költséghatékonyság: alacsonyabb becsült havi költség magasabb pontot kap (nem tolja előre a drágábbat!)
    score += Math.max(0, 100 - Math.round(estimatedMonthlyCostHuf / 600));

    // 3. Célzott illeszkedési bónusz felesleges többletjogosultság nélkül
    if (
      input.disciplineIds.length > 0 &&
      membership.disciplineIds.length === input.disciplineIds.length
    ) {
      score += 30;
    }
    if (
      (membership.id === 'striking' || membership.id === 'grappling') &&
      coversAllDisciplines &&
      input.disciplineIds.length > 0 &&
      membership.disciplineIds.length <= 4
    ) {
      score += 45;
    }
    if (input.goal === 'try-new' && input.frequency === 'variable' && membership.id === 'drop-in') {
      score += 40;
    }
    if (input.goal === 'try-new' && input.frequency === '1x' && membership.id === 'starter') {
      score += 40;
    }

    return {
      membership,
      score,
      estimatedMonthlyCostHuf,
      estimatedPerSessionHuf,
      reasons: { hu: reasonsHu, en: reasonsEn },
      fitsBudget,
      coversAllDisciplines,
      meetsSessionVolume,
    };
  });

  const sorted = [...evaluated].sort(
    (a, b) =>
      b.score - a.score || a.estimatedMonthlyCostHuf - b.estimatedMonthlyCostHuf
  );

  const exactMatches = sorted
    .filter(
      (p) =>
        p.coversAllDisciplines &&
        p.meetsSessionVolume &&
        p.fitsBudget &&
        (input.goal !== 'competition' || p.membership.id === 'performance')
    )
    // A dokumentált ígéret a legolcsóbb, minden feltételt teljesítő csomag.
    // A bónuszpontok csak azonos költség esetén dönthetnek az elsőbbségről.
    .sort(
      (a, b) =>
        a.estimatedMonthlyCostHuf - b.estimatedMonthlyCostHuf || b.score - a.score
    );

  const noExactMatch = exactMatches.length === 0;
  const primary = exactMatches[0] ?? null;
  const alternatives = (noExactMatch ? sorted : sorted.filter((p) => p.membership.id !== primary?.membership.id)).slice(
    0,
    3
  );

  return {
    primary,
    alternatives,
    estimatedMonthlySessions,
    methodologyNote: {
      hu: `A havi alkalomszámot a heti gyakoriság × ${WEEKS_PER_MONTH_FACTOR} (átlagos hetek száma egy hónapban) képlettel, kerekítve számítjuk (változó ritmusnál: 2 alkalom/hó; heti 4+ alkalomnál a megadott heti számot használjuk). A nyertes csomagot az összes feltételt teljesítők közül elsődlegesen a legalacsonyabb becsült havi összköltség alapján választjuk. Korlátlan bérleteknél nem jelenítünk meg fix alkalmonkénti árat.`,
      en: `Monthly volume is calculated as weekly frequency × ${WEEKS_PER_MONTH_FACTOR} average weeks/month rounded to the nearest integer (2 sessions/month for variable cadence; for 4+ sessions/week the selected weekly count is used). The winning plan is chosen primarily by the lowest estimated total monthly cost among all plans that satisfy every condition. Unlimited plans omit fixed per-session pricing.`,
    },
    noExactMatch,
    noExactMatchReason: noExactMatch
      ? {
          hu: 'A kiválasztott sportágak, gyakoriság és havi költségkeret kombinációjára egyetlen demonstrációs bérlet sem teljesíti egyszerre az összes feltételt. Az alábbiakban a legközelebbi alternatívákat látod.',
          en: 'No single demonstration plan satisfies your combined discipline scope, session volume, and budget ceiling simultaneously. Closest alternatives are shown below.',
        }
      : undefined,
  };
}
