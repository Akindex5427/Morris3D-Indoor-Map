// Presentation identities only. These colors never establish a classification.
const COLORS = Object.freeze({
  auditorium: '#14858c', circulation: '#5476ad', classroom: '#91709e', collections: '#ab732e',
  elevator: '#518367', exhibition: '#b65d65', food_service: '#63798a', laboratory: '#8b794d',
  office: '#456f92', restroom: '#95786c', service: '#659695', staircase: '#7773b1',
  structure: '#9a596d', study: '#67794b', research: '#a66536',
  public: '#14858c', scheduled_authorized: '#5476ad', staff_restricted: '#91709e', emergency_only: '#b65d65',
  mixed: '#ab732e', unknown: '#7c8897', '@shared': '#c18532', '@coverage': '#14858c',
  '@confirmed': '#318266', '@partial': '#5476ad', '@provisional': '#ab732e',
  '@historical': '#91709e', '@conflicting': '#b65d65', '@unresolved': '#7c8897',
});
export const categoryColor = key => COLORS[key] || COLORS.unknown;
export const categoryRgba = (key, alpha = 255) => {
  const hex = categoryColor(key);
  return [1, 3, 5].map(offset => parseInt(hex.slice(offset, offset + 2), 16)).concat(alpha);
};
