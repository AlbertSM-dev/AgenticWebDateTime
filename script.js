// Update and render the current date/time and sample weather cards

// DATETIME: update display every second
(function datetimeUpdater(){
  const localEl = document.getElementById('datetime-local');
  const isoEl = document.getElementById('datetime-iso');

  function update(){
    const now = new Date();
    // e.g., Friday, Aug 13, 2026 — 18:41:29
    const local = new Intl.DateTimeFormat(undefined, {
      weekday: 'long', year: 'numeric', month: 'short', day: 'numeric',
      hour: '2-digit', minute: '2-digit', second: '2-digit'
    }).format(now);

    const iso = now.toISOString();
    if(localEl) localEl.textContent = local;
    if(isoEl) isoEl.textContent = iso;
  }

  update();
  setInterval(update, 1000);
})();

// WEATHER: sample cards (static data for demo)
(function renderSampleWeather(){
  const container = document.getElementById('weather-cards');
  if(!container) return;

  const sample = [
    { city: 'Copenhagen', temp: '18°C', condition: 'Partly Cloudy', humidity: '68%', wind: '12 km/h' },
    { city: 'Lisbon', temp: '25°C', condition: 'Sunny', humidity: '40%', wind: '9 km/h' },
    { city: 'Reykjavík', temp: '8°C', condition: 'Light Rain', humidity: '84%', wind: '20 km/h' }
  ];

  container.innerHTML = '';
  sample.forEach(w => {
    const card = document.createElement('article');
    card.className = 'weather-card card';

    const top = document.createElement('div');
    top.className = 'city-row';

    const name = document.createElement('div');
    name.className = 'city-name';
    name.textContent = w.city;

    const temp = document.createElement('div');
    temp.className = 'weather-temp';
    temp.textContent = w.temp;

    top.appendChild(name);
    top.appendChild(temp);

    const condition = document.createElement('div');
    condition.className = 'weather-condition';
    condition.textContent = w.condition;

    const meta = document.createElement('div');
    meta.className = 'weather-meta';
    meta.innerHTML = `<span>Humidity: ${w.humidity}</span><span>Wind: ${w.wind}</span>`;

    card.appendChild(top);
    card.appendChild(condition);
    card.appendChild(meta);

    container.appendChild(card);
  });
})();

// CONTACT: simple client-side handling
(function contactFormHandler(){
  const form = document.getElementById('contact-form');
  const status = document.getElementById('contact-status');
  if(!form) return;

  form.addEventListener('submit', function(e){
    e.preventDefault();
    const data = new FormData(form);
    const name = data.get('name') || 'Friend';

    // Simulate successful submission for demo purposes
    status.textContent = `Thanks, ${name}! Your message was received and we'll get back to you soon.`;

    // clear form fields after 'submission'
    form.reset();
    // optional: hide message after a while
    setTimeout(()=>{ status.textContent = ''; }, 7000);
  });
})();
