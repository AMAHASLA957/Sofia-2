// ==== Модалки и услуги ====
function openService(type) {
  const modal = document.getElementById('serviceModal');
  const title = document.getElementById('serviceTitle');
  const desc = document.getElementById('serviceDescription');
  const serviceInputMain = document.getElementById('selectedService');
  const serviceInputModal = document.getElementById('modalSelectedService');
  const bodyContent = document.getElementById('mainContent');

  const services = {
    lila: { title: 'Игра “Лила”', desc: 'Погружение в древнюю философскую игру, раскрывающую жизненные уроки и направления роста.' },
    consult: { title: 'Индивидуальная консультация', desc: 'Работа один на один с психологом для анализа внутреннего состояния и поиска решений.' },
    group: { title: 'Групповая сессия', desc: 'Совместная проработка в команде — энергия группы усиливает эффект осознания.' }
  };

  title.textContent = services[type].title;
  desc.textContent = services[type].desc;

  serviceInputMain.value = services[type].title;
  serviceInputModal.value = services[type].title;

  bodyContent.classList.add('blur-background');
  modal.style.display = 'block';
  setTimeout(() => modal.classList.add('show'), 10);
}

function closeService() {
  const modal = document.getElementById('serviceModal');
  const bodyContent = document.getElementById('mainContent');

  modal.classList.remove('show');
  bodyContent.classList.remove('blur-background');
  setTimeout(() => { modal.style.display = 'none'; }, 500);
}

// Закрытие при клике вне модалки
window.onclick = function(event) {
  const modal = document.getElementById('serviceModal');
  if (event.target === modal) closeService();
}

// ==== Отправка формы в модалке ====
document.getElementById('modalForm').addEventListener('submit', function(e){
  e.preventDefault();
  const form = e.target;

  fetch(form.action, {
    method:'POST',
    body: new FormData(form),
    headers:{'Accept':'application/json'}
  })
  .then(response=>{
    if(response.ok){
      closeService();
      setTimeout(()=> window.location.href="thankyou.html", 500);
    } else alert("Ошибка отправки. Попробуйте ещё раз.");
  })
  .catch(()=> alert("Ошибка сети. Попробуйте ещё раз."));
});

// ==== Отправка формы на странице (не модалка) ====
document.getElementById('requestForm').addEventListener('submit', function(e){
  e.preventDefault();
  const form = e.target;

  fetch(form.action, {
    method:'POST',
    body: new FormData(form),
    headers:{'Accept':'application/json'}
  })
  .then(response=>{
    if(response.ok){
      window.location.href="thankyou.html";
    } else alert("Ошибка отправки. Попробуйте ещё раз.");
  })
  .catch(()=> alert("Ошибка сети. Попробуйте ещё раз."));
});
