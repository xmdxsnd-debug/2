import {MAN, type Look} from './types';

// Our own designs. Never traced from the games or the show.
const SKIN_J = '#c98e6c', SHADE_J = '#a8705a';

export const JOEL_2033: Look = {
  id: 'joel2033', name: 'JOEL', stage: '2033 · AGE 52', build: MAN, face: 'man',
  skin: SKIN_J, skinShade: SHADE_J, hairStyle: 'short', hair: '#4b3a2f', hairGrey: '#9a9088',
  beard: 'full', beardColor: '#6a5c52', wrinkles: 2, iris: '#4a3526',
  top: {kind: 'plaid', base: '#46627a', band: '#2e4356', line: '#8aa0ae', open: true, sleeve: 'rolled'},
  inner: '#6e6a66', pants: '#3f5068', shoes: 'boots', shoeColor: '#5b3b27', belt: '#4a3020',
  watch: {strap: '#3a2a20', cracked: true}, backpack: '#5a5a44',
};

export const JOEL_2013: Look = {
  ...JOEL_2033, id: 'joel2013', stage: '2013 · AGE 32 (OUTBREAK NIGHT)',
  hair: '#3e2e24', hairGrey: undefined, beard: 'stubble', beardColor: '#3e2e24', wrinkles: 0,
  top: {kind: 'solid', base: '#7b8b95', open: false, sleeve: 'rolled', collar: true},
  inner: undefined, pants: '#4a5a72', watch: {strap: '#3a2a20', cracked: false}, backpack: undefined,
};

export const JOEL_2038: Look = {
  ...JOEL_2033, id: 'joel2038', stage: '2038 · AGE 56 (JACKSON)',
  hair: '#6a5c52', hairGrey: '#b9b1a8', beardColor: '#8f857c', wrinkles: 2,
  top: {kind: 'solid', base: '#7a5434', open: true, sleeve: 'long', collar: true},
  inner: '#55634f', backpack: undefined,
};

export const JOEL_KID: Look = {
  ...JOEL_2013, id: 'joelkid', stage: 'AUSTIN · CHILD, ABOUT 10',
  build: {s: 0.5, w: 1.55, head: 1.45}, face: 'kid', beard: 'none', wrinkles: 0,
  top: {kind: 'solid', base: '#b5473a', open: false, sleeve: 'short'},
  pants: '#4a5f80', shoes: 'sneakers', shoeColor: '#6d6a72', belt: undefined, watch: undefined,
};

const SKIN_E = '#e8b996', SHADE_E = '#c9957a';
export const ELLIE_14: Look = {
  id: 'ellie14', name: 'ELLIE', stage: '2033 · AGE 14', build: {s: 0.84, w: 0.8, head: 1, waist: 0.3}, face: 'woman',
  skin: SKIN_E, skinShade: SHADE_E, hairStyle: 'ponytail', hair: '#7a3f24', wrinkles: 0, freckles: true, iris: '#3f6b4a',
  top: {kind: 'solid', base: '#8a3f3c', open: false, sleeve: 'short'},
  undersleeve: '#8f8b84', pants: '#56627a', shoes: 'sneakers', shoeColor: '#5d5f6a', backpack: '#4b5040',
};

export const ELLIE_19: Look = {
  ...ELLIE_14, id: 'ellie19', stage: '2038 · AGE 19 (JACKSON)', build: {s: 0.93, w: 0.84, head: 0.98, waist: 0.6},
  hair: '#6e3a22',
  top: {kind: 'plaid', base: '#55644c', band: '#3a4533', line: '#a3aa8c', open: true, sleeve: 'rolled'},
  inner: '#2f2d2c', undersleeve: undefined, pants: '#3e4658', shoes: 'boots', shoeColor: '#4e3524', belt: '#3a2a20',
  tattoo: true, backpack: '#4b5040',
};

export const SARAH: Look = {
  id: 'sarah', name: 'SARAH', stage: '2013 · AGE 12', build: {s: 0.74, w: 0.78, head: 1.02, waist: 0.1}, face: 'kid',
  skin: SKIN_J, skinShade: SHADE_J, hairStyle: 'ponytail', hair: '#6b4a33', wrinkles: 0, iris: '#4a3526',
  top: {kind: 'solid', base: '#3d6fa3', open: false, sleeve: 'short'},
  pants: '#4d5c78', shoes: 'sneakers', shoeColor: '#c8c2b8',
};

