const apiBase = 'http://localhost:3000';
const page = document.body.dataset.page;

const chatbotResponses = [
  { question: 'best time to visit', answer: 'Autumn and winter are great for most Indian destinations, with pleasant weather and clear skies.' },
  { question: 'travel budget', answer: 'Choose low budget for local trips, medium for coastal stays, and high for premium heritage or hill station packages.' },
  { question: 'safety tips', answer: 'Stay hydrated, avoid late-night travel alone, and keep copies of documents handy.' },
  { question: 'food recommendation', answer: 'Try local street food for authentic flavors and regional cuisine for a memorable experience.' },
  { question: 'vr experience', answer: 'Use the embedded video previews to explore destination highlights and scenic spots in 360-style mode.' }
];

const defaultPlaces = [
  {
    category: 'Beaches',
    name: 'Goa Sunset Beach',
    location: 'Goa',
    rating: 4.8,
    description: 'Golden sands, beachside cafés and vibrant nightlife.',
    image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=80',
    video: 'https://www.youtube.com/embed/4zgikj1L4oA'
  },
  {
    category: 'Temples',
    name: 'Varanasi Ganga Temple',
    location: 'Varanasi',
    rating: 4.7,
    description: 'Spiritual heart of India with ancient ghats and temples.',
    image: 'https://images.unsplash.com/photo-1564501049416-5c4f0abf44e5?auto=format&fit=crop&w=800&q=80',
    video: 'https://www.youtube.com/embed/7Z7Q2v3Ubqk'
  },
  {
    category: 'Hill Stations',
    name: 'Manali Valley',
    location: 'Himachal Pradesh',
    rating: 4.9,
    description: 'Snow-capped peaks, lush valleys and adventure trails.',
    image: 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=800&q=80',
    video: 'https://www.youtube.com/embed/8Zxj9rVLiZY'
  },
  {
    category: 'Heritage',
    name: 'Jaipur Pink City',
    location: 'Rajasthan',
    rating: 4.6,
    description: 'Majestic palaces, forts and cultural heritage.',
    image: 'https://images.unsplash.com/photo-1522293914938-a208a02e6b52?auto=format&fit=crop&w=800&q=80',
    video: 'https://www.youtube.com/embed/EaPIuU8vQ6k'
  },
  {
    category: 'Adventure',
    name: 'Rishikesh Rapids',
    location: 'Uttarakhand',
    rating: 4.8,
    description: 'White-water rafting, yoga retreats and thrilling river sports.',
    image: 'https://images.unsplash.com/photo-1500534623283-312aade485b7?auto=format&fit=crop&w=800&q=80',
    video: 'https://www.youtube.com/embed/OShO1hA5cMo'
  }
];

const galleryImages = [];

function init() {
  if (page === 'login') setupLogin();
  if (page === 'explore') setupExplore();
  if (page === 'plan') setupPlan();
  if (page === 'gallery') setupGallery();
  initializeChatbot();
}

