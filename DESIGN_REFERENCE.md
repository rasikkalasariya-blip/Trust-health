# Health Trust design reference

The authoritative visual source is `stitch_health_trust_design_system/`, the supplied Google Stitch export. Desktop references are available for Home, Find Doctors, Health Overview, Emergency Care, AI Assistant, About, and Book Appointment; matching mobile references are available for the same flows.

The runnable audit target is in `site/`. It preserves the exported HTML, Tailwind tokens, typography, spacing, colors, imagery, and interaction scripts. The only implementation correction made during QA was copying the supplied Home image set to `site/images/` because the Home entry point was moved to the site root and its original relative `images/...` URLs otherwise resolved to broken images.
