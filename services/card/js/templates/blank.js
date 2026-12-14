// Blank Cards — a true from-scratch canvas. No pre-built fields or artwork: the base layout is
// just a solid background, and every design element (text, images, icons, shapes, QR/barcode)
// comes from the existing element toolbar (canvas-edit.js) that every template already exposes.
import {add, defCat, R} from './core.js';

defCat('blank', {
  le: 'Blank Cards', la: 'بطاقات فارغة', group: 'blank',
  title: ['Blank Cards', 'بطاقات فارغة'],
  desc: [
    'Start from an empty card and build your own design: add text, images, icons and shapes freely.',
    'ابدأ ببطاقة فارغة وصمّم بحرية كاملة: أضف نصوصًا وصورًا وأيقونات وأشكالًا كما تشاء.'
  ],
  fields: [], // no required ID-card fields — a pure design surface
  sample: {en: {}, ar: {}, custom: []}
});

/* Each "template" here is really just a starting background colour; palettes double as the
   "multiple background colours" the blank editor is asked for. Every colour is a soft, muted
   tone from the project's black / gold / white palette rather than a flat saturated fill. */
const BLANK_PALETTES = [
  {id: 'p0', c: {bg: '#ffffff', tx: '#17171a', mu: '#5a5a56', a: '#e6b000', c: '#e6b000', on: '#171717'}},
  {id: 'p1', c: {bg: '#faf7ef', tx: '#17171a', mu: '#5a5a56', a: '#e6b000', c: '#e6b000', on: '#171717'}},
  {id: 'p2', c: {bg: '#f1f1f3', tx: '#17171a', mu: '#5a5a56', a: '#e6b000', c: '#e6b000', on: '#171717'}},
  {id: 'p3', c: {bg: '#fff6d6', tx: '#17171a', mu: '#6b5e2a', a: '#cc9d00', c: '#cc9d00', on: '#171717'}},
  {id: 'p4', c: {bg: '#1c1c1e', tx: '#f4f4f5', mu: '#a6a49a', a: '#e6b000', c: '#e6b000', on: '#ffffff'}}
];

add('blank-card', 'blank', 'Blank Card', 'بطاقة فارغة',
  'A completely empty card — choose a background colour and design the rest yourself.',
  BLANK_PALETTES,
  (portrait, W, H) => [R(0, 0, W, H, 'bg')],
  (W, H) => [R(0, 0, W, H, 'bg')]
);
