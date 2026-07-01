const revealEls = document.querySelectorAll('.reveal');
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) entry.target.classList.add('visible');
  });
}, { threshold: 0.14 });
revealEls.forEach(el => observer.observe(el));

const quizForm = document.getElementById('quizForm');
const quizResult = document.getElementById('quizResult');
quizForm.addEventListener('submit', (event) => {
  event.preventDefault();
  const data = Object.fromEntries(new FormData(quizForm));
  const scores = { paris: 0, cretace: 0, florence: 0 };
  if (data.experience === 'culture') scores.florence += 2;
  if (data.experience === 'nature') scores.cretace += 2;
  if (data.experience === 'elegance') scores.paris += 2;
  if (data.period === 'modern') scores.paris += 2;
  if (data.period === 'origins') scores.cretace += 2;
  if (data.period === 'renaissance') scores.florence += 2;
  if (data.mood === 'city') scores.paris += 1;
  if (data.mood === 'wild') scores.cretace += 1;
  if (data.mood === 'art') scores.florence += 1;
  if (data.activity === 'monuments') scores.paris += 1;
  if (data.activity === 'fauna') scores.cretace += 1;
  if (data.activity === 'museums') scores.florence += 1;
  const winner = Object.entries(scores).sort((a,b) => b[1] - a[1])[0][0];
  const messages = {
    paris: '<strong>Recommandation : Paris 1889.</strong> Parfait pour une expérience élégante, urbaine et culturelle autour de la Belle Époque et de la Tour Eiffel.',
    cretace: '<strong>Recommandation : Crétacé -65M.</strong> Idéal pour une aventure spectaculaire, sauvage et immersive au cœur d’une nature préhistorique.',
    florence: '<strong>Recommandation : Florence 1504.</strong> Le meilleur choix pour les passionnés d’art, d’architecture et de Renaissance italienne.'
  };
  quizResult.innerHTML = messages[winner];
});

const bookingForm = document.getElementById('bookingForm');
const bookingMessage = document.getElementById('bookingMessage');
bookingForm.addEventListener('submit', (event) => {
  event.preventDefault();
  const data = Object.fromEntries(new FormData(bookingForm));
  bookingMessage.textContent = `Demande validée : ${data.name}, votre pré-réservation pour ${data.destination} le ${data.date} a bien été enregistrée. Un conseiller temporel vous recontactera.`;
  bookingForm.reset();
});

const chatToggle = document.getElementById('chatToggle');
const chatClose = document.getElementById('chatClose');
const chatbot = document.getElementById('chatbot');
const chatForm = document.getElementById('chatForm');
const chatInput = document.getElementById('chatInput');
const chatMessages = document.getElementById('chatMessages');
const openChatHero = document.getElementById('openChatHero');

function openChat() {
  chatbot.classList.add('open');
  setTimeout(() => chatInput.focus(), 100);
}

chatToggle.addEventListener('click', () => chatbot.classList.toggle('open'));
if (openChatHero) openChatHero.addEventListener('click', openChat);
chatClose.addEventListener('click', () => chatbot.classList.remove('open'));

function addMessage(text, type) {
  const bubble = document.createElement('div');
  bubble.className = `${type} message`;
  bubble.textContent = text;
  chatMessages.appendChild(bubble);
  chatMessages.scrollTop = chatMessages.scrollHeight;
}

function agentReply(question) {
  const q = question.toLowerCase();
  if (q.includes('prix') || q.includes('tarif')) {
    return 'Nos tarifs premium commencent à 8 900 € pour Paris 1889, 9 700 € pour Florence 1504 et 12 500 € pour le Crétacé -65M. Le prix inclut briefing, équipement et accompagnement temporel.';
  }
  if (q.includes('paris') || q.includes('1889') || q.includes('eiffel')) {
    return 'Paris 1889 est idéal si vous aimez l’élégance, les monuments et l’ambiance Belle Époque. Je recommande cette destination pour une première expérience temporelle raffinée.';
  }
  if (q.includes('dinosaure') || q.includes('crétacé') || q.includes('nature')) {
    return 'Le Crétacé -65M est notre destination la plus aventureuse. Elle convient aux visiteurs attirés par la nature sauvage, les dinosaures et les sensations fortes, avec observation à distance sécurisée.';
  }
  if (q.includes('florence') || q.includes('renaissance') || q.includes('art') || q.includes('michel')) {
    return 'Florence 1504 est parfaite pour les passionnés d’art, de sculpture, d’architecture et de Renaissance. Vous y ressentirez l’énergie des ateliers et des grands maîtres italiens.';
  }
  if (q.includes('choisir') || q.includes('conseille') || q.includes('recommande')) {
    return 'Pour choisir : Paris 1889 pour le luxe urbain, Florence 1504 pour l’art, et le Crétacé pour l’aventure. Vous pouvez aussi faire le quiz pour obtenir une recommandation personnalisée.';
  }
  if (q.includes('sécurité') || q.includes('danger')) {
    return 'Chaque voyage inclut un briefing, une balise de retour, une assurance temporelle et un accompagnement. Les zones sensibles sont strictement encadrées.';
  }
  return 'Excellente question. En tant qu’assistant TimeTravel Agency, je vous conseille selon vos envies : culture, aventure, art, élégance ou découverte. Voulez-vous plutôt une expérience urbaine, artistique ou sauvage ?';
}

chatForm.addEventListener('submit', (event) => {
  event.preventDefault();
  const value = chatInput.value.trim();
  if (!value) return;
  addMessage(value, 'user');
  chatInput.value = '';
  setTimeout(() => addMessage(agentReply(value), 'bot'), 350);
});
