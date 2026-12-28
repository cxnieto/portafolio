// The pictures. They are photos of the same models that stand on the board (see src/studio.js).
export const animals = [{ id: 'perico', color: '#ff8a3d' }, { id: 'iggy', color: '#3cc45b' }, { id: 'tuco', color: '#3d7bff' }, { id: 'dore', color: '#ffc21c' }, { id: 'mora', color: '#ff6f9f' }, { id: 'canelo', color: '#1fb9a8' }, { id: 'tito', color: '#a5cf1f' }, { id: 'alba', color: '#7a5cff' }]
const photo = (name, size) => `<img src="art/${name}.webp" width="${size}" height="${size}" alt="" draggable="false">`
export const face = (i, size) => `<span class="face" style="--c:${animals[i].color};width:${size}px;height:${size}px">${photo(`face${i}`, size)}</span>`
export const picture = id => photo(id, 220)
const pips = { 1: [4], 2: [0, 8], 3: [0, 4, 8], 4: [0, 2, 6, 8], 5: [0, 2, 4, 6, 8], 6: [0, 2, 3, 5, 6, 8] }
export const dice = n => `<svg viewBox="0 0 60 60" role="img" aria-label="${n}"><rect x="2" y="5" width="56" height="54" rx="15" fill="#d8c9b0"/><rect x="2" y="1" width="56" height="54" rx="15" fill="#fffaf0"/>${pips[n].map(p => `<circle cx="${15 + (p % 3) * 15}" cy="${13 + Math.floor(p / 3) * 15}" r="${n === 1 ? 9 : 5.500}" fill="${n === 1 ? '#ff4d5e' : '#2b1c2e'}"/>`).join('')}</svg>`
