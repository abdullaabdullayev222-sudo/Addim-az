// Addım — avatarlar (SVG, 64×64). İlk 6-sı pulsuz, qalanları Premium.
// Real heyvanlara yaxın, amma şirin: kölgəli tük, parlayan gözlər, yanaq qızartısı.
// Canlıdırlar: arabir göz qırpır, gülümsəyir, qara eynək taxır və əl/pəncə yelləyir (animasiya index.html-dəki CSS-dədir).
(function () {
  // Qradiyentlər bir dəfə, səhifənin görünən hissəsində saxlanılır (gizli SVG-dəki qradiyentlər bəzi brauzerlərdə işləmir)
  const g = (id, a, b, c) => `<linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${a}"/>${c ? `<stop offset=".55" stop-color="${b}"/><stop offset="1" stop-color="${c}"/>` : `<stop offset="1" stop-color="${b}"/>`}</linearGradient>`;
  const r = (id, a, b) => `<radialGradient id="${id}" cx=".5" cy=".38" r=".62"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></radialGradient>`;
  const DEFS = `<svg width="0" height="0" style="position:absolute;width:0;height:0;overflow:hidden" aria-hidden="true" focusable="false"><defs>
    <clipPath id="avClip"><circle cx="32" cy="32" r="32"/></clipPath>
    ${r('avCat', '#ffbe7a', '#e07f33')}${r('avBear', '#b07a52', '#74472b')}${r('avFrog', '#8ee07d', '#3f9f45')}${g('avPeng', '#3a4a66', '#1c2638')}
    ${r('avOwl', '#c08a5a', '#86562f')}${r('avFox', '#ff9a52', '#d9581f')}${r('avLionM', '#d9822b', '#9a4f12')}${r('avLion', '#ffd27a', '#f0a640')}
    ${r('avPanda', '#ffffff', '#e6e9ee')}${g('avBot', '#eef2f8', '#b8c3d4')}${g('avScr', '#1d2b4a', '#0f1730')}${r('avUni', '#ffffff', '#efe6ff')}
    ${g('avMane', '#ff9ac7', '#a78bfa', '#60c3ff')}${g('avHorn', '#fff3b0', '#f5c400', '#d89b00')}${r('avDrg', '#7be0b8', '#1f9a74')}${g('avVis', '#2a3f7a', '#0d1633')}
    ${r('avSkin', '#ffe0c7', '#f3b98f')}${g('avSanta', '#ff5a5f', '#c81e28')}${r('avBeard', '#ffffff', '#e8edf3')}${g('avShade', '#2b2b33', '#050507')}${r('avGlass', '#ffffff', '#cfd8e6')}
  </defs></svg>`;
  const inj = () => { if (!document.getElementById('avDefs')) document.body.insertAdjacentHTML('afterbegin', DEFS.replace('<svg ', '<svg id="avDefs" ')); };
  if (document.body) inj(); else document.addEventListener('DOMContentLoaded', inj);

  // ---- ortaq hissələr ----
  // göz: iris + bəbək + iki parıltı; .e qrupu göz qırpmaq üçün
  const eye = (x, y, rr, iris, slit) => `<g class="e"><ellipse cx="${x}" cy="${y}" rx="${rr}" ry="${rr * 1.1}" fill="${iris}"/>${slit ? `<ellipse cx="${x}" cy="${y}" rx="${rr * .34}" ry="${rr * .92}" fill="#111"/>` : `<circle cx="${x}" cy="${y + .2}" r="${rr * .62}" fill="#161616"/>`}<circle cx="${x + rr * .38}" cy="${y - rr * .42}" r="${rr * .32}" fill="#fff"/><circle cx="${x - rr * .35}" cy="${y + rr * .38}" r="${rr * .15}" fill="#fff" opacity=".8"/></g>`;
  const eyes = (x1, x2, y, rr, iris, slit) => eye(x1, y, rr, iris, slit) + eye(x2, y, rr, iris, slit);
  const blush = (x1, x2, y, c = '#ff8fa3') => `<ellipse cx="${x1}" cy="${y}" rx="3.6" ry="2.2" fill="${c}" opacity=".45"/><ellipse cx="${x2}" cy="${y}" rx="3.6" ry="2.2" fill="${c}" opacity=".45"/>`;
  // ağız: m0 — sakit, m1 — gülüş (açıq ağız və dil)
  const mouth = (x, y, line = '#7a3b1e', w = 4.5) => `<path class="m0" d="M${x - w} ${y}q${w / 2} 2.4 ${w} 0q${w / 2} 2.4 ${w} 0" stroke="${line}" stroke-width="1.6" fill="none" stroke-linecap="round"/>
    <g class="m1"><path d="M${x - w - .5} ${y - .4}q${w + .5} ${w * 1.45} ${w * 2 + 1} 0z" fill="#8f2a2e"/><path d="M${x - w * .55} ${y + w * .55}q${w * .55} ${w * .5} ${w * 1.1} 0q-${w * .55} -${w * .35} -${w * 1.1} 0z" fill="#ff7b8e"/></g>`;
  // qara «cool» eynək: .gl — yuxarıdan sürüşüb gözün üstünə oturur
  const shades = (y, cx = 32, s = 1) => `<g class="gl"><path d="M${cx - 17 * s} ${y - 1.5}h${34 * s}" stroke="#111" stroke-width="2" stroke-linecap="round"/>
    <path d="M${cx - 16 * s} ${y - 2}h${13 * s}v${3 * s}q0 ${6 * s} -${6.5 * s} ${6 * s}q-${6.5 * s} 0 -${6.5 * s} -${6 * s}z" fill="url(#avShade)"/><path d="M${cx + 3 * s} ${y - 2}h${13 * s}v${3 * s}q0 ${6 * s} -${6.5 * s} ${6 * s}q-${6.5 * s} 0 -${6.5 * s} -${6 * s}z" fill="url(#avShade)"/>
    <path d="M${cx - 13 * s} ${y}l${4 * s} 0M${cx + 6 * s} ${y}l${4 * s} 0" stroke="#fff" stroke-width="1.3" stroke-linecap="round" opacity=".75"/></g>`;
  // əl / pəncə: .pw — aşağıdan qalxıb yellənir
  const paw = (c, pad = '#ffb3c1', glove) => `<g class="pw"><path d="M49 66v-11" stroke="${c}" stroke-width="9" stroke-linecap="round"/><ellipse cx="49" cy="52" rx="7.2" ry="7.8" fill="${c}"/>${glove
    ? `<path d="M43.5 49.5v-6M47 48.5v-7.5M50.8 48.5v-7.5M54.4 49.5v-6" stroke="${c}" stroke-width="3.2" stroke-linecap="round"/><path d="M42.6 52q6.4 3 12.8 0" stroke="#0002" stroke-width="1.2" fill="none"/>`
    : `<ellipse cx="49" cy="54" rx="3.4" ry="2.8" fill="${pad}"/><circle cx="44.6" cy="48.6" r="1.6" fill="${pad}"/><circle cx="48" cy="46.6" r="1.6" fill="${pad}"/><circle cx="51.6" cy="46.8" r="1.6" fill="${pad}"/><circle cx="54.4" cy="49.2" r="1.6" fill="${pad}"/>`}</g>`;
  const wrap = (bg, body) => `<circle cx="32" cy="32" r="32" fill="${bg}"/><g clip-path="url(#avClip)"><g class="hd">${body}</g></g>`;

  window.AVATARS = [
    ['cat', 'Pişik', wrap('#ffe9d2', `
      <path d="M11 27L15 5l14 12z" fill="url(#avCat)"/><path d="M53 27L49 5 35 17z" fill="url(#avCat)"/><path d="M14.5 21l2-11 8 7z" fill="#f6a99b"/><path d="M49.5 21l-2-11-8 7z" fill="#f6a99b"/>
      <ellipse cx="32" cy="37" rx="22" ry="19.5" fill="url(#avCat)"/><path d="M10.5 40q-2 6 4 8M53.5 40q2 6-4 8" stroke="#e07f33" stroke-width="3" fill="none" stroke-linecap="round"/>
      <path d="M28.5 18.5q2.2 4 0 7.5M35.5 18.5q-2.2 4 0 7.5M32 17.5v8.5M14 32q4 1 6 4M50 32q-4 1-6 4" stroke="#c4611f" stroke-width="1.8" fill="none" stroke-linecap="round"/>
      <ellipse cx="32" cy="45" rx="10" ry="7.5" fill="#fff4e8"/>${eyes(23.5, 40.5, 35, 4.6, '#8bd36b', 1)}${blush(19, 45, 43)}
      <path d="M29.6 41.2h4.8l-2.4 2.8z" fill="#e8768c"/>${mouth(32, 45.4)}
      <path d="M19 44.5H8.5M19 47l-9.5 2.5M45 44.5h10.5M45 47l9.5 2.5" stroke="#fff" stroke-width="1" stroke-linecap="round" opacity=".9"/>${shades(35)}${paw('#f2a259')}`)],
    ['bear', 'Ayı', wrap('#efe0d2', `
      <circle cx="15" cy="17" r="8.5" fill="url(#avBear)"/><circle cx="49" cy="17" r="8.5" fill="url(#avBear)"/><circle cx="15" cy="17" r="4.6" fill="#d9a07c"/><circle cx="49" cy="17" r="4.6" fill="#d9a07c"/>
      <ellipse cx="32" cy="36" rx="22" ry="21" fill="url(#avBear)"/><ellipse cx="32" cy="45" rx="11.5" ry="9" fill="#e8c4a2"/>
      ${eyes(23, 41, 32.5, 3.6, '#4a2c18')}${blush(18.5, 45.5, 41)}
      <ellipse cx="32" cy="40.5" rx="4.4" ry="3.2" fill="#2b1a10"/><ellipse cx="30.8" cy="39.6" rx="1.4" ry=".8" fill="#fff" opacity=".7"/><path d="M32 43.6v2" stroke="#5a3420" stroke-width="1.5"/>${mouth(32, 46, '#5a3420', 4)}
      ${shades(32.5)}${paw('#8e5a37', '#e8c4a2')}`)],
    ['frog', 'Qurbağa', wrap('#dcf7d4', `
      <ellipse cx="32" cy="43" rx="25" ry="18" fill="url(#avFrog)"/><circle cx="20" cy="25" r="10" fill="url(#avFrog)"/><circle cx="44" cy="25" r="10" fill="url(#avFrog)"/>
      <circle cx="20" cy="25" r="6.8" fill="#fff"/><circle cx="44" cy="25" r="6.8" fill="#fff"/>${eyes(20.5, 43.5, 25.5, 4.2, '#2d2d2d')}
      <path d="M17 39q-3 1-2 4M47 39q3 1 2 4" stroke="#2e7d32" stroke-width="1.4" fill="none" opacity=".6"/><circle cx="29" cy="37" r=".9" fill="#2e7d32"/><circle cx="35" cy="37" r=".9" fill="#2e7d32"/>
      ${blush(16, 48, 44)}<path class="m0" d="M20 45q12 7 24 0" stroke="#256b29" stroke-width="2" fill="none" stroke-linecap="round"/><g class="m1"><path d="M19 44.5q13 13 26 0z" fill="#8f2a2e"/><path d="M26 49.5q6 4 12 0q-6-2.5-12 0z" fill="#ff7b8e"/></g>
      <circle cx="40" cy="52" r="1.8" fill="#2e7d32" opacity=".35"/><circle cx="23" cy="53" r="1.3" fill="#2e7d32" opacity=".35"/>${shades(25, 32, 1.12)}${paw('#5cb85c', '#a5e39b')}`)],
    ['penguin', 'Pinqvin', wrap('#dff1ff', `
      <ellipse cx="32" cy="40" rx="23" ry="26" fill="url(#avPeng)"/><path d="M32 22c-9 0-15.5 5-15.5 13 0 12 7 21 15.5 21s15.5-9 15.5-21c0-8-6.5-13-15.5-13z" fill="#fff"/>
${eyes(25.5, 38.5, 33.5, 3.4, '#22324d')}${blush(21, 43, 40.5, '#ff9fb0')}
      <path d="M28 39.5q4-2 8 0l-4 4.5z" fill="#ffa62b"/><path d="M28 39.5q4-1 8 0" stroke="#e07f00" stroke-width="1" fill="none"/>
      <path class="m0" d="M30 45.2q2 1 4 0" stroke="#c46a00" stroke-width="1.3" fill="none" stroke-linecap="round"/><g class="m1"><path d="M28.5 43.6q3.5 6 7 0z" fill="#ff9a1c"/><path d="M30.5 45.3q1.5 1.8 3 0z" fill="#ff6b6b"/></g>
      <ellipse cx="32" cy="62" rx="9" ry="3" fill="#ffa62b"/>${shades(33.5, 32, .9)}${paw('#26354f', '#3e5277')}`)],
    ['owl', 'Bayquş', wrap('#f1e6d6', `
      <path d="M13 13l9 12M51 13l-9 12" stroke="#7a4f2c" stroke-width="5.5" stroke-linecap="round"/><ellipse cx="32" cy="38" rx="22" ry="23" fill="url(#avOwl)"/>
      <ellipse cx="32" cy="50" rx="13" ry="11" fill="#f3dfbf"/><path d="M25 47q3 2.5 6 0M33 47q3 2.5 6 0M28 52q3 2.5 6 0" stroke="#d1ad80" stroke-width="1.5" fill="none"/>
      <circle cx="23.5" cy="32" r="9" fill="#fbecd0"/><circle cx="40.5" cy="32" r="9" fill="#fbecd0"/>${eyes(23.5, 40.5, 32, 5.4, '#f5a524')}
      <path d="M29.2 38.5h5.6l-2.8 5z" fill="#ffb627"/><path class="m0" d="M30 46.2q2 1.2 4 0" stroke="#8a5a2b" stroke-width="1.3" fill="none" stroke-linecap="round"/><g class="m1"><path d="M28.6 45q3.4 4.6 6.8 0z" fill="#ffb627"/></g>
      ${blush(15.5, 48.5, 40)}${shades(32, 32, 1.05)}${paw('#9c6b43', '#f3dfbf')}`)],
    ['fox', 'Tülkü', wrap('#ffead9', `
      <path d="M10 28L13 4l16 15z" fill="url(#avFox)"/><path d="M54 28L51 4 35 19z" fill="url(#avFox)"/><path d="M13 22l1.6-12 9 8z" fill="#3a2418"/><path d="M51 22l-1.6-12-9 8z" fill="#3a2418"/>
      <path d="M9 30q23-14 46 0q-2 18-23 28Q11 48 9 30z" fill="url(#avFox)"/><path d="M14 34q12 2 18 22q6-20 18-22q-3 12-18 22Q17 46 14 34z" fill="#fff8f0"/>
      ${eyes(23.5, 40.5, 33.5, 3.8, '#c77c18')}${blush(19.5, 44.5, 41)}<ellipse cx="32" cy="45.5" rx="3.2" ry="2.4" fill="#2a1a14"/><ellipse cx="31.1" cy="44.9" rx="1" ry=".6" fill="#fff" opacity=".7"/>
      ${mouth(32, 49, '#6b3a1f', 3.5)}${shades(33.5)}${paw('#e8743b', '#ffd2b5')}`)],
    ['santa', 'Şaxta baba', wrap('#ffe4e4', `
      <circle cx="9" cy="10" r="1.6" fill="#fff"/><circle cx="57" cy="34" r="1.3" fill="#fff"/><circle cx="6" cy="44" r="1.1" fill="#fff"/>
      <path d="M11 27Q13 4 35 5q15 1 21 13l-6 3Q45 13 39 13q5 6 8 14z" fill="url(#avSanta)"/><circle cx="54" cy="21" r="5" fill="#fff"/><circle cx="52.6" cy="19.6" r="1.6" fill="#e8edf3"/>
      <ellipse cx="32" cy="38" rx="15" ry="14" fill="url(#avSkin)"/>
      <path d="M14.5 38q-1 25 17.5 25t17.5-25q-3.5 5-8.5 4.2q-3 5-9 5t-9-5q-5 .8-8.5-4.2z" fill="url(#avBeard)"/><path d="M20 47q3 6 6 7M44 47q-3 6-6 7M32 52v8" stroke="#dfe5ee" stroke-width="1.4" fill="none" stroke-linecap="round"/>
      <rect x="9" y="23" width="46" height="9" rx="4.5" fill="#fff"/><path d="M13 28q4 2 8 0t8 0 8 0 8 0 8 0" stroke="#e8edf3" stroke-width="1.4" fill="none"/>
      <path d="M22.5 33q4-2.6 8 0M33.5 33q4-2.6 8 0" stroke="#fff" stroke-width="2.4" fill="none" stroke-linecap="round"/>
      ${eyes(26.5, 37.5, 37, 2.6, '#2b3a55')}${blush(21.5, 42.5, 42, '#ff6b7d')}
      <ellipse cx="32" cy="42" rx="3" ry="2.5" fill="#f28b82"/><ellipse cx="31" cy="41.2" rx="1" ry=".6" fill="#fff" opacity=".7"/>
      ${mouth(32, 48.6, '#a12a32', 3.2)}<path d="M22.5 46q4.5-4.2 9.5-.8q5-3.4 9.5.8q-4.5 2.6-9.5.4q-5 2.2-9.5-.4z" fill="#fff" stroke="#e3e8ef" stroke-width=".8"/>
      ${shades(37, 32, .66)}${paw('#d42a33', '#fff', 1)}`)],
    ['lion', 'Şir', wrap('#fff1d6', `
      ${[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map(a => `<ellipse cx="32" cy="12" rx="7.5" ry="11" fill="url(#avLionM)" transform="rotate(${a} 32 36)"/>`).join('')}
      <circle cx="14" cy="20" r="5" fill="#f0a640"/><circle cx="50" cy="20" r="5" fill="#f0a640"/><circle cx="14" cy="20" r="2.5" fill="#d9822b"/><circle cx="50" cy="20" r="2.5" fill="#d9822b"/>
      <ellipse cx="32" cy="37" rx="17.5" ry="17" fill="url(#avLion)"/><ellipse cx="32" cy="45" rx="9" ry="6.8" fill="#fff3dc"/>${eyes(25, 39, 34, 3.5, '#a0661c')}${blush(19.5, 44.5, 41)}
      <path d="M28.8 40.5h6.4l-3.2 3.4z" fill="#7a3b1e"/>${mouth(32, 45.5, '#7a3b1e', 4)}${shades(34, 32, .88)}${paw('#f0a640', '#ffe0b0')}`)],
    ['panda', 'Panda', wrap('#e8f6ec', `
      <circle cx="14.5" cy="16" r="8" fill="#1f1f24"/><circle cx="49.5" cy="16" r="8" fill="#1f1f24"/><ellipse cx="32" cy="36" rx="22.5" ry="21" fill="url(#avPanda)"/>
      <ellipse cx="22.5" cy="33" rx="6.2" ry="8" fill="#1f1f24" transform="rotate(25 22.5 33)"/><ellipse cx="41.5" cy="33" rx="6.2" ry="8" fill="#1f1f24" transform="rotate(-25 41.5 33)"/>
      ${eyes(23, 41, 32.5, 3, '#4b4b55')}${blush(17, 47, 42.5)}<ellipse cx="32" cy="41.5" rx="3.6" ry="2.6" fill="#1f1f24"/><ellipse cx="31" cy="40.8" rx="1.1" ry=".6" fill="#fff" opacity=".7"/>
      ${mouth(32, 45.6, '#33333a', 3.8)}${shades(33)}${paw('#26262c', '#55555f')}`)],
    ['robot', 'Robot', wrap('#e3ecf7', `
      <path d="M32 12V5" stroke="#8b97ab" stroke-width="2.4"/><circle class="led" cx="32" cy="4.5" r="3" fill="#ff5d6c"/>
      <rect x="6" y="28" width="6" height="12" rx="2.5" fill="#9aa6ba"/><rect x="52" y="28" width="6" height="12" rx="2.5" fill="#9aa6ba"/>
      <rect x="10" y="12" width="44" height="40" rx="13" fill="url(#avBot)" stroke="#9aa6ba" stroke-width="1.5"/><rect x="15" y="19" width="34" height="25" rx="9" fill="url(#avScr)"/>
      <g class="e"><rect x="20.5" y="26" width="7" height="7" rx="3.5" fill="#53e8ff"/><rect x="36.5" y="26" width="7" height="7" rx="3.5" fill="#53e8ff"/><circle cx="25.5" cy="27.6" r="1.2" fill="#fff"/><circle cx="41.5" cy="27.6" r="1.2" fill="#fff"/></g>
      <path class="m0" d="M26 38.5h12" stroke="#53e8ff" stroke-width="2" stroke-linecap="round"/><path class="m1" d="M25 37q7 6 14 0" stroke="#53e8ff" stroke-width="2.2" fill="none" stroke-linecap="round"/>
      <circle cx="18" cy="48" r="1.4" fill="#ff9f1c"/><circle cx="23" cy="48" r="1.4" fill="#16c784"/><rect x="18" y="54" width="28" height="12" rx="5" fill="#c3cddc"/>
      ${shades(29.5, 32, .95)}${paw('#c3cddc', '#9aa6ba', 1)}`)],
    ['unicorn', 'Təkbuynuz', wrap('#f6ecff', `
      <path d="M32 2l-4.6 17h9.2z" fill="url(#avHorn)"/><path d="M29.5 12.5l5-2M28.6 16l6.8-2.6" stroke="#d89b00" stroke-width="1.1"/>
      <path d="M16 18l3-11 8 9z" fill="#fff"/><path d="M48 18l-3-11-8 9z" fill="#fff"/><path d="M18.5 15l1.6-5 4 4.4z" fill="#ffc6e0"/><path d="M45.5 15l-1.6-5-4 4.4z" fill="#ffc6e0"/>
      <ellipse cx="32" cy="38" rx="20.5" ry="20" fill="url(#avUni)"/><path d="M13 30q-4 14 4 26q-1-14 6-22q2-9 9-12q-13-2-19 8z" fill="url(#avMane)"/><path d="M51 30q4 14-4 26q1-14-6-22" fill="url(#avMane)" opacity=".9"/>
      ${eyes(24.5, 39.5, 35, 3.6, '#7b56d6')}<path d="M19.5 31.5l-2.6-1.6M21.5 30.4l-1.6-2.4M44.5 31.5l2.6-1.6M42.5 30.4l1.6-2.4" stroke="#3b2a5a" stroke-width="1.3" stroke-linecap="round"/>
      ${blush(19.5, 44.5, 42.5, '#ff7eb6')}<ellipse cx="32" cy="46" rx="8" ry="5.5" fill="#ffe3f1"/><circle cx="29.5" cy="45" r=".9" fill="#c4709c"/><circle cx="34.5" cy="45" r=".9" fill="#c4709c"/>${mouth(32, 48.4, '#a0507a', 3.4)}
      ${shades(35)}${paw('#ffffff', '#ffc6e0')}`)],
    ['dragon', 'Əjdaha', wrap('#dff7ee', `
      <path d="M17 18l-5-13 11 8zM47 18l5-13-11 8z" fill="#f5c400"/><path d="M8 30l-6-6 8-1zM56 30l6-6-8-1z" fill="#1f9a74"/>
      <ellipse cx="32" cy="36" rx="22" ry="20.5" fill="url(#avDrg)"/><path d="M24 18q4-4 8 0q4-4 8 0" stroke="#127a5a" stroke-width="2" fill="none"/>
      <ellipse cx="32" cy="46" rx="13" ry="9" fill="#bff3dc"/>${eyes(23, 41, 33, 4.2, '#ffc928', 1)}<path d="M18.5 26q4.5-2.5 9 0M45.5 26q-4.5-2.5-9 0" stroke="#127a5a" stroke-width="2" fill="none" stroke-linecap="round"/>
      ${blush(17.5, 46.5, 40.5)}<ellipse cx="28" cy="43" rx="1.4" ry="1" fill="#127a5a"/><ellipse cx="36" cy="43" rx="1.4" ry="1" fill="#127a5a"/>
      <path class="m0" d="M25 48.5q7 4 14 0" stroke="#127a5a" stroke-width="1.8" fill="none" stroke-linecap="round"/><g class="m1"><path d="M24.5 47.5q7.5 9 15 0z" fill="#8f2a2e"/><path d="M27 47.6l1.4 2.4 1.4-2.4M34.2 47.6l1.4 2.4 1.4-2.4" fill="#fff"/></g>
      ${shades(33)}${paw('#2aae84', '#bff3dc')}`)],
    ['astronaut', 'Astronavt', wrap('#e6ecff', `
      <circle cx="10" cy="12" r="1.2" fill="#fff"/><circle cx="54" cy="9" r="1" fill="#fff"/><circle cx="57" cy="22" r=".8" fill="#fff"/>
      <rect x="5" y="30" width="6" height="12" rx="3" fill="#cfd8e6"/><rect x="53" y="30" width="6" height="12" rx="3" fill="#cfd8e6"/>
      <circle cx="32" cy="35" r="25" fill="url(#avGlass)" stroke="#aab6c9" stroke-width="1.5"/><ellipse cx="32" cy="35" rx="19" ry="17.5" fill="url(#avVis)"/>
      <ellipse cx="32" cy="37" rx="13" ry="13" fill="url(#avSkin)"/><path d="M19 33q2-12 13-12t13 12q-5-6-13-6t-13 6z" fill="#5a3a26"/>
      ${eyes(27, 37, 36, 2.6, '#3a2a20')}${blush(23, 41, 41.5)}${mouth(32, 43.5, '#9a4a30', 3)}
      <path d="M17 26q4-7 11-9" stroke="#fff" stroke-width="2.4" fill="none" stroke-linecap="round" opacity=".55"/><circle cx="44" cy="25" r="1.8" fill="#fff" opacity=".5"/>
      <rect x="20" y="57" width="24" height="9" rx="3" fill="#f1f4fa"/><circle cx="32" cy="61" r="2" fill="#ff5d6c"/>${shades(36, 32, .62)}${paw('#f1f4fa', '#cfd8e6', 1)}`)]
  ];
})();
window.FREE_AVATARS = 7; // ilk 7-si pulsuz (7-ci — mövsümi Şaxta baba)
// Yeni il mövsümü: 1 dekabr – 15 yanvar (qar, şimşəyin papağı, bayram sözləri)
window.isXmas = () => { const d = new Date(), m = d.getMonth(), day = d.getDate(); return (m === 11) || (m === 0 && day <= 15); };
// Adın rəngi (0 = adi). 1+ Premium.
window.NAME_COLORS = [
 ['Adi','#1f2a37'],
 ['Qürub','linear-gradient(90deg,#ff7e5f,#feb47b)'],
 ['Okean','linear-gradient(90deg,#2f80ed,#56ccf2)'],
 ['Kral','linear-gradient(90deg,#7b56d6,#d6336c)'],
 ['Nanə','linear-gradient(90deg,#11998e,#38ef7d)'],
 ['Qızıl','linear-gradient(90deg,#b8860b,#f5c400,#b8860b)'],
 ['Göy qurşağı','linear-gradient(90deg,#ef5d5d,#ff9f1c,#f5c400,#16956a,#2f7de1,#7b56d6)']
];
// Adın forması
window.NAME_STYLES = ['Adi','Kursiv','BÖYÜK','Neon'];
// Avatar çərçivəsi
window.FRAMES = ['Yoxdur','Qızıl parıltı','Göy qurşağı','Alov'];
