PRD: Jerome's Portfolio Website

Version 1.0 | Date: December 17, 2026 | Owner: Jerome
1. Overview

A personal portfolio website for Jerome, an aspiring developer. Visitors see a home page with Jerome's name at the very top, his short description ("Aspiring Developer") directly beneath it, and three content sections: Projects, Events and Certifications. Every entry in those sections is a photo with a caption.

Content is managed through a private admin dashboard backed by a database. Only Jerome can log in as admin. Any add, edit or delete made in the dashboard appears on the public home page.

The site uses a blue and white color palette and a skeuomorphic visual style.
Assumptions (please confirm or correct)

    "User accounts" means the account system exists, but only one admin account (Jerome) has privileges. Public visitors browse without an account. Public sign-up is not offered in v1.
    Entries have a photo and a caption only. No links, dates or categories in v1.
    The site is a single public home page plus a login page and admin dashboard.
    Tech stack is not specified. A suggestion is in section 9.

2. Goals
#	Goal	Measure of success
G1	Present Jerome's identity clearly	Name and description visible without scrolling on desktop and mobile
G2	Showcase work and achievements	Projects, Events and Certifications each render as their own section on the home page
G3	Let Jerome update content without code changes	Add, edit and delete work from the dashboard, and changes show on the home page
G4	Keep admin access private	Only Jerome's account can reach the dashboard or change data
G5	Deliver a distinctive look	Consistent blue/white skeuomorphic design across all pages
Non-goals (v1)

    Public visitor registration, comments or likes
    Blog, contact form, analytics
    Multiple admins or role management UI
    Links, dates or tags on entries

3. User Stories
Visitor

    As a visitor, I want to see Jerome's name and role immediately, so I know whose site this is.
    As a visitor, I want to browse Projects, Events and Certifications on one page, so I can understand his work quickly.
    As a visitor, I want each entry to show a photo and caption, so I can see what it is at a glance.
    As a visitor on a phone, I want the page to be readable and usable, so I can view it anywhere.

Admin (Jerome)

    As Jerome, I want to log in with a private account, so no one else can change my site.
    As Jerome, I want to add an entry to Projects, Events or Certifications by uploading a photo and writing a caption, so I can grow my portfolio.
    As Jerome, I want to edit an entry's photo or caption, so I can fix mistakes or update it.
    As Jerome, I want to delete an entry, so I can remove outdated items.
    As Jerome, I want my changes to appear on the home page right away, so I can confirm they look right.
    As Jerome, I want to log out, so my session is closed on shared devices.

4. Features and Acceptance Criteria
F1. Home page header

    Jerome's name is the first visible element at the very top of the home page.
    "Aspiring Developer" appears directly below the name.

Acceptance criteria

    The name "Jerome" is above all other content, including any navigation.
    "Aspiring Developer" is immediately below the name with no other element between them.
    Both are visible without scrolling at 360px and 1440px viewport widths.
    Name and description come from site settings in the database, so they can be changed later (default values: "Jerome", "Aspiring Developer").

F2. Home page sections

Three sections in this order: Projects, Events, Certifications.

Acceptance criteria

    Each section has a visible heading with its name.
    Each section lists all of its entries, newest first.
    Each entry shows its photo and caption.
    A section with no entries shows a friendly empty-state message instead of a blank area.
    Images load lazily and have alt text derived from the caption.
    Layout is a responsive grid: 1 column on mobile, 2 on tablet, 3 on desktop.

F3. User accounts and admin login

    Accounts are stored in the database with hashed passwords.
    One account has the admin role: Jerome's.
    There is no public sign-up route.

Acceptance criteria

    The login page accepts email and password.
    Passwords are stored hashed (bcrypt or argon2), never in plain text.
    Wrong credentials show a generic error ("Invalid email or password").
    Repeated failed logins are rate limited (for example, 5 attempts per 15 minutes per IP).
    Only a user with role admin can open /admin pages or call admin API endpoints. Everyone else gets a redirect to login (pages) or 401/403 (API).
    The admin account is created by a seed script using credentials from environment variables, not hardcoded in source.
    Sessions use secure, HTTP-only cookies and expire after a set period (for example, 7 days).
    A logout action ends the session.

