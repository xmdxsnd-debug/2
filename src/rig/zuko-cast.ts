import {MAN, WOMAN, type Look} from './types';

const SKIN_FIRE = '#e2b594', SHADE_FIRE = '#c28f70';
const SKIN_WATER = '#c98e6c', SHADE_WATER = '#a36c4e';

export const ZUKO_KID: Look = {
  id: 'zukokid', name: 'ZUKO', stage: 'CHILD · FIRE NATION PALACE',
  build: {s: 0.52, w: 1.45, head: 1.4}, face: 'kid',
  skin: SKIN_FIRE, skinShade: SHADE_FIRE, hairStyle: 'short', hair: '#1c1817',
  beard: 'none', wrinkles: 0, iris: '#b57428',
  top: {kind: 'solid', base: '#8c2222', open: false, sleeve: 'long', collar: true},
  pants: '#2b2424', shoes: 'boots', shoeColor: '#3a221c', belt: '#c99b3b',
};

export const ZUKO_BANISHED: Look = {
  id: 'zukobanished', name: 'ZUKO', stage: 'AGE 16 · BANISHED PRINCE',
  build: {s: 0.92, w: 0.9, head: 1}, face: 'man',
  skin: SKIN_FIRE, skinShade: SHADE_FIRE, hairStyle: 'ponytail', hair: '#1c1817',
  beard: 'none', wrinkles: 0, iris: '#b57428',
  top: {kind: 'solid', base: '#591c1c', open: true, sleeve: 'long', collar: true},
  inner: '#2a2222', pants: '#262121', shoes: 'boots', shoeColor: '#2e1c18', belt: '#9e7830',
};

export const ZUKO_FIRELORD: Look = {
  ...ZUKO_BANISHED, id: 'zukofirelord', stage: 'FIRE LORD · REDEEMED',
  hairStyle: 'short',
  top: {kind: 'solid', base: '#9e1f1f', open: true, sleeve: 'long', collar: true},
  inner: '#d4a64a', belt: '#d4a64a',
};

export const IROH: Look = {
  id: 'iroh', name: 'IROH', stage: 'UNCLE · DRAGON OF THE WEST',
  build: {s: 0.96, w: 1.18, head: 1.02}, face: 'man',
  skin: SKIN_FIRE, skinShade: SHADE_FIRE, hairStyle: 'short', hair: '#7a7570', hairGrey: '#b5b0aa',
  beard: 'full', beardColor: '#8c8680', wrinkles: 2, iris: '#b57428',
  top: {kind: 'solid', base: '#6e2c26', open: true, sleeve: 'long', collar: true},
  inner: '#4a3d33', pants: '#362d28', shoes: 'boots', shoeColor: '#3a2a20', belt: '#8c6e3a',
};

export const OZAI: Look = {
  id: 'ozai', name: 'OZAI', stage: 'FIRE LORD',
  build: MAN, face: 'man',
  skin: SKIN_FIRE, skinShade: SHADE_FIRE, hairStyle: 'short', hair: '#171414',
  beard: 'goatee', beardColor: '#171414', wrinkles: 1, iris: '#c77f24',
  top: {kind: 'solid', base: '#781414', open: true, sleeve: 'long', collar: true},
  inner: '#1c1717', pants: '#1c1717', shoes: 'boots', shoeColor: '#261815', belt: '#d9a43b',
};

export const AZULA: Look = {
  id: 'azula', name: 'AZULA', stage: 'PRINCESS · FIRE NATION',
  build: {s: 0.88, w: 0.82, head: 0.98, waist: 0.5}, face: 'woman',
  skin: SKIN_FIRE, skinShade: SHADE_FIRE, hairStyle: 'bun', hair: '#171414',
  wrinkles: 0, iris: '#c77f24',
  top: {kind: 'solid', base: '#8a1c1c', open: false, sleeve: 'long', collar: true},
  pants: '#241c1c', shoes: 'boots', shoeColor: '#2e1a18', belt: '#c99b3b',
};

export const URSA: Look = {
  id: 'ursa', name: 'URSA', stage: 'MOTHER',
  build: WOMAN, face: 'woman',
  skin: SKIN_FIRE, skinShade: SHADE_FIRE, hairStyle: 'bun', hair: '#241c1a',
  wrinkles: 0, iris: '#b57428',
  top: {kind: 'solid', base: '#a63333', open: true, sleeve: 'long', collar: true},
  inner: '#d9b578', pants: '#4a2626', shoes: 'boots', shoeColor: '#3a221c',
};

export const AANG: Look = {
  id: 'aang', name: 'AANG', stage: 'THE AVATAR · AGE 12',
  build: {s: 0.72, w: 0.82, head: 1.05}, face: 'kid',
  skin: '#e8c09e', skinShade: '#c99b78', hairStyle: 'buzz', hair: '#c99b78',
  beard: 'none', wrinkles: 0, iris: '#5e564f',
  top: {kind: 'solid', base: '#d98a2b', open: true, sleeve: 'short'},
  inner: '#c95e24', pants: '#9e6b3b', shoes: 'boots', shoeColor: '#4f3824',
};

export const KATARA: Look = {
  id: 'katara', name: 'KATARA', stage: 'WATER TRIBE',
  build: {s: 0.86, w: 0.84, head: 0.98, waist: 0.45}, face: 'woman',
  skin: SKIN_WATER, skinShade: SHADE_WATER, hairStyle: 'braid', hair: '#2e221c',
  wrinkles: 0, iris: '#3c6e99',
  top: {kind: 'solid', base: '#2c5985', open: false, sleeve: 'long'},
  pants: '#244566', shoes: 'boots', shoeColor: '#3b332e',
};

export const SOKKA: Look = {
  id: 'sokka', name: 'SOKKA', stage: 'WATER TRIBE WARRIOR',
  build: {s: 0.92, w: 0.9, head: 1}, face: 'man',
  skin: SKIN_WATER, skinShade: SHADE_WATER, hairStyle: 'ponytail', hair: '#2e221c',
  beard: 'none', wrinkles: 0, iris: '#3c6e99',
  top: {kind: 'solid', base: '#2e577d', open: false, sleeve: 'short'},
  pants: '#223e59', shoes: 'boots', shoeColor: '#3b332e',
};
