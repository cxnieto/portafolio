// Every drawing of the game, made for it.
const O = 'stroke="#23150f" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"'
const eye = (x, y, r = 4) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#23150f"/><circle cx="${x + r * 0.3}" cy="${y - r * 0.35}" r="${r * 0.35}" fill="#fff"/>`
/** The four travelers, in a box of 80 by 80. */
export const animals = [
  { id: 'sloth', color: '#c98b52', draw: `<path d="M12 44C8 20 24 8 40 8s32 12 28 36c-2 18-14 28-28 28S14 62 12 44z" fill="#a8703f" ${O}/><path d="M20 44c-2-14 8-22 20-22s22 8 20 22c-2 12-10 18-20 18s-18-6-20-18z" fill="#f3dcb6"/><path d="M22 44c0-7 7-10 14-5l-4 11c-5 2-10 0-10-6zM58 44c0-7-7-10-14-5l4 11c5 2 10 0 10-6z" fill="#6b4226"/>${eye(31, 42)}${eye(49, 42)}<ellipse cx="40" cy="49" rx="5" ry="3.600" fill="#23150f"/><path d="M33 55q7 6 14 0" fill="none" ${O}/><path d="M28 14q4-8 9-6M40 9q4-7 9-3" fill="none" ${O}/>` },
  { id: 'iguana', color: '#5dbb46', draw: `<path d="M22 20l3-13 7 8 5-11 6 11 8-8 2 12 9-3-3 11 9 3-8 7" fill="#f28c28" ${O}/><path d="M10 48c0-20 14-32 32-30 18 1 28 14 28 28 0 15-12 26-30 26S10 64 10 48z" fill="#5dbb46" ${O}/><path d="M28 60q12 16 22 0l-4 14q-7 6-14 0z" fill="#8ad66b" ${O}/>${eye(30, 40, 5)}${eye(54, 40, 5)}<path d="M20 54q20 11 42-1" fill="none" ${O}/><circle cx="38" cy="47" r="1.800"/><circle cx="45" cy="47" r="1.800"/><circle cx="16" cy="50" r="3" fill="#3b8f2b"/><circle cx="65" cy="47" r="3" fill="#3b8f2b"/>` },
  { id: 'toucan', color: '#2f3a8f', draw: `<path d="M12 46C10 22 24 8 42 9c16 1 25 13 24 29-1 22-12 34-28 34S13 64 12 46z" fill="#26262e" ${O}/><path d="M24 40c0-12 9-18 18-17 10 1 16 8 15 17-1 10-8 15-17 15s-16-6-16-15z" fill="#fff3d0"/><path d="M34 40c14-10 34-9 42 4 2 5-1 8-5 7-8-3-14 6-34 3-9-2-9-10-3-14z" fill="#ff9d1c" ${O}/><path d="M58 37c9 0 15 3 18 8 1 5-1 7-5 6-4-1-7 0-10 1z" fill="#e0323c"/><path d="M34 47q18 3 38-1" fill="none" ${O}/>${eye(37, 32, 4.5)}<circle cx="37" cy="32" r="7" fill="none" stroke="#2aa7de" stroke-width="2.500"/>` },
  { id: 'frog', color: '#ffc81e', draw: `<circle cx="24" cy="22" r="13" fill="#ffc81e" ${O}/><circle cx="56" cy="22" r="13" fill="#ffc81e" ${O}/><path d="M8 48c0-16 14-24 32-24s32 8 32 24-14 24-32 24S8 64 8 48z" fill="#ffc81e" ${O}/><path d="M21 32q19-10 38 0v3H21z" fill="#ffc81e"/><circle cx="24" cy="21" r="7" fill="#fff"/><circle cx="56" cy="21" r="7" fill="#fff"/>${eye(25, 22, 4.5)}${eye(55, 22, 4.5)}<path d="M18 48q22 20 44 0" fill="none" ${O}/><path d="M36 38v1M44 38v1" ${O}/><circle cx="16" cy="58" r="3.500" fill="#23150f"/><circle cx="64" cy="57" r="4.500" fill="#23150f"/><circle cx="40" cy="30" r="3" fill="#23150f"/><circle cx="53" cy="64" r="2.500" fill="#23150f"/>` }
]
export const face = (i, size = 80) => `<svg viewBox="0 0 80 80" width="${size}" height="${size}" aria-hidden="true">${animals[i].draw}</svg>`