// ---------- Tommy (younger brother) ----------
const SKIN_T = '#cf9472', SHADE_T = '#ad7458';
export const TOMMY_2013: Look = {
  id: 'tommy2013', name: 'TOMMY', stage: '2013 · AGE 28', build: {s: 0.98, w: 0.95, head: 1}, face: 'man',
  skin: SKIN_T, skinShade: SHADE_T, hairStyle: 'short', hair: '#5e4433', beard: 'stubble', beardColor: '#5e4433',
  wrinkles: 0, iris: '#4f6a3e',
  top: {kind: 'solid', base: '#4f6b4a', open: false, sleeve: 'long'},
  pants: '#47566e', shoes: 'boots', shoeColor: '#6a4630', belt: '#3a2a20',
};
export const TOMMY_KID: Look = {
  ...TOMMY_2013, id: 'tommykid', stage: 'AUSTIN · CHILD, ABOUT 7', build: {s: 0.44, w: 1.55, head: 1.35}, face: 'kid',
  beard: 'none', top: {kind: 'solid', base: '#d9a23a', open: false, sleeve: 'short'}, shoes: 'sneakers', shoeColor: '#5a6a8a', belt: undefined,
};
export const TOMMY_2033: Look = {
  ...TOMMY_2013, id: 'tommy2033', stage: '2033 · AGE 48 (JACKSON)', beard: 'full', beardColor: '#6b513e', hairGrey: '#a39486', wrinkles: 1,
  top: {kind: 'plaid', base: '#7a3e30', band: '#4a2620', line: '#c08a6a', open: true, sleeve: 'long'}, inner: '#5e5a54',
  vest: {color: '#3f4a36', kind: 'quilted'},
};
export const TOMMY_2038: Look = {
  ...TOMMY_2033, id: 'tommy2038', stage: '2038 · AGE 53', beardColor: '#857566', hair: '#6e5a4a', wrinkles: 2,
  top: {kind: 'solid', base: '#5b4636', open: true, sleeve: 'long', collar: true}, inner: '#6a3a30',
};

// ---------- Boston ----------
export const TESS: Look = {
  id: 'tess', name: 'TESS', stage: '2033 · ABOUT 45', build: {s: 0.95, w: 0.86, head: 0.97, waist: 0.45}, face: 'woman',
  skin: '#e2b08f', skinShade: '#c48f72', hairStyle: 'bun', hair: '#5c3a2c', wrinkles: 1, iris: '#5a4a3a',
  top: {kind: 'solid', base: '#8a4a30', open: true, sleeve: 'long', collar: true}, inner: '#3d3a36',
  pants: '#3e4250', shoes: 'boots', shoeColor: '#4a3426', belt: '#2e2420', backpack: '#4e4a3a',
};
export const MARLENE: Look = {
  id: 'marlene', name: 'MARLENE', stage: '2033 · FIREFLY LEADER', build: {s: 0.96, w: 0.88, head: 0.97, waist: 0.35}, face: 'woman',
  skin: '#7d4e36', skinShade: '#5f3826', hairStyle: 'curly', hair: '#2a1d18', wrinkles: 1, iris: '#3a2618',
  top: {kind: 'solid', base: '#8a8158', open: true, sleeve: 'rolled', collar: true}, inner: '#3b3a34',
  pants: '#4a4a44', shoes: 'boots', shoeColor: '#3a2a20', belt: '#2e2420',
};
export const ROBERT: Look = {
  id: 'robert', name: 'ROBERT', stage: '2033 · DEALER', build: {s: 0.97, w: 0.86, head: 0.98}, face: 'man',
  skin: '#d8a684', skinShade: '#b8866a', hairStyle: 'buzz', hair: '#a07c52', beard: 'stubble', beardColor: '#a07c52', wrinkles: 1, iris: '#5a6a7a',
  top: {kind: 'solid', base: '#3a2f2a', open: true, sleeve: 'long', collar: true}, inner: '#7a7470',
  pants: '#3a3f4a', shoes: 'boots', shoeColor: '#2e2622',
};

