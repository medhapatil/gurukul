# gurukul

A modern Kathak attendance experience for students and teachers.

## First phase

This repository contains a responsive **frontend demonstration** with two role-based experiences:
- **Student**: next class, personal attendance summary, illustrative check-in flow.
- **Teacher**: classes, QR preview, manual roster, attendance draft.

**Important:** all people, schedules, attendance counts, and QR content in this first phase are fictional demo data stored only in component state. There is no real authentication, database access, role authorization, or attendance persistence yet. Do not use for real school records.

## Palette

Royal Peacock `#064C46`, Midnight Peacock `#103B3D`, Deep Wine `#782E40`, Warm Ivory `#F7F0E5`, Antique Gold `#B58A50`, Muted Sage `#9AB9AC`.

The app's dark theme is the default; selected light/dark mode is remembered locally.

## Run locally

```bash
npm install
npm run dev
```

Visit http://localhost:3000.

## Next steps

1. Deploy frontend to Vercel.
2. Add the existing Supabase project's publishable URL and key as environment variables.
3. Configure Google sign-in and authorized callback/origins for this separate domain.
4. Implement **server-enforced** student/teacher/admin authorization, enrollment, schedules, sessions, roster, attendance, and audit trail using additive migrations with RLS. Never trust client role toggles for security.
5. Build short-lived, single-session check-in tokens and atomic attendance writes. The demo QR is intentionally not a live check-in credential.
6. Test privacy, duplicate scans, account linking, session eligibility, teacher permissions and manual corrections with fictitious accounts before enrolling any children.

## Privacy and rollout

- The demo does not collect real personal information.
- For a real pilot, obtain school approval and appropriate parental consent where necessary.
- The source repository should be private before storing nonpublic school code/configuration. Never commit secrets.
- This is a prototype; evaluate Vercel/Supabase free-tier and school/commercial-use eligibility before a production launch.
