# Health Trust chatbot content

The chatbot is website-grounded and uses only content already published in the current site:

- Appointment booking: `/book-appointment/`
- Doctor directory and specialties: `/find-doctors/`
- Hospital overview and care network: `/about/`
- Emergency guidance and 911 escalation: `/emergency/`
- Virtual care and record-explanation context: `/ai-assistant/` and `/health-overview/`
- Home-page contact, office hours, location, callback, insurance, and service copy

It does not diagnose, prescribe, interpret test results, confirm medical emergencies, or invent hospital facts. Unknown questions receive a safe fallback. The current implementation is a local FAQ/retrieval chatbot; a production AI assistant would require an approved backend, a reviewed knowledge base, authentication/privacy controls, logging policy, rate limiting, and clinician/content-owner approval.