F4. Admin dashboard (CRUD)

A dashboard where Jerome manages entries for all three sections.

Acceptance criteria

    The dashboard lists entries grouped by section, showing thumbnail and caption.
    Add: a form with section selector, photo upload and caption. Photo and caption are both required.
    Edit: Jerome can change the caption, photo and section of an existing entry.
    Delete: requires a confirmation step. Deleting removes the database record and the stored image file.
    Photo upload accepts JPG, PNG and WebP, up to 5 MB. Other types and larger files are rejected with a clear message.
    Caption has a maximum length (for example, 200 characters) with a live character counter.
    Form validation runs on both client and server.
    A success or error message appears after every action.
    A "View site" link opens the home page.

F5. Live sync between dashboard and home page

Acceptance criteria

    The home page reads entries from the database on each request (or revalidates on every admin change).
    After add, edit or delete, a page refresh on the home page shows the change. No redeploy is needed.
    No stale content remains after 5 seconds or less from a successful admin action.

F6. Security and quality baseline

Acceptance criteria

    All database access uses parameterized queries or an ORM.
    Admin write endpoints require CSRF protection.
    Uploaded files are renamed server-side and validated by content type, not only by extension.
    Secrets live in environment variables only.
    Pages score 90 or higher on Lighthouse for Accessibility and Best Practices.

5. Design Guidelines
5.1 Color palette (Blue and White)
Role	Color	Hex (suggested)
Primary blue	Royal blue	#1E5AA8
Deep blue (shadows, text on light)	Navy	#0F2F5C
Light blue (highlights, panels)	Sky	#8EC5FF
Pale blue (page background tint)	Ice	#E6F1FF
White (cards, surfaces)	White	#FFFFFF
Soft white (inner surfaces)	Off-white	#F7FAFF

Rules:

    Use blue and white only for the interface. No additional accent hues, except red-toned error and green-toned success states used sparingly in messages.
    Body text: navy on white or ice. Contrast ratio is at least 4.5:1.
    White text only on primary blue or navy.

5.2 Visual style: Skeuomorphism

The interface imitates real physical objects through depth, texture and light.

    Light source: top-left, consistent on every element. Highlights on the top and left edges, shadows on the bottom and right.
    Cards and photos: presented as printed photos or framed pictures, with a white border, soft drop shadow and a slight lift on hover.
    Buttons: raised, glossy, with a blue gradient, inner highlight and bottom shadow. On press they sink (inset shadow, 2px shift down).
    Inputs: inset fields that look recessed, with an inner shadow and a subtle blue glow on focus.
    Section headings: styled as embossed plaques or labels with a subtle bevel.
    Backgrounds: a soft blue surface with a faint texture (for example, brushed paper or fine noise) in ice and sky tones.
    Header block: name and description set on a raised plate or panel. The name is large and embossed (light text-shadow above, dark below).
    Admin dashboard: same style, with a control-panel feel (raised table rows, switch-like delete buttons).
    Motion: short (150 to 250 ms) ease transitions for hover and press. Respect prefers-reduced-motion.

5.3 Typography

    Name: bold serif or rounded display font, 48 to 72px desktop, 36 to 44px mobile.
    Description: medium sans-serif, 20 to 24px.
    Body and captions: clean sans-serif (for example Inter or system UI), 16px minimum.

5.4 Layout and accessibility

    Mobile-first, breakpoints at 640px, 1024px and 1280px.
    Maximum content width of 1200px, centered.
    Every interactive element has a visible focus ring (light blue outer ring).
    Skeuomorphic effects must not reduce legibility. Text keeps required contrast over textures.
    Alt text on all images, labels on all form fields, keyboard operable throughout.

