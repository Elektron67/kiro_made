# Implementation Plan: Jerome's Portfolio Website

Based on PRD v1.0 | Using Next.js + Supabase + Tailwind CSS

---

## Tech Stack

- **Framework:** Next.js 16 (App Router) with React 19
- **Database:** Supabase (PostgreSQL) - already configured
- **Auth:** Supabase Auth (email/password)
- **Image Storage:** Supabase Storage
- **Styling:** Tailwind CSS v4 with custom skeuomorphic design tokens
- **TypeScript:** Full type safety throughout

---

## Phase 1: Setup & Design Foundation (M1)

**Goal:** Establish project structure, design tokens, and reusable skeuomorphic components.

### Tasks

1. **Initialize Supabase locally**
   - Run `supabase init` to create `supabase/` directory
   - Link to existing hosted project

2. **Configure Tailwind with design tokens**
   - Define color palette (royal blue, navy, sky, ice, white, off-white)
   - Add skeuomorphic utility classes (shadows, gradients, bevels)
   - Set up typography scale

3. **Create base UI components**
   - `Button` - raised, glossy, with press state
   - `Card` - photo frame style with shadow and hover lift
   - `Input` - inset/recessed style with focus glow
   - `Plaque` - embossed section heading
   - `Container` - max-width wrapper

4. **Build style guide page**
   - Route: `/styleguide` (dev only)
   - Renders all base components for visual verification

### Verification Checklist
- [x] Supabase CLI installed (dev dependency) and `supabase/` initialized
- [ ] Supabase CLI logged in and linked to project (needs `npx supabase login`, done by Jerome)
- [x] Tailwind config has all color tokens
- [x] All 5 base components render correctly
- [ ] Style guide page shows blue/white skeuomorphic design (awaiting visual review)
- [ ] Components are responsive and accessible (awaiting visual review)

---

## Phase 2: Database Schema & Auth (M2)

**Goal:** Set up database tables, RLS policies, Supabase Auth, and admin seed.

### Tasks

1. **Create database schema via migrations**
   - `site_settings` table (owner_name, tagline)
   - `entries` table (id, section enum, caption, image_url, created_by, timestamps)
   - Indexes on `section` and `created_at`

2. **Set up Row Level Security (RLS)**
   - Public read access for `site_settings` and `entries`
   - Admin-only write access for both tables
   - Policies based on `auth.uid()` and admin role

3. **Configure Supabase Auth**
   - Enable email/password auth
   - Disable public sign-ups (admin-only)
   - Set up `profiles` table with `role` column

4. **Create auth utilities**
   - Server-side auth helpers using `@supabase/ssr`
   - Client-side Supabase client
   - `proxy.ts` for protected routes (Next.js 16 renamed `middleware` to `proxy`)

5. **Build auth pages**
   - `/login` - login form with skeuomorphic styling
   - Logout action
   - Error handling with generic messages

6. **Seed admin account**
   - Script using environment variables for credentials
   - Creates admin user with `role = 'admin'`

7. **Route protection**
   - Proxy redirects non-authenticated users from `/admin/*`, and pages re-check the admin role server-side
   - API routes return 401/403 for unauthorized requests

### Verification Checklist
- [ ] Database tables created with correct schema
- [ ] RLS policies block unauthorized writes
- [ ] Admin can log in successfully
- [ ] Non-admin users cannot access `/admin`
- [ ] Sessions persist and logout works
- [ ] Generated TypeScript types match schema

---

## Phase 3: Admin Dashboard (M3)

**Goal:** Build the CRUD dashboard for managing portfolio entries.

### Tasks

1. **Set up Supabase Storage**
   - Create `portfolio-images` bucket
   - Configure upload policies (admin only)
   - Set size limit (5MB) and allowed types (jpg, png, webp)

2. **Build dashboard layout**
   - `/admin` - main dashboard with section tabs/groups
   - Skeuomorphic control panel aesthetic
   - "View site" link to home page

3. **Entry list view**
   - Display entries grouped by section (Projects, Events, Certifications)
   - Thumbnail + caption for each entry
   - Edit and delete buttons

4. **Add entry form**
   - `/admin/entries/new`
   - Section selector dropdown
   - Photo upload with drag-and-drop
   - Caption input with 200-char limit and live counter
   - Client + server validation
   - Success/error toast messages

5. **Edit entry form**
   - `/admin/entries/[id]/edit`
   - Pre-populated with existing data
   - Option to replace photo or keep existing
   - Same validation as add form

6. **Delete functionality**
   - Confirmation dialog before deletion
   - Removes database record AND storage file
   - Success feedback

7. **Image upload handling**
   - Rename files server-side (UUID-based)
   - Validate content type (not just extension)
   - Generate and store public URL

### Verification Checklist
- [ ] Dashboard lists all entries by section
- [ ] Can add new entry with photo + caption
- [ ] Can edit existing entry
- [ ] Delete removes record and image file
- [ ] File validation rejects wrong types and oversized files
- [ ] Character counter works correctly
- [ ] All forms show success/error feedback
- [ ] All actions require admin authentication

