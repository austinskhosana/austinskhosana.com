// The 3D model for any word Kale knows, or any emoji that stands for one.
import * as THREE from '../vendor/three.module.min.js';
import { creatures } from './creatures.js';
import { scenery } from './scenery.js';
import { sculpt } from './sculpt.js';
import { things } from './things.js';
import { nouns } from './words.js';

const all = {...things,...scenery,...creatures};
// Words that share a model: "bunny" and "rabbit".
const same = {
  kitten:'cat', puppy:'dog', pony:'horse', lamb:'sheep', hen:'chicken', bunny:'rabbit', cheetah:'leopard', alligator:'crocodile', tortoise:'turtle', 't-rex':'dinosaur', trex:'dinosaur', dino:'dinosaur',
  ladybug:'ladybird', fries:'chip', caterpillar:'bug', king:'prince', queen:'princess', hero:'superhero', poop:'poo', biscuit:'cookie', donut:'doughnut', candy:'sweet', aeroplane:'plane', airplane:'plane', spaceship:'ufo', lorry:'truck',
  motorcycle:'motorbike', bicycle:'bike', broomstick:'broom', sledge:'sled', 'soccer-ball':'football', ball:'football', 'teddy-bear':'teddy', toy:'teddy', gift:'present', gem:'diamond', jewel:'diamond', crystal:'diamond',
};
const wordFor = new Map();
for (const [word, face] of nouns) if (!wordFor.has(face)) wordFor.set(face.replace('\ufe0f',''),word);
// More emoji that a game Claude writes is likely to use.
for (const [faces, word] of [['🌲🎄','tree'],['🚗🏎🚙','taxi'],['🦊','fox'],['🐱😺','cat'],['🐶','dog'],['🐴','horse'],['🐮','cow'],['🐷','pig'],['🐰','rabbit'],['🐭','mouse'],['🐵','monkey'],['🐯','tiger'],['🐻','bear'],['🐼','panda'],['🐸','frog'],['🐲🐉','dragon'],['🐤🐥🐣','chick'],['🐔🐓','chicken'],['🐳🐋','whale'],['🐠🐟🐡','fish'],['👾','monster'],['👽🛸','ufo'],['🌟✨','star'],['💖💗🩷','heart'],['🌺🌼','flower'],['🍏','apple'],['🥭','mango'],['🪵','tree'],['🧱','building'],['🏟','school'],['🧨','bomb'],['🥎⚾','tennis-ball'],['🏐','football']]) for (const face of faces) if (!wordFor.has(face)) wordFor.set(face,word);
wordFor.set('👽','alien');

export const wordOf = name => {
  const word = nouns.has(name) || all[name] ? name : wordFor.get(String(name).replace('\ufe0f',''));
  return same[word] ?? word;
};
export const hasModel = name => Boolean(all[wordOf(name)]);

// Shapes are made once and kept: a crowd of a hundred bananas is one shape.
const shapes = new Map();
export function shapeOf(name, version = 0) {
  const word = wordOf(name), key = word+version;
  if (!shapes.has(key)) {
    shapes.set(key,sculpt(all[word],version));
  }
  return shapes.get(key);
}
export const alive = name => Boolean(creatures[wordOf(name)]);
const vehicles = new Set(['train','bus','truck','tractor','motorbike','bike','ambulance','fire-engine','police-car','taxi','digger','plane','jet','helicopter','boat','ship','submarine','canoe','ufo']);
export const drives = name => vehicles.has(wordOf(name));

// A small picture of a model, for places that aren't 3D: the score, or the page a child colours in.
let booth = null;
const photos = new Map();
export function portrait(name, size) {
  const key = wordOf(name)+size;
  if (photos.has(key)) return photos.get(key);
  if (!booth) {
    const renderer = new THREE.WebGLRenderer({antialias:true, alpha:true, preserveDrawingBuffer:true});
    renderer.toneMapping = THREE.NeutralToneMapping;
    const scene = new THREE.Scene(), sun = new THREE.DirectionalLight('#fff6e6',2.7), model = new THREE.Mesh(undefined,modelSkin());
    sun.position.set(-2,4,5);
    scene.add(new THREE.HemisphereLight('#ffffff','#c9b8a8',1.9),sun,model);
    booth = {renderer, scene, model, camera:new THREE.PerspectiveCamera(22,1,.1,20)};
  }
  const {renderer, scene, model, camera} = booth;
  model.geometry = shapeOf(name);
  model.rotation.y = -.5;
  const {center, radius} = model.geometry.boundingSphere, gaze = center.clone().applyAxisAngle(new THREE.Vector3(0,1,0),-.5);
  camera.position.copy(gaze).add(new THREE.Vector3(0,.22,1).normalize().multiplyScalar(radius/Math.sin(11*Math.PI/180)*1.02));
  camera.lookAt(gaze);
  renderer.setSize(size,size,false);
  renderer.render(scene,camera);
  const picture = document.createElement('canvas');
  picture.width = picture.height = size;
  picture.getContext('2d').drawImage(renderer.domElement,0,0);
  photos.set(key,picture);
  return picture;
}

// A little light of its own keeps a model readable at night.
export const modelSkin = () => {
  const material = new THREE.MeshLambertMaterial({vertexColors:true, flatShading:true, side:THREE.DoubleSide});
  material.onBeforeCompile = shader => {
    shader.fragmentShader = shader.fragmentShader.replace('#include <emissivemap_fragment>','#include <emissivemap_fragment>\ntotalEmissiveRadiance += diffuseColor.rgb*.2;');
  };
  material.customProgramCacheKey = () => 'model';
  return material;
};