/** Perico, the sloth that is always late: tie, backpack, coffee and a watch that says so. */
export const hero = `<svg viewBox="0 0 420 420" class="hero" role="img" aria-label="Perico"><g ${O.replace('"3"', '"6"')}>
<g fill="none" stroke="#fff" stroke-width="9" opacity=".85"><path d="M18 168h62M6 216h50M22 264h54"/></g>
<path d="M176 300c-34 20-60 34-92 30l-20 20c38 16 92 4 134-22z" fill="#8a5730"/><path d="M70 344c-14-2-26 6-30 18 14 8 40 8 54 0z" fill="#e0323c"/>
<path d="M236 306c26 18 40 40 74 46l4 24c-52 2-86-24-112-52z" fill="#a8703f"/><path d="M300 350c20-8 40 0 46 16-10 14-40 18-54 12z" fill="#e0323c"/>
<path d="M118 156c-26 8-36 44-28 92 4 26 24 34 52 26z" fill="#d6246e"/><path d="M106 196c8-6 20-8 30-6v34c-12 4-24 2-32-4z" fill="#ffd23c"/>
<path d="M140 178c20-22 92-24 116 0 22 34 22 108-6 138-28 18-84 18-108-2-26-34-24-100-2-136z" fill="#a8703f"/><path d="M164 190c14-10 54-10 68 0 14 30 12 82-4 106-14 12-44 12-58 0-18-28-20-76-6-106z" fill="#f3dcb6"/>
<path d="M190 184h22l6 18-10 60-14 14-12-14 2-60z" fill="#e0323c"/><path d="M186 202h32" />
<path d="M146 196c-34 6-60 34-66 66l24 12c14-22 32-32 54-34z" fill="#8a5730"/><path d="M80 262c-10 4-12 16-6 24 10 4 26 0 32-12z" fill="#6b4226"/>
<path d="M248 200c34-2 56-24 66-52l26 8c-6 50-42 82-86 86z" fill="#a8703f"/><path d="M306 142l40 10" stroke-width="13" stroke="#ffd23c"/><circle cx="328" cy="146" r="11" fill="#fff"/><path d="M328 140v6l5 2" stroke-width="3"/>
<path d="M322 60h56l-7 74h-42z" fill="#fff"/><path d="M316 50h68v14h-68z" fill="#e0323c"/><path d="M328 88h45l-3 26h-39z" fill="#c98b52"/><path d="M312 118c-4-18 6-30 24-28M314 134c22 8 40 4 52-10" fill="none"/>
<path d="M104 112C96 48 142 18 200 18s104 32 96 96c-6 54-48 80-96 80s-90-28-96-82z" fill="#a8703f"/><path d="M128 114c-6-42 28-64 72-64s78 22 72 64c-6 40-34 58-72 58s-66-20-72-58z" fill="#f3dcb6" stroke="none"/>
<path d="M134 112c0-24 26-32 52-14l-14 38c-18 6-38-4-38-24zM266 112c0-24-26-32-52-14l14 38c18 6 38-4 38-24z" fill="#6b4226" stroke="none"/>
<circle cx="168" cy="106" r="17" fill="#fff" stroke-width="4"/><circle cx="232" cy="106" r="17" fill="#fff" stroke-width="4"/><circle cx="174" cy="106" r="7" fill="#23150f" stroke="none"/><circle cx="238" cy="106" r="7" fill="#23150f" stroke="none"/>
<ellipse cx="202" cy="130" rx="15" ry="10" fill="#23150f" stroke="none"/><path d="M172 146c18 24 46 24 62 0z" fill="#8c1420"/><path d="M160 26c6-22 22-26 34-18M196 18c10-20 26-20 36-10" fill="none"/><path d="M126 76l26-10M276 76l-26-10" fill="none"/>
<path d="M286 40c14-10 18-20 18-20s8 14 2 24c-6 8-18 6-20-4zM84 62c-14-8-18-18-18-18s-6 14 0 22c6 8 18 6 18-4z" fill="#8fdcf5" stroke-width="4"/></g></svg>`

