(() => {
  if (document.getElementById('health-trust-chatbot')) return;

  const knowledge = [
    { keys: ['appointment', 'book', 'schedule', 'slot'], answer: 'You can request an appointment from the Book Appointment page. Choose a doctor, visit mode, date, and time, then submit the form. <a href="/Trust-health/book-appointment/">Book an appointment</a>.' },
    { keys: ['doctor', 'specialist', 'physician'], answer: 'The site lists cardiology, neurology, orthopedics, ENT, and general physicians. You can search doctors by name or filter by specialty on <a href="/Trust-health/find-doctors/">Find Doctors</a>.' },
    { keys: ['department', 'service', 'specialt'], answer: 'Health Trust currently presents primary care, cardiology, neurology, orthopedics, ENT, urgent care, and virtual care information.' },
    { keys: ['emergency', 'urgent', '911', 'chest pain', 'severe'], answer: 'For sudden chest pain, severe symptoms, or an emergency, call 911 immediately or visit <a href="/Trust-health/emergency/">Emergency Care</a>. This chatbot cannot assess emergencies.' },
    { keys: ['address', 'location', 'where', 'manhattan', 'brooklyn'], answer: 'The website lists Manhattan Medical Center at 300 Pasteur Dr, Suite 400, and also references Manhattan, Midtown, and Brooklyn care locations. See <a href="/Trust-health/about/">About Health Trust</a> for the current site information.' },
    { keys: ['hour', 'open', 'time'], answer: 'The site lists office hours as Monday–Friday, 11 AM–2 PM. Emergency Care is presented as available 24/7. Please confirm current hours with the hospital before traveling.' },
    { keys: ['insurance', 'hsa', 'fsa'], answer: 'The Home page states that major insurance and HSA/FSA are accepted. Coverage can vary, so confirm eligibility with the hospital or your insurer.' },
    { keys: ['virtual', 'telehealth', 'video'], answer: 'The site describes 24/7 video consultations and virtual nurse triage. Visit <a href="/Trust-health/ai-assistant/">AI Assistant</a> or <a href="/Trust-health/book-appointment/">Book Appointment</a> to continue.' },
    { keys: ['health overview', 'record', 'prescription', 'lab result'], answer: 'Health Overview presents visit information, prescriptions, lab-related content, and care summaries. Open <a href="/Trust-health/health-overview/">Health Overview</a> for the page.' },
    { keys: ['ai', 'assistant', 'symptom', 'medication', 'diagnos', 'medical advice'], answer: 'The AI Assistant is for preparing for visits and explaining records. It is not a diagnosis or emergency service. For severe symptoms call 911; for non-emergency concerns, speak with a qualified clinician.' },
    { keys: ['contact', 'callback', 'message', 'support'], answer: 'Use the contact section on the Home page to request a callback. The site describes insurance support, appointment confirmation, and a care-coordinator callback workflow.' },
    { keys: ['about', 'health trust', 'docuverse'], answer: 'About describes Health Trust as a connected care network bringing primary care, cardiology, neurology, orthopedics, ENT, and urgent triage together. Read <a href="/Trust-health/about/">About Health Trust</a>.' }
  ];

  const style = document.createElement('style');
  style.textContent = `
    #health-trust-chatbot{position:fixed;right:20px;bottom:20px;z-index:60;font-family:Instrument Sans,Arial,sans-serif;color:#181D19}
    #health-trust-chatbot *{box-sizing:border-box}
    .ht-chat-launch{border:0;border-radius:9999px;background:#00613A;color:#fff;box-shadow:0 8px 28px rgba(0,33,17,.2);padding:12px 18px;font-weight:600;cursor:pointer}
    .ht-chat-panel{display:none;width:min(360px,calc(100vw - 32px));height:min(520px,calc(100vh - 110px));background:#fff;border:1px solid #BECABF;border-radius:18px;box-shadow:0 16px 50px rgba(0,33,17,.2);overflow:hidden;flex-direction:column}
    .ht-chat-panel.is-open{display:flex}
    .ht-chat-head{background:#00613A;color:#fff;padding:14px 16px;display:flex;justify-content:space-between;align-items:center}
    .ht-chat-head strong{font-size:16px}.ht-chat-head small{display:block;opacity:.82;margin-top:3px}
    .ht-chat-close{background:transparent;color:#fff;border:0;font-size:22px;cursor:pointer;padding:2px 6px}
    .ht-chat-log{padding:14px;overflow:auto;display:flex;flex-direction:column;gap:10px;flex:1;background:#F6FBF4}
    .ht-chat-msg{max-width:88%;padding:10px 12px;border-radius:14px;font-size:14px;line-height:1.45}.ht-chat-msg.bot{background:#fff;border:1px solid #DAE6DA;align-self:flex-start}.ht-chat-msg.user{background:#00613A;color:#fff;align-self:flex-end}
    .ht-chat-msg a{color:#00613A;font-weight:600}.ht-chat-msg.user a{color:#fff}
    .ht-chat-suggestions{display:flex;gap:6px;flex-wrap:wrap;padding:0 14px 10px;background:#F6FBF4}.ht-chat-suggestions button{border:1px solid #BECABF;background:#fff;border-radius:999px;padding:6px 9px;font-size:12px;cursor:pointer}
    .ht-chat-form{display:flex;gap:8px;padding:10px;border-top:1px solid #BECABF;background:#fff}.ht-chat-form input{min-width:0;flex:1;border:1px solid #BECABF;border-radius:999px;padding:10px 12px}.ht-chat-form button{border:0;border-radius:999px;background:#00613A;color:#fff;padding:0 14px;font-weight:600;cursor:pointer}
    @media(max-width:640px){#health-trust-chatbot{right:12px;bottom:12px}.ht-chat-launch{padding:11px 14px}.ht-chat-panel{width:calc(100vw - 24px);height:min(560px,calc(100vh - 90px))}}
  `;
  document.head.appendChild(style);

  const root = document.createElement('div');
  root.id = 'health-trust-chatbot';
  root.innerHTML = `
    <button class="ht-chat-launch" type="button" aria-expanded="false" aria-controls="ht-chat-panel">Ask Health Trust</button>
    <section id="ht-chat-panel" class="ht-chat-panel" aria-label="Health Trust chatbot">
      <header class="ht-chat-head"><div><strong>Health Trust Assistant</strong><small>Answers from this website</small></div><button class="ht-chat-close" type="button" aria-label="Close chatbot">×</button></header>
      <div class="ht-chat-log" aria-live="polite"></div>
      <div class="ht-chat-suggestions"><button type="button">How do I book?</button><button type="button">Find a doctor</button><button type="button">Emergency help</button></div>
      <form class="ht-chat-form"><input aria-label="Ask Health Trust" placeholder="Ask about the hospital…" autocomplete="off"><button type="submit">Send</button></form>
    </section>`;
  document.body.appendChild(root);

  const launch = root.querySelector('.ht-chat-launch');
  const panel = root.querySelector('.ht-chat-panel');
  const close = root.querySelector('.ht-chat-close');
  const log = root.querySelector('.ht-chat-log');
  const form = root.querySelector('.ht-chat-form');
  const input = root.querySelector('input');
  const addMessage = (html, type) => { const item = document.createElement('div'); item.className = `ht-chat-msg ${type}`; item.innerHTML = html; log.appendChild(item); log.scrollTop = log.scrollHeight; };
  const answer = (question) => {
    const normalized = question.toLowerCase();
    const match = knowledge.find((item) => item.keys.some((key) => normalized.includes(key)));
    return match?.answer ?? 'I can answer questions about the hospital information published on this website. Try asking about appointments, doctors, services, locations, hours, insurance, virtual care, Health Overview, or emergency care. For medical advice, contact a qualified clinician.';
  };
  const ask = (question) => { const value = question.trim(); if (!value) return; addMessage(value.replace(/[<>&]/g, (char) => ({'<':'&lt;','>':'&gt;','&':'&amp;'}[char])), 'user'); addMessage(answer(value), 'bot'); input.value = ''; };
  addMessage('Hello. I can help with hospital information from this website. I cannot diagnose or replace a clinician.', 'bot');
  launch.addEventListener('click', () => { const open = !panel.classList.contains('is-open'); panel.classList.toggle('is-open', open); launch.setAttribute('aria-expanded', String(open)); if (open) input.focus(); });
  close.addEventListener('click', () => { panel.classList.remove('is-open'); launch.setAttribute('aria-expanded', 'false'); launch.focus(); });
  form.addEventListener('submit', (event) => { event.preventDefault(); ask(input.value); });
  root.querySelectorAll('.ht-chat-suggestions button').forEach((button) => button.addEventListener('click', () => ask(button.textContent)));
})();