---

## Phase 4: Public Home Page (M4)

**Goal:** Build the visitor-facing home page with live data.

### Tasks

1. **Header component**
   - Fetch `site_settings` from database
   - Display owner_name as primary heading (embossed style)
   - Display tagline directly below
   - Both visible without scrolling on mobile and desktop

2. **Section components**
   - `ProjectsSection`, `EventsSection`, `CertificationsSection`
   - Each fetches entries for its section, newest first
   - Embossed plaque heading for each

3. **Entry card component**
   - Photo frame style (white border, shadow, hover lift)
   - Lazy-loaded image with alt text from caption
   - Caption displayed below photo

4. **Responsive grid layout**
   - 1 column on mobile (<640px)
   - 2 columns on tablet (640-1024px)
   - 3 columns on desktop (>1024px)

5. **Empty states**
   - Friendly message when section has no entries
   - Styled consistently with the design

6. **Data fetching strategy**
   - Server Components with `revalidate: 0` or `dynamic = 'force-dynamic'`
   - Changes appear on page refresh within 5 seconds

### Verification Checklist
- [ ] Name and tagline at very top of page
- [ ] Both visible without scrolling at 360px and 1440px widths
- [ ] Three sections render in correct order
- [ ] Entries display newest first
- [ ] Responsive grid works correctly
- [ ] Empty states show friendly messages
- [ ] Admin changes reflect immediately on refresh

---

## Phase 5: Polish & QA (M5)

**Goal:** Accessibility pass, security hardening, performance, and final touches.

### Tasks

1. **Accessibility audit**
   - All images have meaningful alt text
   - All form fields have labels
   - Visible focus rings on interactive elements
   - Keyboard navigation throughout
   - Color contrast meets 4.5:1 ratio

2. **Security hardening**
   - CSRF protection on admin write endpoints
   - Rate limiting on login (5 attempts/15 min/IP)
   - Verify all uploads validated by content type
   - Confirm secrets only in environment variables
   - Review RLS policies

3. **Performance optimization**
   - Image optimization (Next.js Image component)
   - Lazy loading for below-fold images
   - Minimize client-side JavaScript

4. **404 page**
   - Custom not-found page in skeuomorphic style
   - Helpful navigation back to home

5. **Motion & reduced motion**
   - Hover/press transitions (150-250ms)
   - Respect `prefers-reduced-motion`

6. **Cross-browser testing**
   - Chrome, Firefox, Safari, Edge
   - Mobile browsers

7. **Lighthouse audit**
   - Target 90+ on Accessibility
   - Target 90+ on Best Practices

### Verification Checklist
- [ ] Lighthouse Accessibility score ≥ 90
- [ ] Lighthouse Best Practices score ≥ 90
- [ ] All accessibility criteria pass
- [ ] Rate limiting works on login
- [ ] CSRF protection in place
- [ ] 404 page styled correctly
- [ ] Transitions respect reduced motion preference

---

## Phase 6: Launch (M6)

**Goal:** Final deployment and production verification.

### Tasks

1. **Production environment setup**
   - Verify production Supabase project settings
   - Ensure storage bucket is configured
   - Set production environment variables

2. **Seed production admin**
   - Run seed script with production credentials
   - Verify admin can log in

3. **Deploy to hosting**
   - Deploy to Vercel (or preferred host)
   - Configure custom domain if available

4. **Smoke testing**
   - Verify home page loads with settings from DB
   - Verify admin can log in
   - Add a test entry and confirm it appears on home page
   - Edit and delete the test entry
   - Test on mobile device

5. **Documentation**
   - Update README with setup instructions
   - Document environment variables needed
   - Add admin usage guide if needed

### Verification Checklist
- [ ] Site is live and accessible
- [ ] Admin can log in on production
- [ ] Can add entry that appears on home page
- [ ] All CRUD operations work
- [ ] Site works on mobile
- [ ] SSL certificate active

---

## Summary

| Phase | Milestone | Key Deliverables | Est. Time |
|-------|-----------|------------------|-----------|
| 1 | Setup & Design | Tailwind tokens, 5 base components, style guide | 2-3 days |
| 2 | Database & Auth | Schema, RLS, auth flow, route protection | 2-3 days |
| 3 | Admin Dashboard | Full CRUD, image upload, validation | 3-4 days |
| 4 | Public Home Page | Header, sections, responsive grid, live data | 2-3 days |
| 5 | Polish & QA | Accessibility, security, performance, 404 | 2-3 days |
| 6 | Launch | Deploy, seed admin, smoke test | 1 day |

**Total estimated time: 2.5-3 weeks**

---

## Next Steps

Ready to begin **Phase 1**? I'll:
1. Initialize Supabase locally and link to your project
2. Configure Tailwind with the skeuomorphic design tokens
3. Build the 5 base UI components
4. Create a style guide page to verify everything

Let me know when you're ready to proceed!