// ---------- the road ----------
export const BILL: Look = {
  id: 'bill', name: 'BILL', stage: '2033 · LINCOLN', build: {s: 0.97, w: 1.06, head: 1}, face: 'man',
  skin: '#d39a78', skinShade: '#b07a5e', hairStyle: 'receding', hair: '#6a5a4c', hairGrey: '#a09488', beard: 'stubble', beardColor: '#8e8378',
  wrinkles: 2, iris: '#5a6a5a', hat: {kind: 'cap', color: '#5a4a32'},
  top: {kind: 'solid', base: '#6d6450', open: false, sleeve: 'long', collar: true}, vest: {color: '#4b4a3a', kind: 'tool'},
  pants: '#4a4f58', shoes: 'boots', shoeColor: '#3e2e22',
};
const SKIN_H = '#7a4a32', SHADE_H = '#5e3826';
export const HENRY: Look = {
  id: 'henry', name: 'HENRY', stage: '2033 · PITTSBURGH', build: {s: 0.99, w: 0.95, head: 1}, face: 'man',
  skin: SKIN_H, skinShade: SHADE_H, hairStyle: 'buzz', hair: '#1e1512', beard: 'stubble', beardColor: '#1e1512', wrinkles: 0, iris: '#2a1a12',
  top: {kind: 'solid', base: '#4d5c3a', open: true, sleeve: 'long', collar: true}, inner: '#5d5a56',
  pants: '#3e4658', shoes: 'boots', shoeColor: '#3a2a20', backpack: '#5a4a38',
};
export const SAM: Look = {
  id: 'sam', name: 'SAM', stage: '2033 · AGE 13', build: {s: 0.72, w: 0.86, head: 1.02}, face: 'kid',
  skin: SKIN_H, skinShade: SHADE_H, hairStyle: 'buzz', hair: '#1e1512', wrinkles: 0, iris: '#2a1a12', hat: {kind: 'beanie', color: '#b5483a'},
  top: {kind: 'solid', base: '#7a6e5c', open: false, sleeve: 'long', hood: true},
  pants: '#4a5670', shoes: 'sneakers', shoeColor: '#6a6a72',
};
export const MARIA: Look = {
  id: 'maria', name: 'MARIA', stage: '2033 · JACKSON', build: {s: 0.95, w: 0.86, head: 0.97, waist: 0.45}, face: 'woman',
  skin: '#c48a66', skinShade: '#a46c50', hairStyle: 'braid', hair: '#2c1f18', wrinkles: 0, iris: '#3a2618',
  top: {kind: 'solid', base: '#9a744e', open: true, sleeve: 'long', collar: true}, inner: '#6a3a34',
  pants: '#3e4250', shoes: 'boots', shoeColor: '#4a3426',
};
export const DAVID: Look = {
  id: 'david', name: 'DAVID', stage: '2033 · WINTER', build: {s: 0.98, w: 1, head: 1}, face: 'man',
  skin: '#d8a07c', skinShade: '#b8806a', hairStyle: 'receding', hair: '#9a5a38', hairGrey: '#c4b7aa', beard: 'full', beardColor: '#9a5a38',
  wrinkles: 2, iris: '#5a7a8a',
  top: {kind: 'solid', base: '#3f4f5e', open: true, sleeve: 'long', collar: true}, inner: '#7a3b30',
  pants: '#4b4a44', shoes: 'boots', shoeColor: '#3a2a20',
};
export const JAMES: Look = {
  id: 'james', name: 'JAMES', stage: "2033 · DAVID'S MAN", build: {s: 0.99, w: 0.97, head: 1}, face: 'man',
  skin: '#c99272', skinShade: '#a8725a', hairStyle: 'short', hair: '#4a3a2c', beard: 'stubble', beardColor: '#4a3a2c', wrinkles: 1, iris: '#4a3a2c',
  hat: {kind: 'beanie', color: '#4a5a44'},
  top: {kind: 'plaid', base: '#8a2f2a', band: '#2a1c1a', line: '#c25a4a', open: false, sleeve: 'long', collar: true},
  pants: '#4a4a3e', shoes: 'boots', shoeColor: '#3a2a20',
};
export const SURGEON: Look = {
  id: 'surgeon', name: 'THE SURGEON', stage: '2034 · ST. MARY\'S', build: {s: 0.98, w: 0.94, head: 1}, face: 'man',
  skin: '#e0b090', skinShade: '#c09070', hairStyle: 'short', hair: '#6a5040', wrinkles: 1, iris: '#4a5a6a',
  hat: {kind: 'surgical', color: '#5f9a9a'}, mask: 'surgical',
  top: {kind: 'solid', base: '#5f9a9a', open: false, sleeve: 'short'},
  pants: '#5f9a9a', shoes: 'sneakers', shoeColor: '#d8d4cc',
};
export const ABBY: Look = {
  id: 'abby', name: 'ABBY', stage: '2038 · AGE ~20', build: {s: 0.96, w: 1.12, head: 0.96, waist: 0.2}, face: 'woman',
  skin: '#e9bb98', skinShade: '#c99a7a', hairStyle: 'braid', hair: '#c9a25e', wrinkles: 0, iris: '#4a6a7a',
  top: {kind: 'solid', base: '#55585a', open: false, sleeve: 'long'},
  pants: '#4a4a44', shoes: 'boots', shoeColor: '#2e2622', belt: '#2e2420', backpack: '#4a4a3a',
};