6. Data Model
6.1 Entities

User
Field	Type	Notes
id	UUID, PK	
email	string, unique, required	
password_hash	string, required	bcrypt or argon2
role	enum(admin, user)	Only Jerome is admin
created_at	timestamp	

Entry
Field	Type	Notes
id	UUID, PK	
section	enum(project, event, certification)	Required, indexed
caption	string (max 200), required	
image_url	string, required	Path or URL of stored photo
created_by	UUID, FK to User.id	
created_at	timestamp	Used for newest-first order
updated_at	timestamp	

SiteSettings (single row)
Field	Type	Notes
id	integer, PK	Always 1
owner_name	string	Default "Jerome"
tagline	string	Default "Aspiring Developer"

Session (if the chosen auth library requires it)
Field	Type	Notes
id	string, PK	
user_id	UUID, FK	
expires_at	timestamp	
6.2 Relationships

    User 1 to many Entry (via created_by).
    User 1 to many Session.

6.3 Storage

    Relational database (PostgreSQL or SQLite for a small site).
    Images stored in object storage or a local uploads directory, with only the path stored in the database.

7. Pages and Routes
7.1 Pages
Route	Access	Purpose
/	Public	Home page: name, description, Projects, Events, Certifications
/login	Public	Admin login form
/admin	Admin only	Dashboard overview with entries by section
/admin/entries/new	Admin only	Add entry form
/admin/entries/:id/edit	Admin only	Edit entry form
*	Public	Friendly 404 page in the same style
7.2 API endpoints
Method	Route	Access	Purpose
GET	/api/entries?section=	Public	List entries (optionally by section)
POST	/api/auth/login	Public	Log in
POST	/api/auth/logout	Authenticated	Log out
POST	/api/admin/entries	Admin	Create entry with photo upload
PUT	/api/admin/entries/:id	Admin	Update entry
DELETE	/api/admin/entries/:id	Admin	Delete entry and its image
8. Milestone Plan
#	Milestone	Deliverables	Done when
M1	Setup and design foundation	Repo, project scaffold, environment config, color tokens, skeuomorphic base components (button, card, input, plaque)	Style guide page renders all base components in blue and white
M2	Database and auth	Schema and migrations, admin seed script, login and logout, route protection, rate limiting	Only the admin can reach /admin; non-admins are blocked
M3	Admin dashboard	Entry list, add, edit, delete, image upload with validation, confirmation and messages	All F4 criteria pass
M4	Public home page	Header with name and tagline, three sections, empty states, responsive grid, live data from database	F1, F2 and F5 criteria pass
M5	Polish and QA	Accessibility pass, performance tuning, security checks, cross-browser and mobile testing, 404 page	F6 criteria pass; Lighthouse targets met
M6	Launch	Production database and storage, hosting, domain, admin account seeded, smoke test	Site is live and Jerome can add an entry that appears on the home page

Suggested pacing for a solo developer: M1 (2 to 3 days), M2 (2 to 3 days), M3 (3 to 4 days), M4 (2 to 3 days), M5 (2 to 3 days), M6 (1 day). Roughly 2.5 to 3 weeks.
9. Suggested Tech Stack (optional)

    Framework: Next.js (React) with server-rendered pages
    Database: PostgreSQL (or SQLite for a minimal setup) with Prisma ORM
    Auth: Auth.js or a session-cookie implementation with argon2 hashing
    Image storage: S3-compatible bucket or Cloudinary
    Styling: Tailwind CSS with custom tokens for the skeuomorphic effects
    Hosting: Vercel or similar

10. Open Questions

    Should visitors ever be able to create accounts, or is the account system admin-only?
    Do you want entries to eventually include links, dates or categories?
    Should entries be manually orderable, or is newest-first enough?
    Do you have a domain name, and a preferred hosting provider?
    Do you want a photo of yourself or a logo in the header?