const sign = {
  light: `<rect x="-12" y="-23" width="24" height="46" rx="8" fill="#23150f"/><circle cy="-13" r="6" fill="#ff3b3b"/><circle r="6" fill="#6b5a1e"/><circle cy="13" r="6" fill="#1f5c33"/>`,
  police: `<path d="M-22 2c0-16 10-22 22-22S22-14 22 2z" fill="#2348a8" ${O}/><path d="M-24 2h48c0 10-10 13-24 13S-24 12-24 2z" fill="#15204a" ${O}/><path d="M0-15l3 6 6 1-4 4 1 6-6-3-6 3 1-6-4-4 6-1z" fill="#ffd23c"/>`,
  jail: `<rect x="-21" y="-21" width="42" height="42" rx="5" fill="#8b7bd8" ${O}/><path d="M-11-21v42M0-21v42M11-21v42" ${O}/>`,
  bump: `<rect x="-17" y="-17" width="34" height="34" rx="4" transform="rotate(45)" fill="#ffd23c" ${O}/><path d="M-14 6h6q8-16 16 0h6" fill="none" ${O}/>`,
  zebra: `<g fill="#fff" ${O.replace('"3"', '"2"')}><path d="M-24-22h9v44h-9zM-9-22h9v44h-9zM6-22h9v44H6zM21-22h5v44h-5z"/></g>`,
  gas: `<rect x="-17" y="-21" width="24" height="42" rx="4" fill="#e0323c" ${O}/><rect x="-12" y="-15" width="14" height="11" fill="#fff"/><path d="M7-8h6v18q5 6 7-1V-9l-7-8" fill="none" ${O}/>`,
  flood: `<path d="M-26 4q-2-16 14-15 6-10 20-4 18-2 17 13 3 15-14 15-10 8-20 2-16 2-17-11z" fill="#3aa7e8" ${O}/><path d="M-15 1q5-6 10 0t10 0 10 0" fill="none" stroke="#fff" stroke-width="3"/>`,
  stop: `<path d="M0-4v26" ${O}/><rect x="-20" y="-24" width="40" height="27" rx="6" fill="#1668c7" ${O}/><rect x="-13" y="-18" width="26" height="13" rx="3" fill="#fff"/><circle cx="-7" cy="-3" r="3" fill="#fff"/><circle cx="7" cy="-3" r="3" fill="#fff"/>`,
  cone: `<path d="M-21 18h42l-3 6h-36z" fill="#d9540f" ${O}/><path d="M-6-22H6l10 40h-32z" fill="#ff7a1a" ${O}/><path d="M-10-3h20l2 9h-24z" fill="#fff"/>`,
  cash: `<g transform="rotate(-8)"><rect x="-23" y="-14" width="46" height="28" rx="4" fill="#4fbf5b" ${O}/><circle r="8" fill="#d8f5c8"/><path d="M0-6V6M3-3q-6-3-6 0t6 3-6 3" fill="none" stroke="#1f6b2c" stroke-width="2"/></g>`
}
export const marker = kind => sign[kind] ?? ''

