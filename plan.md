# Updated Implementation Plan - Boditi City Scheduling System

This update introduces a robust booking and scheduling system for the Boditi City Administration website, featuring Supabase integration, restricted weekly availability (2 specific days per office), contact management, and an admin dashboard.

## Scope Summary
- **Scheduling System**: Users can book appointments only on 2 specific days per week per office (configurable).
- **Contact Management**: Automatically save client name and phone number upon booking.
- **Calendar View**: A visual calendar component that disables unavailable days.
- **Admin Panel**: A dedicated interface for city administrators to set which two days each office is available and view contact list.
- **Bilingual Support**: All new features must support Amharic and English.

## Database Schema (Supabase)
1. **offices**: Stores office settings.
   - `id`: UUID (Primary Key)
   - `slug`: Text (e.g., 'mayor', 'finance')
   - `available_days`: IntArray (0-6 representing Sunday-Saturday, e.g., [1, 3] for Mon/Wed)
2. **contacts**: Stores client information.
   - `id`: UUID (Primary Key)
   - `name`: Text
   - `phone`: Text
   - `email`: Text (Optional)
   - `created_at`: Timestamp
3. **appointments**: Stores booking records.
   - `id`: UUID (Primary Key)
   - `contact_id`: UUID (Foreign Key to contacts)
   - `office_slug`: Text
   - `appointment_date`: Date
   - `reason`: Text
   - `status`: Text (pending, confirmed, etc.)

## Phases & Deliverables

### Phase 1: Database & API Setup (supabase_engineer)
- Create the tables in Supabase.
- Seed the `offices` table with initial slugs and default availability.
- Provide helper functions for fetching availability and booking appointments.
- Deliverable: Working Supabase backend and helper library.

### Phase 2: Core Scheduling UI (frontend_engineer)
- Implement `src/lib/supabase.ts` client.
- Create `src/components/CalendarView.tsx`: A wrapper around `react-day-picker` that fetches and enforces `available_days`.
- Update `src/components/AppointmentForm.tsx` to:
    1. Integrate the `CalendarView`.
    2. Save client data to `contacts` table.
    3. Create a record in `appointments`.
- Deliverable: Functional booking system on office pages with 2-day restriction.

### Phase 3: Admin Dashboard (frontend_engineer)
- Create `src/components/AdminPanel.tsx` accessible via `/admin`.
- Features:
    - **Availability Manager**: Select 2 days per week for each office using checkboxes.
    - **Contact Browser**: View a table of all registered clients and their booking history.
- Update `src/App.tsx` with `/admin` route.
- Deliverable: Admin panel for office management.

### Phase 4: Refinement & Validation (quick_fix_engineer)
- Ensure all forms have proper bilingual error messages.
- Style the calendar to match the "governmental" theme.
- Add success/error toasts using `sonner`.
- Deliverable: Polished, production-ready scheduling system.
