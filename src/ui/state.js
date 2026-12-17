import { $ } from './dom.js';

const panels = {
  dialog: false,
  menuOpen: false,
  pending: 0,
  panelKind: '',
  backTo: '',
};
const ratios = [...$('ratio').querySelectorAll('button')];

export { panels, ratios };