// ---------- soldiers, extras, infected ----------
export const SOLDIER: Look = {
  id: 'soldier', name: 'SOLDIER', stage: '2013 · OUTBREAK NIGHT', build: MAN, face: 'man',
  skin: '#cf9a7a', skinShade: '#ae7a5e', hairStyle: 'buzz', hair: '#3a2e26', wrinkles: 0, iris: '#3a2e26',
  hat: {kind: 'helmet', color: '#59614a'}, mask: 'gas',
  top: {kind: 'solid', base: '#59614a', open: false, sleeve: 'long', collar: true}, vest: {color: '#454b3a', kind: 'tactical'},
  pants: '#59614a', shoes: 'boots', shoeColor: '#1e1a18', extra: true,
};
export const FIREFLY: Look = {
  id: 'firefly', name: 'FIREFLY', stage: 'EXTRA · REBEL', build: {s: 0.98, w: 0.96, head: 1}, face: 'man',
  skin: '#a86e4e', skinShade: '#88563c', hairStyle: 'buzz', hair: '#241a14', beard: 'stubble', beardColor: '#241a14', wrinkles: 0, iris: '#2a1a12',
  top: {kind: 'solid', base: '#7a6e52', open: true, sleeve: 'long', collar: true}, inner: '#3a3a36',
  pants: '#4a4a40', shoes: 'boots', shoeColor: '#2e2622', backpack: '#5a5040', extra: true,
};
export const HUNTER: Look = {
  id: 'hunter', name: 'HUNTER', stage: 'EXTRA · PITTSBURGH', build: {s: 1, w: 1.05, head: 1}, face: 'man',
  skin: '#d29c7a', skinShade: '#b07c60', hairStyle: 'short', hair: '#2e241e', beard: 'full', beardColor: '#2e241e', wrinkles: 1, iris: '#2e241e',
  hat: {kind: 'beanie', color: '#3a3a3a'},
  top: {kind: 'solid', base: '#5a4a3a', open: true, sleeve: 'long', collar: true}, inner: '#3a4a5a',
  pants: '#3a3a36', shoes: 'boots', shoeColor: '#2a2220', extra: true,
};
export const RUNNER: Look = {
  id: 'runner', name: 'RUNNER', stage: 'INFECTED · STAGE 1', build: MAN, face: 'man',
  skin: '#a8ab94', skinShade: '#878a76', hairStyle: 'short', hair: '#3b332c', wrinkles: 1, iris: '#8a2a24', infected: 'runner', torn: true,
  top: {kind: 'solid', base: '#6e7f8c', open: false, sleeve: 'short'},
  pants: '#4f5866', shoes: 'sneakers', shoeColor: '#5a5a5a', extra: true,
};
export const CLICKER: Look = {
  ...RUNNER, id: 'clicker', name: 'CLICKER', stage: 'INFECTED · STAGE 3', skin: '#9da08a', skinShade: '#7f826e', infected: 'clicker',
  top: {kind: 'solid', base: '#7a6a5a', open: false, sleeve: 'long'}, pants: '#4a4a44', shoes: 'boots', shoeColor: '#3a3026',
};

export const FAMILY: Look[] = [JOEL_KID, JOEL_2013, JOEL_2033, JOEL_2038, SARAH, ELLIE_14, ELLIE_19];
export const ALLIES: Look[] = [TOMMY_KID, TOMMY_2013, TOMMY_2033, TOMMY_2038, TESS, MARLENE, MARIA];
export const ROAD: Look[] = [ROBERT, BILL, HENRY, SAM, DAVID, JAMES, SURGEON, ABBY];
export const EXTRAS: Look[] = [SOLDIER, FIREFLY, HUNTER, RUNNER, CLICKER];
export const CAST: Look[] = [...FAMILY, ...ALLIES, ...ROAD, ...EXTRAS];