const car = (c, top) => `<path d="M8 66q2-16 18-18l10-18q2-4 8-4h34q6 0 10 5l12 17q14 2 14 14v12q0 4-5 4H13q-5 0-5-5z" fill="${c}" ${O}/><path d="M42 46l8-13h12v13zM68 46V33h10q4 0 6 3l7 10z" fill="#cdefff" ${O}/>${top ?? ''}<circle cx="34" cy="78" r="10" fill="#23150f"/><circle cx="34" cy="78" r="4" fill="#fff"/><circle cx="92" cy="78" r="10" fill="#23150f"/><circle cx="92" cy="78" r="4" fill="#fff"/>`
export const pictures = {
  taxi: car('#ffd23c', `<rect x="54" y="14" width="22" height="12" rx="3" fill="#fff" ${O}/><path d="M22 58h84" stroke="#23150f" stroke-width="5" stroke-dasharray="7 7"/>`),
  pirata: `<path d="M6 76V40q0-14 14-14h70q10 0 16 12l12 22v16z" fill="#f4f4f4" ${O}/><path d="M16 36h20v16H16zM44 36h20v16H44zM72 36h16l9 16H72z" fill="#9adcf5" ${O}/><path d="M6 62h112" stroke="#e0323c" stroke-width="6"/><circle cx="32" cy="78" r="10" fill="#23150f"/><circle cx="94" cy="78" r="10" fill="#23150f"/>`,
  bus: `<rect x="6" y="20" width="114" height="58" rx="8" fill="#fff" ${O}/><path d="M6 58h114v12H6z" fill="#ff7a1a"/><path d="M14 28h17v20H14zM38 28h17v20H38zM62 28h17v20H62zM88 28h24v36H88z" fill="#9adcf5" ${O}/><circle cx="32" cy="80" r="10" fill="#23150f"/><circle cx="96" cy="80" r="10" fill="#23150f"/>`,
  diablo: `<path d="M6 74V30q0-10 10-10h78q12 0 14 14l12 8v32z" fill="#e0323c" ${O}/><path d="M14 28h15v16H14zM35 28h15v16H35zM56 28h15v16H56zM78 28h20l4 16H78z" fill="#ffe9a8" ${O}/><path d="M6 52q14-10 28 0t28 0 28 0 30-2" fill="none" stroke="#ffd23c" stroke-width="6"/><path d="M6 62q14-8 28 0t28 0 28 0 30-2" fill="none" stroke="#12b5b0" stroke-width="5"/><path d="M22 20l-6-12M46 20V6M70 20l6-12" ${O}/><circle cx="32" cy="78" r="10" fill="#23150f"/><circle cx="94" cy="78" r="10" fill="#23150f"/>`,
  metro: `<path d="M4 72V34q0-8 8-8h72q26 0 36 30 3 16-10 16z" fill="#e9eef5" ${O}/><path d="M4 56h116l1 8H4z" fill="#d6246e"/><path d="M12 34h18v14H12zM38 34h18v14H38zM64 34h16v14H64zM88 34q14 2 20 14H88z" fill="#23304d" ${O}/><path d="M0 84h126" ${O}/>`,
  soborno: `<g transform="translate(63 50) scale(2.1)">${sign.cash}</g><path d="M96 74q-2-12 8-12l8-10q6 0 4 8h6q5 4 2 9t-4 11-10 5h-8z" fill="#f3c79a" ${O}/>`,
  cono: `<g transform="translate(63 50) scale(1.85)">${sign.cone}${eye(-4, -9, 2.4)}${eye(4, -9, 2.4)}</g>`,
  protesta: `<path d="M20 92V26M64 92V16M106 92V28" ${O}/><rect x="4" y="10" width="34" height="26" rx="3" fill="#ffd23c" ${O}/><rect x="46" y="4" width="36" height="28" rx="3" fill="#fff" ${O}/><rect x="90" y="12" width="32" height="26" rx="3" fill="#12b5b0" ${O}/><path d="M10 23h22M52 14h24M52 22h16M96 25h20" ${O}/><g fill="#23150f"><circle cx="34" cy="70" r="11"/><circle cx="82" cy="66" r="11"/><path d="M14 98q2-18 20-18t20 18zM62 98q2-22 20-22t20 22z"/></g>`,
  gasolina: `<g transform="translate(60 50) scale(1.75)">${sign.gas}</g><circle cx="63" cy="50" r="43" fill="none" stroke="#fff" stroke-width="9"/><path d="M33 20l60 60" stroke="#fff" stroke-width="9"/>`,
  firulais: `<path d="M22 60q-14-4-16-20 12 8 24 6h40q4-20 22-22l6-10 8 12q14 4 14 16-4 10-18 10-2 12-10 16v22h-10V74H48v16H38V72q-14 0-16-12z" fill="#e0a860" ${O}/><circle cx="104" cy="34" r="3" fill="#23150f"/><circle cx="119" cy="38" r="4" fill="#23150f"/><path d="M98 46q8 6 14 1" fill="none" ${O}/><path d="M84 28q-10 4-6 20 12 0 10-20z" fill="#9b6a30" ${O}/>`,
  choque: `<path d="M2 74V48q0-8 8-9l8-13h26l10 16 4 10-8 8 6 14z" fill="#1668c7" ${O}/><path d="M124 74V48q0-8-8-9l-8-13H82L72 42l-4 10 8 8-6 14z" fill="#ff7a1a" ${O}/><path d="M63 4l5 14 13-6-5 14 13 5-14 6 6 13-13-5-5 13-6-13-13 5 6-13-14-6 13-5-5-14 13 6z" fill="#ffd23c" ${O}/><circle cx="24" cy="78" r="9" fill="#23150f"/><circle cx="102" cy="78" r="9" fill="#23150f"/>`,
  policia: `<circle cx="63" cy="58" r="30" fill="#f3c79a" ${O}/><g transform="translate(63 32) scale(1.6)">${sign.police}</g>${eye(52, 60, 4)}${eye(74, 60, 4)}<path d="M44 74q10-10 19-2 9-8 19 2-10 8-19 2-9 6-19-2z" fill="#4a2a17"/>`
}
export const picture = id => `<svg viewBox="0 0 126 100" aria-hidden="true">${pictures[id]}</svg>`
export const dice = n => `<svg viewBox="0 0 100 100" aria-hidden="true"><rect x="6" y="6" width="88" height="88" rx="20" fill="#fff" stroke="#23150f" stroke-width="6"/>${({ 1: [[50, 50]], 2: [[30, 30], [70, 70]], 3: [[28, 28], [50, 50], [72, 72]], 4: [[30, 30], [70, 30], [30, 70], [70, 70]], 5: [[28, 28], [72, 28], [50, 50], [28, 72], [72, 72]], 6: [[30, 26], [70, 26], [30, 50], [70, 50], [30, 74], [70, 74]] }[n] ?? []).map(([x, y]) => `<circle cx="${x}" cy="${y}" r="9" fill="#e0323c"/>`).join('')}</svg>`
