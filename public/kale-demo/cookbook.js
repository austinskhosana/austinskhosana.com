const illustration = id => 'assets/' + id + '.webp';
const params = new URLSearchParams(location.search);
const recipeId = params.get('recipe');
if (params.get('view') === 'menu' || !Object.hasOwn(recipes, recipeId)) {
  showMenu();
} else {
  showRecipe(recipes[recipeId]);
}

function showMenu() {
  document.querySelector('.menu-toolbar').hidden = false;
  const grid = document.querySelector('#cookbook-menu-grid');
  for (const [id, recipe] of Object.entries(recipes)) {
    const card = document.createElement('a');
    card.className = 'cookbook-menu-card';
    card.href = '?recipe=' + id;
    card.style.setProperty('--dish-color', recipe.color);

    const category = document.createElement('span');
    category.textContent = recipe.category;
    const image = document.createElement('img');
    image.src = illustration(recipe.image);
    image.alt = '';
    const name = document.createElement('strong');
    name.textContent = recipe.title;
    card.append(category, image, name);
    grid.append(card);
  }
}

function showRecipe(recipe) {
  document.title = 'My First Cookbook · ' + recipe.title;
  const cookbook = document.querySelector('.cookbook');
  cookbook.classList.remove('menu-view');
  document.querySelector('.menu-toolbar').hidden = true;
  document.querySelector('#cookbook-menu').hidden = true;
  document.querySelector('.toolbar').hidden = false;
  document.querySelector('.recipe').hidden = false;
  document.querySelector('.workbench').hidden = false;
  document.querySelector('.recipe-label').textContent = recipe.category;
  const steps = recipe.steps;
  const title = document.querySelector('#step-title');
  const count = document.querySelector('#step-count');
  const instruction = document.querySelector('#step-instruction');
  const grownupNote = document.querySelector('#grownup-note');
  const objects = document.querySelector('#objects');
  const lesson = document.querySelector('#object-tip');
  const lessonText = document.querySelector('#object-tip-text');
  const stepList = document.querySelector('#steps');
  const familyDialog = document.querySelector('#family-dialog');
  const familyTitle = document.querySelector('#family-title');
  const familyMessage = document.querySelector('#family-message');
  const cancelSend = document.querySelector('#cancel-send');
  const confirmSend = document.querySelector('#confirm-send');
  const finishSend = document.querySelector('#finish-send');
  const recipeTitle = document.querySelector('#recipe-title');
  const recipeDescription = document.querySelector('#recipe-description');
  const recipeImage = document.querySelector('.recipe-art');
  const ingredientListElement = document.querySelector('#recipe-ingredients');
  recipeTitle.textContent = recipe.title;
  recipeDescription.textContent = recipe.description;
  recipeImage.src = illustration(recipe.image);
  recipeImage.alt = recipe.alt;
  ingredientListElement.replaceChildren(...recipe.ingredients.map(item => {
    const li = document.createElement('li');
    li.textContent = item;
    return li;
  }));
  const tapPrompt = 'Tap an object to learn about it.';
  let currentStep = 0;

  function makeObject([id, label, explanation]) {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'object';
    button.dataset.object = id;
    button.setAttribute('aria-pressed', 'false');
    button.setAttribute('aria-controls', 'object-tip');

    const art = document.createElement('span');
    art.className = 'object-art';

    const image = document.createElement('img');
    image.src = illustration(id);
    image.alt = '';
    image.draggable = false;
    art.append(image);

    const name = document.createElement('span');
    name.className = 'object-label';
    name.textContent = label;
    button.append(art, name);
    button.addEventListener('click', () => selectObject(button, explanation));
    return button;
  }

  function selectObject(button, explanation) {
    const wasSelected = button.getAttribute('aria-pressed') === 'true';
    const selected = objects.querySelector('[aria-pressed="true"]');
    selected?.setAttribute('aria-pressed', 'false');

    if (wasSelected) {
      resetLesson();
      return;
    }

    button.setAttribute('aria-pressed', 'true');
    lesson.dataset.selected = 'true';
    lessonText.textContent = explanation;
  }

  function resetLesson() {
    delete lesson.dataset.selected;
    lessonText.textContent = tapPrompt;
  }

  function updateFamilyDialog(sent) {
    familyTitle.textContent = sent ? 'Sent to a grown-up' : 'Send to a grown-up?';
    familyMessage.textContent = sent
      ? 'Your grown-up can find ' + recipe.title + ' in their Grownup app.'
      : 'Send ' + recipe.title + ' so a grown-up can make it with you.';
    cancelSend.hidden = sent;
    confirmSend.hidden = sent;
    finishSend.hidden = !sent;
  }

  const stepButtons = steps.map((step, index) => {
    const listItem = document.createElement('li');
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'step-button';
    button.textContent = index + 1;
    button.setAttribute('aria-label', 'Step ' + (index + 1) + ', ' + step.title);
    button.addEventListener('click', () => {
      if (index !== currentStep) showStep(index);
    });
    listItem.append(button);
    stepList.append(listItem);
    return button;
  });

  function showStep(index) {
    const step = steps[index];
    currentStep = index;
    count.textContent = 'Step ' + (index + 1) + ' of ' + steps.length;
    title.textContent = step.title;
    instruction.textContent = step.instruction;
    grownupNote.hidden = !step.grownup;
    objects.replaceChildren(...step.objects.map(makeObject));
    if (lesson.dataset.selected) resetLesson();

    stepButtons.forEach((button, position) => {
      if (position === index) {
        button.setAttribute('aria-current', 'step');
      } else {
        button.removeAttribute('aria-current');
      }
    });

  }

  document.querySelector('#send-to-family').addEventListener('click', () => {
    updateFamilyDialog(false);
    familyDialog.showModal();
  });

  confirmSend.addEventListener('click', () => {
    updateFamilyDialog(true);
    finishSend.focus();
  });

  showStep(0);
}

const helperBar = document.querySelector('#helper-bar');
const helperMic = document.querySelector('#helper-mic');
const helperListening = document.querySelector('#helper-listening');
const helperTime = document.querySelector('#helper-time');
const helperStatus = document.querySelector('#helper-status');
let listeningTimer = null;

function setListening(listening) {
  window.clearInterval(listeningTimer);
  listeningTimer = null;
  helperBar.toggleAttribute('data-listening', listening);
  helperListening.hidden = !listening;
  helperMic.setAttribute('aria-label', listening ? 'Stop listening' : 'Start listening');
  helperStatus.textContent = listening ? 'Listening.' : 'Stopped listening.';
  if (!listening) return;

  helperTime.textContent = '0:00';
  const startedAt = performance.now();
  listeningTimer = window.setInterval(() => {
    const seconds = Math.floor((performance.now() - startedAt) / 1000);
    const minutes = Math.floor(seconds / 60);
    helperTime.textContent = minutes + ':' + String(seconds % 60).padStart(2, '0');
  }, 250);
}

helperMic.addEventListener('click', () => setListening(listeningTimer === null));
helperMic.addEventListener('keydown', event => {
  if (event.key === 'Escape' && listeningTimer !== null) {
    event.preventDefault();
    setListening(false);
  }
});
document.addEventListener('visibilitychange', () => {
  if (document.hidden && listeningTimer !== null) setListening(false);
});