function setupLogin() {
  const form = document.getElementById('loginForm');
  const loginMessage = document.getElementById('loginMessage');

  form.addEventListener('submit', async event => {
    event.preventDefault();
    const formData = new FormData(form);
    const userData = {
      fullName: formData.get('fullName'),
      email: formData.get('email'),
      phone: formData.get('phone'),
      aadhaar: formData.get('aadhaar'),
      dob: formData.get('dob'),
      location: formData.get('location')
    };

    try {
      const response = await fetch(`${apiBase}/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(userData)
      });
      const result = await response.json();
      if (result.success) {
        loginMessage.textContent = 'Login Successful. Welcome to SmartVoyage India!';
        loginMessage.classList.add('info-box');
        setTimeout(() => {
          window.location.href = 'dashboard.html';
        }, 1200);
      } else {
        loginMessage.textContent = result.message || 'Unable to complete login.';
      }
    } catch (error) {
      loginMessage.textContent = 'Unable to connect to backend. Please start the server.';
    }
  });
}

function setupExplore() {
  const categoryButtons = document.querySelectorAll('.category-btn');
  const placesGrid = document.getElementById('placesGrid');
  let places = defaultPlaces;

  const renderPlaces = (items) => {
    placesGrid.innerHTML = items.map(place => `
      <article class="place-card">
        <img src="${place.image}" alt="${place.name}" />
        <div class="place-content">
          <h3>${place.name}</h3>
          <p>${place.description}</p>
          <p class="rating">Rating: ${place.rating} ⭐</p>
          <div class="iframe-card">
            <iframe width="100%" height="220" src="${place.video}" title="${place.name} VR preview" frameborder="0" allowfullscreen></iframe>
          </div>
        </div>
      </article>
    `).join('');
  };

  categoryButtons.forEach(button => {
    button.addEventListener('click', () => {
      categoryButtons.forEach(btn => btn.classList.remove('active'));
      button.classList.add('active');
      const category = button.dataset.category;
      const filtered = category === 'All' ? places : places.filter(place => place.category === category);
      renderPlaces(filtered);
    });
  });

  fetch(`${apiBase}/places`)
    .then(resp => resp.json())
    .then(data => {
      if (data.success) places = data.places;
      renderPlaces(places);
    })
    .catch(() => renderPlaces(places));
}

function setupPlan() {
  const form = document.getElementById('planForm');
  const planResult = document.getElementById('planResult');

  form.addEventListener('submit', async event => {
    event.preventDefault();
    const formData = new FormData(form);
    const payload = {
      source: formData.get('source'),
      destination: formData.get('destination'),
      budget: formData.get('budget'),
      travelMode: formData.get('travelMode'),
      startDate: formData.get('startDate'),
      endDate: formData.get('endDate'),
      interests: formData.get('interests')
    };

    try {
      const response = await fetch(`${apiBase}/plan`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      const data = await response.json();
      if (data.success) renderPlan(data.plan);
    } catch (error) {
      planResult.innerHTML = '<div class="info-box">Unable to connect to backend. Start server or use mock plan locally.</div>';
      planResult.classList.remove('hidden');
    }
  });

  function renderPlan(plan) {
    planResult.innerHTML = `
      <div class="plan-summary">
        <h3>Smart Travel Plan</h3>
        <p><strong>From:</strong> ${plan.source} <strong>to</strong> ${plan.destination}</p>
        <p><strong>Mode:</strong> ${plan.travelMode} • <strong>Budget:</strong> ${plan.budget}</p>
        <p><strong>Trip length:</strong> ${plan.days} days • <strong>Estimated cost:</strong> ₹${plan.estimatedCost}</p>
      </div>
      <div class="plan-grid">
        <div class="plan-card">
          <h4>Itinerary</h4>
          ${plan.itinerary.map(item => `<p><strong>Day ${item.day}:</strong> ${item.activities.join(' | ')}</p>`).join('')}
        </div>
        <div class="plan-card">
          <h4>Hotel Suggestions</h4>
          <ul>${plan.hotels.map(hotel => `<li>${hotel}</li>`).join('')}</ul>
          <h4>Local Food</h4>
          <ul>${plan.food.map(food => `<li>${food}</li>`).join('')}</ul>
        </div>
      </div>
      <div class="weather-card">
        <h4>Weather Forecast</h4>
        <p>${plan.weather.destination} is expected to be ${plan.weather.forecast} at ${plan.weather.temperature}.</p>
      </div>
      <div class="alert-card">
        <h4>Travel Alerts</h4>
        <ul>${plan.alerts.map(alert => `<li>${alert}</li>`).join('')}</ul>
      </div>
    `;
    planResult.classList.remove('hidden');
  }
}

function setupGallery() {
  const form = document.getElementById('galleryForm');
  const galleryGrid = document.getElementById('galleryGrid');

  form.addEventListener('submit', event => {
    event.preventDefault();
    const formData = new FormData(form);
    const title = formData.get('title');
    const imageUrl = formData.get('imageUrl');

    galleryImages.unshift({ title, imageUrl, likes: 0, rating: Math.floor(Math.random() * 3) + 3 });
    renderGallery();
    form.reset();
  });

  function renderGallery() {
    if (!galleryImages.length) {
      galleryGrid.innerHTML = '<p class="info-box">Share your travel memories by uploading image links.</p>';
      return;
    }
    galleryGrid.innerHTML = galleryImages.map((item, index) => `
      <article class="memory-card">
        <img src="${item.imageUrl}" alt="${item.title}" />
        <div class="memory-body">
          <h3>${item.title}</h3>
          <p>Rating: ${'★'.repeat(item.rating)}${'☆'.repeat(5 - item.rating)}</p>
        </div>
        <div class="memory-footer">
          <button type="button" data-index="${index}" class="like-btn">Like (${item.likes})</button>
          <span>${item.rating}/5</span>
        </div>
      </article>
    `).join('');

    galleryGrid.querySelectorAll('.like-btn').forEach(button => {
      button.addEventListener('click', () => {
        const idx = Number(button.dataset.index);
        galleryImages[idx].likes += 1;
        renderGallery();
      });
    });
  }

  renderGallery();
}

function initializeChatbot() {
  const widget = document.createElement('section');
  widget.className = 'chatbot-widget';
  widget.innerHTML = `
    <div class="chatbot-header">
      <span>Travel Bot</span>
      <button type="button" id="closeBot" aria-label="Close chatbot">✕</button>
    </div>
    <div class="chatbot-body" id="chatBody">
      <div class="chat-message bot">Hi there! Ask me about travel tips, weather, budgets or destination highlights.</div>
    </div>
    <div class="chat-input">
      <input id="chatInput" placeholder="Ask about travel..." />
      <button id="sendChat" class="btn btn-primary">Send</button>
    </div>
  `;

  document.body.appendChild(widget);

  const chatBody = document.getElementById('chatBody');
  const chatInput = document.getElementById('chatInput');
  const sendChat = document.getElementById('sendChat');
  const closeBot = document.getElementById('closeBot');

  closeBot.addEventListener('click', () => widget.remove());

  function addMessage(text, sender) {
    const message = document.createElement('div');
    message.className = `chat-message ${sender}`;
    message.textContent = text;
    chatBody.appendChild(message);
    chatBody.scrollTop = chatBody.scrollHeight;
  }

  sendChat.addEventListener('click', () => handleChat(chatInput.value));
  chatInput.addEventListener('keyup', event => {
    if (event.key === 'Enter') handleChat(chatInput.value);
  });

  function handleChat(message) {
    const text = message.trim();
    if (!text) return;
    addMessage(text, 'user');
    chatInput.value = '';
    const lower = text.toLowerCase();
    const matched = chatbotResponses.find(item => lower.includes(item.question));
    const answer = matched ? matched.answer : 'Great question! SmartVoyage suggests exploring local culture, checking weather updates and finding the best travel route.';
    setTimeout(() => addMessage(answer, 'bot'), 500);
  }
}

window.addEventListener('DOMContentLoaded', init);
