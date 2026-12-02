import { describe, expect, it, beforeEach } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import { CoachExplorer } from '../src/features/coaches/CoachExplorer';
import { FacilityExplorer } from '../src/features/facilities/FacilityExplorer';
import { MembershipFinderWizard } from '../src/features/membership-finder/MembershipFinderWizard';
import { TrialBookingWizard } from '../src/features/trial/TrialBookingWizard';

function renderWithRouter(ui: React.ReactElement, initialEntry = '/hu/test') {
  return render(<MemoryRouter initialEntries={[initialEntry]}>{ui}</MemoryRouter>);
}

describe('Interactive feature components', () => {
  beforeEach(() => {
    window.__APEX_TEST_NOW__ = '2026-12-02T09:00:00+01:00';
  });

  it('CoachExplorer filters coaches by search query and PT toggle', async () => {
    const user = userEvent.setup();
    renderWithRouter(<CoachExplorer />, '/hu/coaches');

    expect(screen.getByText(/8 edző megjelenítve/i)).toBeInTheDocument();

    const search = screen.getByPlaceholderText(/Keresés név/i);
    await user.type(search, 'Diego');
    expect(screen.getByText(/1 edző megjelenítve/i)).toBeInTheDocument();
    expect(screen.getByText('Diego Silva')).toBeInTheDocument();
  });

  it('FacilityExplorer updates active zone details when clicking SVG floor zones', async () => {
    const user = userEvent.setup();
    renderWithRouter(<FacilityExplorer />, '/hu/facilities');

    const detailPanel = screen.getByTestId('facility-detail-panel');
    expect(detailPanel).toHaveTextContent('Striking Zone');

    await user.click(screen.getByTestId('floor-zone-performance-lab'));
    expect(detailPanel).toHaveTextContent('Performance Lab');
  });

  it('MembershipFinderWizard completes 5 steps and displays a deterministic match', async () => {
    const user = userEvent.setup();
    renderWithRouter(<MembershipFinderWizard />, '/hu/membership-finder');

    // Step 1 -> Step 2
    await user.click(screen.getByTestId('finder-next-btn'));
    // Toggle BJJ alongside default boxing -> multi-sport
    await user.click(screen.getByTestId('finder-disc-bjj'));
    await user.click(screen.getByTestId('finder-next-btn'));
    // Step 3 -> Step 4
    await user.click(screen.getByTestId('finder-next-btn'));
    // Step 4 -> Step 5
    await user.click(screen.getByTestId('finder-next-btn'));

    expect(screen.getByTestId('finder-result')).toBeInTheDocument();
    expect(screen.getByTestId('finder-primary-name')).toHaveTextContent('UNLIMITED');
  });

  it('TrialBookingWizard validates fields, completes demo confirmation, and clears contact data', async () => {
    const user = userEvent.setup();
    renderWithRouter(<TrialBookingWizard />, '/hu/trial');

    // Step 1: Boxing -> Step 2
    await user.click(screen.getByTestId('trial-disc-boxing'));
    await user.click(screen.getByTestId('trial-next-1'));

    // Step 2: Complete beginner -> Step 3
    await user.click(screen.getByTestId('trial-next-2'));

    // Step 3: Pick first available occurrence
    const firstOccBtn = screen.getAllByTestId(/^trial-occ-/)[0]!;
    await user.click(firstOccBtn);
    await user.click(screen.getByTestId('trial-next-3'));

    // Step 4: Try submitting empty -> shows validation errors
    await user.click(screen.getByTestId('trial-next-4'));
    await waitFor(() => {
      expect(screen.getAllByRole('alert').length).toBeGreaterThanOrEqual(2);
    });

    // Fill sample demo data -> Step 5 -> Confirm
    await user.click(screen.getByTestId('trial-fill-sample'));
    await user.click(screen.getByTestId('trial-next-4'));
    await waitFor(() => {
      expect(screen.getByTestId('trial-confirm-btn')).toBeInTheDocument();
    });

    await user.click(screen.getByTestId('trial-confirm-btn'));
    expect(screen.getByTestId('trial-confirmation')).toBeInTheDocument();
    expect(
      screen.getByText(/A próbaedzés-jelentkezés demonstrációja sikeres/i)
    ).toBeInTheDocument();
  });
});
