import { exhibits } from './exhibits.js?v=4';

const params = new URLSearchParams(location.search);
const exhibit = exhibits.find(item => item.id === params.get('exhibit')) ?? exhibits[0];

function assetUrl(name) {
  return 'assets/' + name + '.webp';
}

function makeImage(name, className) {
  const image = document.createElement('img');
  image.src = assetUrl(name);
  image.alt = '';
  if (className) image.className = className;
  return image;
}

function makeLabel(text, className) {
  const label = document.createElement('span');
  label.className = className;
  label.textContent = text;
  return label;
}

function makeStage([imageName, label], hasNext) {
  const item = document.createElement('li');
  item.className = 'object';

  const figure = document.createElement('figure');
  const art = document.createElement('span');
  art.className = 'object-art';

  art.append(makeImage(imageName));

  const caption = document.createElement('figcaption');
  caption.className = 'object-label';
  caption.textContent = label;
  figure.append(art, caption);
  item.append(figure);

  if (hasNext) {
    const arrow = document.createElement('span');
    arrow.className = 'sequence-arrow';
    arrow.setAttribute('aria-hidden', 'true');
    arrow.textContent = '→';
    item.append(arrow);
  }
  return item;
}

function showGallery() {
  document.title = 'Everyday Things';
  document.querySelector('.everyday-things').classList.add('gallery-view');
  document.querySelector('#exhibit-toolbar').hidden = true;
  document.querySelector('#exhibit-tile').hidden = true;
  document.querySelector('#exhibit-workbench').hidden = true;

  const gallery = document.querySelector('#exhibit-gallery');
  for (const item of exhibits) {
    const card = document.createElement('a');
    card.className = 'gallery-card';
    card.dataset.color = item.color;
    card.href = '?exhibit=' + item.id;

    card.setAttribute('aria-label', item.title);
    card.append(
      makeLabel(item.category, 'gallery-category'),
      makeImage(item.image, 'gallery-card-art'),
      makeLabel(item.title, 'gallery-card-title'),
    );
    gallery.append(card);
  }
  document.querySelector('#gallery-header').hidden = false;
  gallery.hidden = false;
}

function showExhibit() {
  document.title = 'Everyday Things · ' + exhibit.title;
  document.querySelector('#exhibit-tile').dataset.color = exhibit.color;
  const tileTitle = document.querySelector('#exhibit-title');
  const tileImage = document.querySelector('#exhibit-image');
  const tileIntro = document.querySelector('#exhibit-material-intro');
  const tileDescription = document.querySelector('#exhibit-description');
  const instruction = document.querySelector('#material-instruction');
  const picker = document.querySelector('#material-picker');
  const objects = document.querySelector('#material-objects');
  const detail = document.querySelector('#material-detail');
  const sequence = document.querySelector('#material-sequence');
  const back = document.querySelector('#materials-back');
  const toolbarBack = document.querySelector('.toolbar-back');
  let selectedButton;

  function updateTile({ title, image, imageAlt, description, intro = '' }) {
    tileTitle.textContent = title;
    tileImage.src = assetUrl(image);
    tileImage.alt = imageAlt;
    tileIntro.textContent = intro;
    tileIntro.hidden = !intro;
    tileDescription.textContent = description;
  }

  updateTile(exhibit);

  for (const [id, material] of Object.entries(exhibit.materials)) {
    const [imageName, stageLabel] = material.sequence[0];
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'object';
    button.dataset.material = id;
    const art = document.createElement('span');
    art.className = 'object-art';
    art.append(makeImage(material.image ?? imageName));
    button.append(art, makeLabel(material.label ?? stageLabel, 'object-label'));
    objects.append(button);
  }

  picker.addEventListener('click', event => {
    const button = event.target.closest('button[data-material]');
    if (!button) return;

    selectedButton = button;
    const material = exhibit.materials[button.dataset.material];
    const [imageName, stageLabel] = material.sequence[0];
    updateTile({
      title: material.title,
      image: material.image ?? imageName,
      imageAlt: material.label ?? stageLabel,
      description: material.explanation,
      intro: material.intro,
    });
    sequence.replaceChildren(...material.sequence.map((stage, position) =>
      makeStage(stage, position < material.sequence.length - 1)));
    instruction.hidden = true;
    picker.hidden = true;
    detail.hidden = false;
    back.disabled = false;
    tileTitle.focus();
  });

  function showMaterialPicker() {
    updateTile(exhibit);
    instruction.hidden = false;
    detail.hidden = true;
    back.disabled = true;
    picker.hidden = false;
    selectedButton?.focus();
    selectedButton = undefined;
  }

  back.addEventListener('click', showMaterialPicker);

  toolbarBack.addEventListener('click', event => {
    if (detail.hidden) return;
    event.preventDefault();
    showMaterialPicker();
  });
}

if (params.get('view') === 'menu') {
  showGallery();
} else {
  showExhibit();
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
