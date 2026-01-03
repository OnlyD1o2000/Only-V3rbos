
let correct = 0;
let wrong = 0;


let verbs = JSON.parse(localStorage.getItem('verbs')) || [];
let currentIndex = 0;
let examMode = true;

function show(screenId) {
  document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
  document.getElementById(screenId).classList.add('active');
}

function goToPlay() {
  if (verbs.length === 0) {
    alert('Agrega verbos primero');
    return;
  }

  currentIndex = 0;
  correct = 0;
  wrong = 0;

  loadCard();
  show('play');
}


function updateScore() {
  document.getElementById('correct').textContent = correct;
  document.getElementById('wrong').textContent = wrong;
}


function goToAdd() {
  show('add');
  renderGrid();
}

function loadCard() {
  const verb = verbs[currentIndex];
  const card = document.querySelector('.card');

  // reset animación
  card.style.animation = 'none';
  card.offsetHeight; // truco para reiniciar animación
  card.style.animation = null;

  document.getElementById('playImage').src = verb.image;

  const input = document.getElementById('answer');
  const realBox = document.getElementById('realVerb');

  input.value = '';
  input.style.background = 'white';
  realBox.textContent = '';
}


function checkAnswer() {
  const verb = verbs[currentIndex];
  const input = document.getElementById('answer');
  const value = input.value.trim().toLowerCase();
  const real = verb.name.toLowerCase();

  document.getElementById('realVerb').textContent = verb.name;

  if (value === real) {
    input.style.background = '#b6f2c2';
    correct++;
  } else {
    input.style.background = '#f5b5b5';
    wrong++;
  }
}

function nextCard() {
  currentIndex++;

  if (currentIndex >= verbs.length) {
    showResult();
    return;
  }

  loadCard();
}

function showResult() {
  document.getElementById('finalCorrect').textContent = correct;
  document.getElementById('finalWrong').textContent = wrong;
  show('result');
}



function addVerb() {
  const name = prompt('Nombre del verbo en inglés:');
  if (!name) return;

  const fileInput = document.getElementById('fileInput');
  fileInput.click();

  fileInput.onchange = () => {
    const file = fileInput.files[0];
    const reader = new FileReader();
    reader.onload = () => {
      verbs.push({ name, image: reader.result });
      localStorage.setItem('verbs', JSON.stringify(verbs));
      renderGrid();
    };
    reader.readAsDataURL(file);
  };
}

function deleteVerb(index) {
  verbs.splice(index, 1);
  renderGrid();
}

function renderGrid() {
  const grid = document.getElementById('verbGrid');
  grid.innerHTML = '';

  verbs.forEach((v, index) => {
    const div = document.createElement('div');
    div.className = 'card';
    div.innerHTML = `
      <img src="${v.image}">
      <div>${v.name}</div>
      <button onclick="deleteVerb(${index})">Eliminar</button>
    `;
    grid.appendChild(div);
  });

  localStorage.setItem('verbs', JSON.stringify(verbs));
}

function goHome() {
  show('home');
}
