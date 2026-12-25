'use strict';
// Coloring pages: line art in an 800x600 box. Every area is a closed shape so the bucket fill stays inside.

function star(cx, cy, r1, r2, n = 5, rot = -90) {
  const pts = [];
  for (let i = 0; i < n * 2; i++) {
    const r = i % 2 ? r2 : r1;
    const a = (rot + i * 180 / n) * Math.PI / 180;
    pts.push((cx + r * Math.cos(a)).toFixed(1) + ',' + (cy + r * Math.sin(a)).toFixed(1));
  }
  return `<polygon points="${pts.join(' ')}"/>`;
}

function heart(cx, cy, s) {
  return `<path d="M${cx} ${cy + 0.9 * s} C${cx - 1.4 * s} ${cy - 0.1 * s} ${cx - 0.9 * s} ${cy - 1.1 * s} ${cx} ${cy - 0.45 * s} C${cx + 0.9 * s} ${cy - 1.1 * s} ${cx + 1.4 * s} ${cy - 0.1 * s} ${cx} ${cy + 0.9 * s} Z"/>`;
}

function cloud(x, y, s = 1) {
  return `<path d="M${x} ${y} a${30 * s} ${30 * s} 0 0 1 ${40 * s} ${-35 * s} a${40 * s} ${40 * s} 0 0 1 ${75 * s} ${-5 * s} a${30 * s} ${30 * s} 0 0 1 ${45 * s} ${40 * s} Z"/>`;
}

function flowerPage() {
  const cx = 400, cy = 210, rc = 48;
  const P = (r, deg) => {
    const a = deg * Math.PI / 180;
    return (cx + r * Math.cos(a)).toFixed(1) + ' ' + (cy + r * Math.sin(a)).toFixed(1);
  };
  let petals = '';
  for (let k = 0; k < 6; k++) {
    const a = -90 + k * 60;
    petals += `<path d="M${P(rc, a - 26)} C${P(110, a - 40)} ${P(160, a - 18)} ${P(160, a)} C${P(160, a + 18)} ${P(110, a + 40)} ${P(rc, a + 26)}"/>`;
  }
  return `
    <circle cx="${cx}" cy="${cy}" r="${rc}"/>
    ${petals}
    <path d="M388 366 L388 560 M412 366 L412 560"/>
    <path d="M412 470 C460 420 520 425 545 440 C505 485 460 492 412 492"/>
    <path d="M388 420 C340 372 280 380 255 392 C295 436 340 446 388 444"/>
    <path d="M0 560 H800"/>
    <circle cx="690" cy="90" r="45"/>
    <path d="M690 25 V8 M690 155 V172 M625 90 H608 M755 90 H772 M644 44 L632 32 M736 44 L748 32 M644 136 L632 148 M736 136 L748 148"/>
    ${cloud(60, 120, 1)}
    ${heart(150, 470, 40)}
    ${heart(650, 470, 40)}`;
}


function magen(cx, cy, r) {
  const pt = (deg) => { const a = deg * Math.PI / 180; return (cx + r * Math.cos(a)).toFixed(1) + ',' + (cy + r * Math.sin(a)).toFixed(1); };
  return `<polygon points="${pt(-90)} ${pt(30)} ${pt(150)}"/><polygon points="${pt(90)} ${pt(210)} ${pt(330)}"/>`;
}

function flame(cx, bottom, s = 1) {
  return `<path d="M${cx} ${bottom} C${cx - 14 * s} ${bottom - 12 * s} ${cx - 12 * s} ${bottom - 34 * s} ${cx} ${bottom - 52 * s} C${cx + 12 * s} ${bottom - 34 * s} ${cx + 14 * s} ${bottom - 12 * s} ${cx} ${bottom} Z"/>`;
}

function menorahPage() {
  let candles = '';
  [140, 195, 250, 305, 495, 550, 605, 660].forEach((x) => {
    candles += `<rect x="${x - 15}" y="210" width="30" height="90"/>` + flame(x, 200);
  });
  candles += `<rect x="385" y="150" width="30" height="150"/>` + flame(400, 140, 1.2);
  return `
    <rect x="110" y="300" width="580" height="30" rx="8"/>
    <path d="M385 330 V520 M415 330 V520"/>
    <path d="M220 330 Q220 445 385 450 M580 330 Q580 445 415 450"/>
    <path d="M300 330 Q300 395 385 400 M500 330 Q500 395 415 400"/>
    <path d="M300 560 L500 560 L470 520 L330 520 Z"/>
    ${candles}
    <path d="M0 560 H800"/>
    ${star(60, 80, 34, 14)}${star(740, 80, 34, 14)}${star(70, 440, 26, 11)}${star(730, 440, 26, 11)}`;
}

function sufganiyaPage() {
  let sugar = '';
  [[250, 350], [300, 395], [520, 360], [560, 400], [420, 405], [350, 370], [480, 395], [210, 395], [600, 365]].forEach(([x, y]) => {
    sugar += `<path d="M${x - 8} ${y + 4} L${x + 8} ${y - 4}"/>`;
  });
  return `
    <ellipse cx="400" cy="505" rx="330" ry="48"/>
    <ellipse cx="400" cy="505" rx="250" ry="30"/>
    <path d="M150 380 C150 250 650 250 650 380 C650 470 150 470 150 380 Z"/>
    <path d="M330 315 C350 283 450 283 470 315 C462 340 445 325 437 350 C428 372 410 338 398 358 C386 330 370 352 356 335 C346 322 334 335 330 315 Z"/>
    ${sugar}
    ${heart(110, 140, 50)}${heart(690, 140, 50)}
    ${star(400, 90, 50, 22)}`;
}

function dreidelPage() {
  return `
    <rect x="378" y="80" width="44" height="90" rx="10"/>
    <path d="M270 170 L530 170 L530 380 L400 530 L270 380 Z"/>
    <path d="M530 170 L585 198 L585 388 L400 530"/>
    <path d="M396 245 H420 V345 H360" stroke-width="16"/>
    ${star(120, 120, 50, 22)}${star(680, 90, 40, 17)}
    <circle cx="140" cy="450" r="55"/><circle cx="140" cy="450" r="38"/>
    <circle cx="670" cy="470" r="50"/><circle cx="670" cy="470" r="34"/>
    <path d="M0 560 H800"/>`;
}

function oilJugPage() {
  return `
    <rect x="340" y="150" width="120" height="24" rx="8"/>
    <rect x="358" y="174" width="84" height="76"/>
    <path d="M330 250 C230 300 230 500 330 540 L470 540 C570 500 570 300 470 250 Z"/>
    <ellipse cx="400" cy="405" rx="105" ry="85"/>
    ${magen(400, 408, 62)}
    <path d="M400 60 C385 85 378 100 378 112 A22 22 0 0 0 422 112 C422 100 415 85 400 60 Z"/>
    <path d="M330 80 L305 60 M470 80 L495 60 M320 120 H290 M480 120 H510"/>
    <path d="M0 560 H800"/>
    ${star(110, 130, 48, 20)}${star(690, 130, 48, 20)}${star(120, 440, 34, 14)}${star(680, 440, 34, 14)}`;
}

function geltPage() {
  const coin = (x, y, r) => `<circle cx="${x}" cy="${y}" r="${r}"/><circle cx="${x}" cy="${y}" r="${r * 0.72}"/>` + magen(x, y + 2, r * 0.5);
  return `
    <path d="M300 300 C190 350 200 545 400 545 C600 545 610 350 500 300 Z"/>
    <path d="M345 300 L318 218 Q400 250 482 218 L455 300"/>
    <path d="M330 300 H470" stroke-width="14"/>
    ${magen(400, 435, 62)}
    ${coin(140, 470, 62)}${coin(660, 470, 62)}${coin(140, 300, 48)}${coin(660, 300, 48)}${coin(400, 110, 55)}
    <path d="M0 560 H800"/>`;
}

function wheel(x, y, r) {
  return `<circle cx="${x}" cy="${y}" r="${r}"/><circle cx="${x}" cy="${y}" r="${Math.round(r * 0.36)}"/>`;
}

function busPage() {
  return `
    <path d="M120 170 H680 Q710 170 710 200 V440 H660 A60 60 0 0 0 540 440 H260 A60 60 0 0 0 140 440 H90 V200 Q90 170 120 170 Z"/>
    <rect x="110" y="200" width="85" height="90" rx="10"/>
    <rect x="215" y="200" width="85" height="90" rx="10"/>
    <rect x="320" y="200" width="85" height="90" rx="10"/>
    <rect x="425" y="200" width="80" height="240"/>
    <path d="M465 200 V440"/>
    <rect x="433" y="215" width="24" height="90" rx="6"/><rect x="473" y="215" width="24" height="90" rx="6"/>
    <rect x="525" y="200" width="55" height="90" rx="10"/>
    <path d="M600 195 H690 Q698 195 698 205 V320 H600 Z"/>
    <path d="M90 330 H425 M90 360 H425 M505 330 H710 M505 360 H710"/>
    <circle cx="688" cy="400" r="13"/>
    ${wheel(200, 440, 50)}${wheel(600, 440, 50)}
    <path d="M0 490 H800"/>
    <path d="M30 490 V250"/><circle cx="30" cy="222" r="28"/>
    ${cloud(150, 110, 1)}
    <circle cx="560" cy="85" r="40"/>
    <path d="M560 30 V15 M560 140 V155 M505 85 H490 M615 85 H630"/>`;
}

function truckPage() {
  return `
    <rect x="80" y="170" width="420" height="240" rx="8"/>
    <path d="M500 250 H620 L690 320 V410 H500"/>
    <path d="M520 270 H610 L655 318 H520 Z"/>
    <path d="M530 350 H565"/>
    <rect x="676" y="345" width="14" height="25"/>
    <path d="M80 410 H690 V440 H645 A45 45 0 0 0 555 440 H345 A45 45 0 0 0 255 440 H205 A45 45 0 0 0 115 440 H80 Z"/>
    ${wheel(600, 440, 38)}${wheel(300, 440, 38)}${wheel(160, 440, 38)}
    ${heart(290, 290, 60)}
    ${star(150, 230, 30, 13)}${star(430, 230, 30, 13)}
    <path d="M0 478 H800"/>
    ${cloud(560, 120, 1)}
    <circle cx="140" cy="80" r="38"/>`;
}

function trainPage() {
  return `
    <rect x="455" y="140" width="180" height="24" rx="6"/>
    <rect x="470" y="164" width="150" height="196"/>
    <rect x="500" y="190" width="90" height="70" rx="8"/>
    <rect x="620" y="230" width="130" height="130"/>
    <path d="M680 230 V175 L662 150 H738 L720 175 V230"/>
    <circle cx="700" cy="105" r="22"/><circle cx="650" cy="70" r="30"/><circle cx="580" cy="45" r="22"/>
    <rect x="455" y="360" width="310" height="30"/>
    <rect x="60" y="220" width="330" height="140" rx="8"/>
    <rect x="90" y="245" width="70" height="60" rx="8"/><rect x="190" y="245" width="70" height="60" rx="8"/><rect x="290" y="245" width="70" height="60" rx="8"/>
    <rect x="50" y="360" width="350" height="30"/>
    <rect x="400" y="368" width="55" height="14"/>
    ${wheel(530, 430, 40)}${wheel(690, 430, 40)}${wheel(130, 430, 40)}${wheel(320, 430, 40)}
    <path d="M0 470 H800"/>
    <path d="M20 470 V495 M100 470 V495 M180 470 V495 M260 470 V495 M340 470 V495 M420 470 V495 M500 470 V495 M580 470 V495 M660 470 V495 M740 470 V495"/>
    <path d="M0 495 H800"/>
    ${cloud(90, 110, 1)}`;
}

function airplanePage() {
  let windows = '';
  for (let x = 260; x <= 530; x += 45) windows += `<circle cx="${x}" cy="285" r="13"/>`;
  return `
    <path d="M120 300 C120 260 160 250 200 250 H600 C680 250 720 280 740 300 C720 320 680 340 600 340 H200 C160 340 120 330 120 300 Z"/>
    <path d="M165 252 L120 150 H185 L250 250"/>
    <path d="M400 250 L340 150 H395 L480 250"/>
    <path d="M380 340 L300 455 H370 L480 340"/>
    <path d="M640 266 Q690 270 718 290 H640 Z"/>
    ${windows}
    <path d="M200 315 H600"/>
    ${cloud(560, 160, 1.1)}${cloud(80, 470, 1)}${cloud(560, 500, 0.9)}
    <circle cx="70" cy="70" r="40"/>`;
}

function helicopterPage() {
  return `
    <ellipse cx="380" cy="330" rx="140" ry="90"/>
    <path d="M440 270 C500 270 515 320 512 345 H440 Z"/>
    <rect x="300" y="285" width="60" height="45" rx="10"/>
    <path d="M248 300 H100 V330 H240"/>
    <path d="M100 300 L70 245 H110 L135 300"/>
    <circle cx="85" cy="330" r="30"/><path d="M85 300 V360 M55 330 H115"/>
    <rect x="365" y="215" width="30" height="25"/>
    <rect x="150" y="200" width="460" height="16" rx="8"/>
    <path d="M330 414 V468 M440 411 V468"/>
    <path d="M270 468 H540 Q565 468 565 448"/>
    ${cloud(560, 120, 1)}${cloud(60, 480, 0.9)}
    <circle cx="700" cy="420" r="40"/>`;
}

function boatPage() {
  return `
    <path d="M120 380 H680 L620 470 H180 Z"/>
    <path d="M140 410 H660"/>
    <rect x="300" y="290" width="200" height="90" rx="8"/>
    <circle cx="350" cy="335" r="20"/><circle cx="450" cy="335" r="20"/>
    <rect x="420" y="225" width="40" height="65"/>
    <circle cx="455" cy="190" r="16"/><circle cx="485" cy="160" r="22"/>
    <path d="M330 290 V170"/>
    <path d="M330 170 L395 192 L330 214 Z"/>
    <circle cx="600" cy="440" r="20"/><circle cx="600" cy="440" r="9"/>
    <path d="M-30 488 Q20 468 70 488 T170 488 T270 488 T370 488 T470 488 T570 488 T670 488 T770 488 T870 488"/>
    <path d="M-30 550 Q20 530 70 550 T170 550 T270 550 T370 550 T470 550 T570 550 T670 550 T770 550 T870 550"/>
    <circle cx="680" cy="100" r="45"/>
    <path d="M120 120 q15 -15 30 0 q15 -15 30 0 M200 170 q12 -12 24 0 q12 -12 24 0"/>
    ${cloud(220, 260, 0.8)}`;
}

function dogPage() {
  return `
    <circle cx="400" cy="220" r="100"/>
    <path d="M306 186 C250 170 230 260 260 320 C290 340 310 300 313 270"/>
    <path d="M494 186 C550 170 570 260 540 320 C510 340 490 300 487 270"/>
    <circle cx="365" cy="200" r="13" class="f"/><circle cx="435" cy="200" r="13" class="f"/>
    <ellipse cx="400" cy="265" rx="45" ry="32"/>
    <ellipse cx="400" cy="250" rx="16" ry="11" class="f"/>
    <path d="M400 261 V280 M400 280 Q385 292 372 282 M400 280 Q415 292 428 282"/>
    <path d="M350 307 C280 380 290 540 330 545 H470 C510 540 520 380 450 307"/>
    <ellipse cx="400" cy="440" rx="45" ry="60"/>
    <ellipse cx="358" cy="547" rx="40" ry="18"/><ellipse cx="442" cy="547" rx="40" ry="18"/>
    <path d="M497 505 C580 500 610 420 585 385 C575 372 560 382 566 395 C585 430 560 470 501 466"/>
    <circle cx="150" cy="510" r="45"/><path d="M105 510 Q150 480 195 510"/>
    <path d="M615 520 H705"/><path d="M615 542 H705"/>
    <circle cx="607" cy="519" r="14"/><circle cx="607" cy="543" r="14"/><circle cx="713" cy="519" r="14"/><circle cx="713" cy="543" r="14"/>
    <path d="M0 565 H800"/>
    ${heart(120, 120, 45)}${star(690, 110, 45, 20)}`;
}

function elephantPage() {
  return `
    <circle cx="560" cy="260" r="95"/>
    <path d="M471 228 C340 185 175 215 172 340 C170 400 185 430 200 440 V540 H260 V460 H420 V540 H480 V420 C485 380 487 350 487 321"/>
    <path d="M522 195 C470 205 455 330 522 342 C550 320 550 220 522 195 Z"/>
    <circle cx="592" cy="232" r="10" class="f"/>
    <path d="M607 342 C605 420 640 480 695 470 C715 466 712 440 692 442 C665 445 655 400 642 307"/>
    <path d="M174 320 Q138 345 148 390"/>
    <path d="M205 540 Q215 527 225 540 M235 540 Q245 527 255 540 M425 540 Q435 527 445 540 M455 540 Q465 527 475 540"/>
    <path d="M0 540 H800"/>
    <circle cx="100" cy="95" r="45"/>
    ${cloud(300, 110, 1)}
    <path d="M760 540 V470"/><circle cx="760" cy="450" r="20"/><circle cx="760" cy="450" r="8" class="f"/>
    ${heart(700, 120, 40)}`;
}

function lionPage() {
  const cx = 400, cy = 270, R = 165, n = 14;
  let d = '';
  for (let i = 0; i <= n; i++) {
    const a = (i / n) * 2 * Math.PI;
    const x = (cx + R * Math.cos(a)).toFixed(1), y = (cy + R * Math.sin(a)).toFixed(1);
    d += i === 0 ? `M${x} ${y}` : ` A40 40 0 0 1 ${x} ${y}`;
  }
  return `
    <path d="${d} Z"/>
    <circle cx="400" cy="270" r="110"/>
    <path d="M337 180 A28 28 0 1 1 381 162"/>
    <path d="M419 162 A28 28 0 1 1 463 180"/>
    <circle cx="360" cy="250" r="14" class="f"/><circle cx="440" cy="250" r="14" class="f"/>
    <path d="M375 292 H425 L400 318 Z"/>
    <path d="M400 318 V335 M400 335 Q380 352 362 338 M400 335 Q420 352 438 338"/>
    <circle cx="340" cy="315" r="4" class="f"/><circle cx="328" cy="300" r="4" class="f"/><circle cx="460" cy="315" r="4" class="f"/><circle cx="472" cy="300" r="4" class="f"/>
    <path d="M0 560 H800"/>
    <path d="M90 560 L100 525 L110 560 M120 560 L130 515 L140 560 M660 560 L670 525 L680 560 M690 560 L700 515 L710 560"/>
    <circle cx="690" cy="90" r="45"/>
    <path d="M690 25 V10 M690 155 V170 M625 90 H610 M755 90 H770"/>
    ${star(110, 120, 40, 17)}`;
}

function rabbitPage() {
  return `
    <circle cx="400" cy="260" r="90"/>
    <path d="M342 191 C300 80 310 20 340 20 C370 20 380 100 369 175"/>
    <path d="M431 175 C420 100 430 20 460 20 C490 20 500 80 458 191"/>
    <path d="M345 150 C325 90 328 50 342 48 C358 50 360 100 357 150 Z"/>
    <path d="M443 150 C440 100 442 50 458 48 C472 50 475 90 455 150 Z"/>
    <circle cx="370" cy="245" r="12" class="f"/><circle cx="430" cy="245" r="12" class="f"/>
    <ellipse cx="400" cy="280" rx="12" ry="8" class="f"/>
    <path d="M400 288 V300 M400 300 Q388 312 378 302 M400 300 Q412 312 422 302"/>
    <circle cx="350" cy="288" r="14"/><circle cx="450" cy="288" r="14"/>
    <path d="M355 338 C280 380 290 540 340 545 H460 C510 540 520 380 445 338"/>
    <ellipse cx="400" cy="450" rx="50" ry="65"/>
    <ellipse cx="352" cy="548" rx="45" ry="18"/><ellipse cx="448" cy="548" rx="45" ry="18"/>
    <circle cx="520" cy="470" r="24"/>
    <path d="M120 380 Q150 365 180 380 L150 530 Z"/>
    <path d="M140 372 L125 320 M150 368 L150 315 M160 372 L175 320"/>
    <path d="M132 420 H150 M150 465 H164"/>
    <path d="M0 565 H800"/>
    ${heart(680, 130, 45)}
    <circle cx="660" cy="470" r="30"/><circle cx="660" cy="470" r="10" class="f"/>
    <path d="M660 500 V565"/>`;
}

function turtlePage() {
  return `
    <path d="M220 400 C220 230 580 230 580 400 Z"/>
    <path d="M300 400 C300 330 500 330 500 400"/>
    <path d="M331 361 L276 304 M400 347 L400 272 M469 361 L524 304"/>
    <path d="M210 400 H590 Q600 400 600 410 V420 H200 V410 Q200 400 210 400 Z"/>
    <circle cx="640" cy="345" r="45"/>
    <path d="M558 335 L598 328 M579 385 L601 367"/>
    <circle cx="655" cy="333" r="8" class="f"/>
    <path d="M640 365 Q655 376 670 362"/>
    <rect x="250" y="420" width="45" height="45" rx="10"/>
    <rect x="505" y="420" width="45" height="45" rx="10"/>
    <path d="M200 412 L165 425 L200 420"/>
    <path d="M0 465 H800"/>
    <circle cx="100" cy="100" r="45"/>
    ${cloud(560, 120, 1)}
    <circle cx="100" cy="530" r="22"/><circle cx="100" cy="530" r="8"/>
    <circle cx="700" cy="530" r="22"/><circle cx="700" cy="530" r="8"/>`;
}

function giraffePage() {
  const by = (x) => 380 + 70 * Math.sqrt(1 - ((x - 330) / 130) ** 2);
  let legs = '';
  [[235, 265], [285, 315], [358, 388], [408, 438]].forEach(([a, b]) => {
    legs += `<path d="M${a} ${by(a).toFixed(1)} V560 H${b} V${by(b).toFixed(1)}"/><path d="M${a} 542 H${b}"/>`;
  });
  return `
    <ellipse cx="330" cy="380" rx="130" ry="70"/>
    <path d="M400 321 L497 137 M450 353 L526 153"/>
    <ellipse cx="545" cy="120" rx="55" ry="35"/>
    <circle cx="533" cy="110" r="7" class="f"/><circle cx="588" cy="118" r="3" class="f"/>
    <path d="M565 135 Q580 142 592 132"/>
    <path d="M528 87 L520 55 M550 85 L556 55"/><circle cx="519" cy="47" r="9"/><circle cx="557" cy="47" r="9"/>
    <path d="M497 102 L465 92 L491 114"/>
${legs}
    <path d="M202 372 Q180 400 186 440"/><circle cx="186" cy="450" r="9" class="f"/>
    <ellipse cx="280" cy="370" rx="22" ry="16"/><ellipse cx="340" cy="345" rx="20" ry="14"/>
    <ellipse cx="392" cy="385" rx="22" ry="15"/><ellipse cx="300" cy="415" rx="18" ry="12"/><ellipse cx="358" cy="422" rx="16" ry="11"/>
    <circle cx="446" cy="289" r="10"/><circle cx="468" cy="241" r="10"/><circle cx="489" cy="193" r="9"/>
    <ellipse cx="90" cy="350" rx="70" ry="35"/>
    <path d="M80 560 V384 M100 560 V384 M60 560 H120"/>
    <path d="M520 560 L530 530 L540 560 M550 560 L560 520 L570 560 M660 560 L670 530 L680 560 M150 560 L160 530 L170 560"/>
    <circle cx="700" cy="90" r="42"/>
    ${cloud(300, 120, 0.9)}`;
}

function monkeyPage() {
  return `
    <circle cx="400" cy="210" r="95"/>
    <path d="M308 185 A40 40 0 1 0 308 235"/><circle cx="286" cy="210" r="16"/>
    <path d="M492 185 A40 40 0 1 1 492 235"/><circle cx="514" cy="210" r="16"/>
    <path d="M400 292 C330 292 308 250 330 215 C342 190 368 186 400 205 C432 186 458 190 470 215 C492 250 470 292 400 292 Z"/>
    <circle cx="370" cy="228" r="10" class="f"/><circle cx="430" cy="228" r="10" class="f"/>
    <circle cx="392" cy="256" r="4" class="f"/><circle cx="408" cy="256" r="4" class="f"/>
    <path d="M375 270 Q400 287 425 270"/>
    <path d="M392 116 Q395 92 412 98"/>
    <path d="M352 292 C280 340 290 520 340 525 H460 C510 520 520 340 448 292"/>
    <ellipse cx="400" cy="420" rx="55" ry="70"/>
    <path d="M300 425 C250 380 220 300 212 250 C205 222 240 215 248 240 C262 285 285 330 308 363"/>
    <path d="M160 200 C165 160 200 140 235 145 C210 155 190 175 182 205 Z"/>
    <path d="M492 363 C540 390 555 450 540 490 C530 505 510 500 512 485 C520 450 515 430 500 425"/>
    <ellipse cx="360" cy="530" rx="35" ry="15"/><ellipse cx="440" cy="530" rx="35" ry="15"/>
    <path d="M485 503 C560 520 600 560 640 540 C670 525 660 495 640 500"/>
    <path d="M0 560 H800"/>
    ${heart(680, 120, 45)}${star(110, 400, 35, 15)}
    <circle cx="700" cy="330" r="38"/>`;
}

function dinoPage() {
  const top = (x) => 380 - 95 * Math.sqrt(1 - ((x - 360) / 160) ** 2);
  let plates = '';
  [232, 277, 322, 367].forEach((x0) => {
    const x1 = x0 + 40, y0 = top(x0), y1 = top(x1);
    plates += `<path d="M${x0} ${y0.toFixed(1)} L${x0 + 20} ${(Math.min(y0, y1) - 42).toFixed(1)} L${x1} ${y1.toFixed(1)}"/>`;
  });
  return `
    <ellipse cx="360" cy="380" rx="160" ry="95"/>
    ${plates}
    <path d="M440 298 C460 210 510 165 554 164 M500 334 C520 260 550 210 580 185"/>
    <ellipse cx="610" cy="150" rx="60" ry="40"/>
    <circle cx="622" cy="138" r="8" class="f"/><circle cx="660" cy="140" r="3" class="f"/>
    <path d="M635 168 Q652 176 664 162"/>
    <path d="M210 347 C150 360 90 420 40 470 C100 450 160 430 210 413"/>
    <path d="M250 449 V540 H300 V468 M410 470 V540 H460 V454"/>
    <path d="M255 540 Q262 528 270 540 M280 540 Q287 528 295 540 M415 540 Q422 528 430 540 M440 540 Q447 528 455 540"/>
    <circle cx="330" cy="360" r="20"/><circle cx="400" cy="405" r="16"/><circle cx="290" cy="410" r="14"/>
    <path d="M600 560 L690 420 H750 L840 560"/>
    <circle cx="722" cy="390" r="18"/><circle cx="745" cy="345" r="24"/>
    <ellipse cx="110" cy="520" rx="30" ry="40"/>
    <path d="M83 510 L95 500 L105 515 L118 500 L137 510"/>
    <path d="M-30 560 H830"/>
    <circle cx="100" cy="90" r="42"/>
    ${cloud(300, 110, 0.9)}`;
}

function princessPage() {
  // ruffle along the bottom of the gown, from the left side of the skirt to the right side
  let ruffle = 'M243 511';
  const n = 6, x0 = 243, x1 = 557, w = (x1 - x0) / n;
  for (let i = 0; i < n; i++) ruffle += ` Q${(x0 + w * i + w / 2).toFixed(1)} 488 ${(x0 + w * (i + 1)).toFixed(1)} 511`;
  return `
    <path d="M348 169 C330 210 330 250 352 262 C362 240 362 210 365 192"/>
    <path d="M452 169 C470 210 470 250 448 262 C438 240 438 210 435 192"/>
    <circle cx="400" cy="150" r="55"/>
    <path d="M348 131 C370 150 390 120 400 135 C410 120 430 150 452 131"/>
    <path d="M377 100 L370 50 L388 72 L400 42 L412 72 L430 50 L423 100"/>
    <circle cx="400" cy="82" r="6"/>
    <circle cx="382" cy="160" r="6" class="f"/><circle cx="418" cy="160" r="6" class="f"/>
    <path d="M385 182 Q400 195 415 182"/>
    <circle cx="368" cy="178" r="8"/><circle cx="432" cy="178" r="8"/>
    <path d="M390 204 V235 M410 204 V235"/>
    <path d="M360 235 H440 L425 320 H375 Z"/>
    <path d="M362 248 C325 270 315 310 330 335 C340 345 352 335 345 322 C338 305 345 290 367 277"/>
    <path d="M438 248 C475 270 485 310 470 335 C460 345 448 335 455 322 C462 305 455 290 433 277"/>
    <path d="M375 320 C340 400 250 480 230 540 H570 C550 480 460 400 425 320"/>
    <path d="${ruffle}"/>
    ${heart(400, 420, 24)}${star(320, 455, 20, 9)}${star(480, 455, 20, 9)}
    <path d="M0 540 H800"/>
    ${heart(110, 120, 45)}${heart(690, 120, 45)}${star(120, 400, 40, 17)}${star(680, 400, 40, 17)}`;
}

function castlePage() {
  let top = 'M220 280';
  for (let x = 220; x < 580; x += 30) {
    if (x >= 340 && x < 460) { top += ` H${x + 30}`; continue; }
    top += (Math.round((x - 220) / 30) % 2 === 0) ? ` V258 H${x + 30} V280` : ` H${x + 30}`;
  }
  return `
    <path d="${top} V540 H220 Z"/>
    <rect x="140" y="200" width="80" height="340"/>
    <rect x="580" y="200" width="80" height="340"/>
    <path d="M130 200 L180 110 L230 200 Z M570 200 L620 110 L670 200 Z"/>
    <rect x="340" y="170" width="120" height="110"/>
    <path d="M330 170 L400 80 L470 170 Z"/>
    <path d="M180 110 V70 M620 110 V70 M400 80 V40"/>
    <path d="M180 70 L215 80 L180 90 Z M620 70 L655 80 L620 90 Z M400 40 L435 50 L400 60 Z"/>
    <path d="M360 540 V460 A40 40 0 0 1 440 460 V540"/>
    <path d="M400 420 V540"/>
    <path d="M165 330 V300 A15 15 0 0 1 195 300 V330 Z M605 330 V300 A15 15 0 0 1 635 300 V330 Z"/>
    <path d="M165 430 V400 A15 15 0 0 1 195 400 V430 Z M605 430 V400 A15 15 0 0 1 635 400 V430 Z"/>
    <circle cx="400" cy="225" r="24"/>
    <path d="M265 390 V355 A20 20 0 0 1 305 355 V390 Z M495 390 V355 A20 20 0 0 1 535 355 V390 Z"/>
    <path d="M0 540 H800"/>
    ${cloud(40, 100, 0.8)}${cloud(650, 70, 0.8)}
    ${heart(270, 120, 30)}${heart(530, 120, 30)}`;
}

function crownPage() {
  return `
    <path d="M220 420 L180 205 L300 300 L400 155 L500 300 L620 205 L580 420 Z"/>
    <rect x="220" y="420" width="360" height="60"/>
    <circle cx="180" cy="190" r="16"/><circle cx="400" cy="137" r="19"/><circle cx="620" cy="190" r="16"/>
    <ellipse cx="300" cy="450" rx="20" ry="14"/>
    <path d="M400 432 L420 450 L400 468 L380 450 Z"/>
    <ellipse cx="500" cy="450" rx="20" ry="14"/>
    ${heart(400, 340, 42)}
    <circle cx="290" cy="370" r="14"/><circle cx="510" cy="370" r="14"/>
    <ellipse cx="400" cy="532" rx="270" ry="36"/>
    ${star(100, 120, 45, 19)}${star(700, 120, 45, 19)}${star(90, 400, 32, 13)}${star(710, 400, 32, 13)}
    ${heart(220, 80, 28)}${heart(580, 80, 28)}`;
}

function heroPage(girl) {
  const torsoBottom = girl ? 340 : 360;
  const tx = (y) => (335 + 15 * (y - 210) / 150);
  const hair = girl
    ? `<path d="M352 112 C330 140 325 200 338 230 C345 210 345 180 347 155"/><path d="M448 112 C470 140 475 200 462 230 C455 210 455 180 453 155"/>
       <path d="M352 112 C370 85 430 85 448 112"/>`
    : `<path d="M352 112 L360 75 L380 92 L395 68 L410 90 L430 70 L440 95 L448 112"/>`;
  const emblem = girl
    ? `<circle cx="400" cy="272" r="38"/>${star(400, 275, 28, 12)}`
    : `<circle cx="400" cy="272" r="38"/><path d="M410 242 L385 277 H402 L390 304 L418 264 H400 Z"/>`;
  const lower = girl
    ? `<path d="M348 340 L328 400 H472 L452 340"/>
       <path d="M352 400 V525 H395 V410 H405 V525 H448 V400"/>
       <path d="M352 470 H395 M405 470 H448"/>`
    : `<path d="M${tx(340).toFixed(1)} 340 H${(800 - tx(340)).toFixed(1)}"/><rect x="388" y="342" width="24" height="15"/>
       <path d="M350 360 V525 H395 V385 H405 V525 H450 V360"/>
       <path d="M350 470 H395 M405 470 H450"/>`;
  return `
    <path d="M335 210 C290 260 250 400 230 500 L310 470 L318 361"/>
    <path d="M465 210 C510 260 550 400 570 500 L490 470 L482 361"/>
    <path d="M335 210 H465 L${(800 - tx(torsoBottom)).toFixed(1)} ${torsoBottom} H${tx(torsoBottom).toFixed(1)} Z"/>
    <path d="M335 210 C315 250 305 300 302 345 A16 16 0 0 0 334 347 C334 310 337 280 340 255"/>
    <path d="M465 210 C485 250 495 300 498 345 A16 16 0 0 1 466 347 C466 310 463 280 460 255"/>
    ${lower}
    ${emblem}
    <path d="M390 195 V210 M410 195 V210"/>
    <circle cx="400" cy="140" r="55"/>
    ${hair}
    <path d="M346 130 C380 118 420 118 454 130 L453 154 C420 165 380 165 347 154 Z"/>
    <ellipse cx="378" cy="142" rx="13" ry="8"/><ellipse cx="422" cy="142" rx="13" ry="8"/>
    <circle cx="378" cy="142" r="4" class="f"/><circle cx="422" cy="142" r="4" class="f"/>
    <path d="M385 175 Q400 187 415 175"/>
    <rect x="20" y="330" width="80" height="195"/><rect x="110" y="270" width="90" height="255"/>
    <rect x="610" y="300" width="80" height="225"/><rect x="700" y="360" width="80" height="165"/>
    <path d="M40 360 h15 M65 360 h15 M40 400 h15 M65 400 h15 M40 440 h15 M65 440 h15 M130 300 h20 M160 300 h20 M130 350 h20 M160 350 h20 M130 400 h20 M160 400 h20 M130 450 h20 M160 450 h20"/>
    <path d="M630 330 h15 M655 330 h15 M630 380 h15 M655 380 h15 M630 430 h15 M655 430 h15 M720 390 h15 M745 390 h15 M720 440 h15 M745 440 h15"/>
    <path d="M0 525 H800"/>
    ${star(130, 110, 60, 34, 8)}${star(680, 120, 40, 17)}`;
}

const PAGES = [
  { id: 'princess', name: 'נסיכה', svg: princessPage() },
  { id: 'castle', name: 'טירה', svg: castlePage() },
  { id: 'crown', name: 'כתר', svg: crownPage() },
  { id: 'hero', name: 'גיבור על', svg: heroPage(false) },
  { id: 'heroine', name: 'גיבורת על', svg: heroPage(true) },
  { id: 'menorah', name: 'חנוכייה', svg: menorahPage() },
  { id: 'dreidel', name: 'סביבון', svg: dreidelPage() },
  { id: 'sufganiya', name: 'סופגנייה', svg: sufganiyaPage() },
  { id: 'oiljug', name: 'פך השמן', svg: oilJugPage() },
  { id: 'gelt', name: 'דמי חנוכה', svg: geltPage() },
  {
    id: 'house', name: 'בית',
    svg: `
      <path d="M0 520 H800"/>
      <rect x="220" y="262" width="300" height="258"/>
      <path d="M200 272 L370 130 L540 272 Z"/>
      <path d="M470 212 V150 H505 V241"/>
      <rect x="330" y="400" width="80" height="120"/>
      <circle cx="395" cy="462" r="6" class="f"/>
      <rect x="250" y="310" width="60" height="60"/><path d="M280 310 V370 M250 340 H310"/>
      <rect x="430" y="310" width="60" height="60"/><path d="M460 310 V370 M430 340 H490"/>
      <circle cx="370" cy="210" r="25"/>
      <circle cx="680" cy="100" r="45"/>
      <path d="M680 35 V15 M680 165 V185 M615 100 H595 M745 100 H765 M634 54 L620 40 M726 54 L740 40 M634 146 L620 160 M726 146 L740 160"/>
      ${cloud(70, 120, 1)}
      <circle cx="660" cy="340" r="70"/>
      <path d="M640 520 V407 M680 520 V407"/>
      <circle cx="635" cy="320" r="9"/><circle cx="680" cy="300" r="9"/><circle cx="670" cy="360" r="9"/>
      <path d="M90 520 V470 M90 470 a18 18 0 1 1 0.1 0 Z M150 520 V480 M150 480 a15 15 0 1 1 0.1 0 Z"/>`
  },
  {
    id: 'cat', name: 'חתול',
    svg: `
      <circle cx="400" cy="240" r="120"/>
      <path d="M296 180 L300 80 L349 131"/>
      <path d="M504 180 L500 80 L451 131"/>
      <path d="M340 344 C250 420 260 560 400 560 C540 560 550 420 460 344"/>
      <path d="M508 506 C620 540 680 400 620 330 C605 315 585 330 598 345 C640 400 600 470 518 453"/>
      <ellipse cx="355" cy="220" rx="20" ry="26"/><circle cx="358" cy="226" r="9" class="f"/>
      <ellipse cx="445" cy="220" rx="20" ry="26"/><circle cx="442" cy="226" r="9" class="f"/>
      <path d="M388 262 H412 L400 278 Z"/>
      <path d="M400 278 Q388 302 368 292 M400 278 Q412 302 432 292"/>
      <path d="M335 270 L265 258 M335 282 L265 290 M465 270 L535 258 M465 282 L535 290"/>
      <ellipse cx="350" cy="552" rx="38" ry="22"/>
      <ellipse cx="450" cy="552" rx="38" ry="22"/>
      <ellipse cx="400" cy="450" rx="55" ry="65"/>
      ${star(110, 110, 50, 22)}
      ${star(700, 120, 40, 18)}
      ${heart(120, 450, 45)}`
  },
  {
    id: 'fish', name: 'דג',
    svg: `
      <ellipse cx="360" cy="300" rx="190" ry="120"/>
      <path d="M540 261 L690 170 L690 430 L540 339"/>
      <path d="M330 182 C350 110 420 100 450 194"/>
      <path d="M360 420 C380 470 430 470 450 406"/>
      <circle cx="250" cy="270" r="24"/><circle cx="246" cy="270" r="10" class="f"/>
      <path d="M180 325 Q195 338 212 326"/>
      <path d="M300 186 Q350 300 300 414"/>
      <path d="M400 183 Q445 300 400 417"/>
      <path d="M480 207 Q515 300 480 393"/>
      <circle cx="130" cy="160" r="16"/><circle cx="95" cy="95" r="24"/><circle cx="145" cy="40" r="13"/>
      <path d="M40 600 C10 520 80 480 50 400 C110 470 60 520 100 600 Z"/>
      <path d="M700 600 C670 530 740 490 720 420 C780 480 730 530 760 600 Z"/>
      <path d="M200 600 C210 560 260 560 280 600"/>
      ${star(620, 560, 34, 14)}`
  },
  { id: 'dog', name: 'כלב', svg: dogPage() },
  { id: 'elephant', name: 'פיל', svg: elephantPage() },
  { id: 'lion', name: 'אריה', svg: lionPage() },
  { id: 'rabbit', name: 'ארנב', svg: rabbitPage() },
  { id: 'turtle', name: 'צב', svg: turtlePage() },
  { id: 'giraffe', name: 'ג׳ירפה', svg: giraffePage() },
  { id: 'monkey', name: 'קוף', svg: monkeyPage() },
  { id: 'dino', name: 'דינוזאור', svg: dinoPage() },
  { id: 'flower', name: 'פרח', svg: flowerPage() },
  { id: 'bus', name: 'אוטובוס', svg: busPage() },
  { id: 'truck', name: 'משאית', svg: truckPage() },
  { id: 'train', name: 'רכבת', svg: trainPage() },
  { id: 'airplane', name: 'מטוס', svg: airplanePage() },
  { id: 'helicopter', name: 'מסוק', svg: helicopterPage() },
  { id: 'boat', name: 'ספינה', svg: boatPage() },
  {
    id: 'car', name: 'מכונית',
    svg: `
      <path d="M120 420 L120 340 Q120 320 140 318 L250 310 L310 230 Q320 220 340 220 L520 220 Q540 220 552 232 L620 310 L690 320 Q710 325 710 345 L710 420 L660 420 A60 60 0 0 0 540 420 L290 420 A60 60 0 0 0 170 420 Z"/>
      <path d="M270 310 L320 245 L410 245 L410 310 Z"/>
      <path d="M430 245 L520 245 Q530 245 538 255 L585 310 L430 310 Z"/>
      <path d="M420 220 V420"/>
      <path d="M440 345 H470 M370 345 H400"/>
      <ellipse cx="690" cy="355" rx="11" ry="16"/>
      <rect x="128" y="340" width="16" height="26"/>
      <circle cx="230" cy="420" r="50"/><circle cx="230" cy="420" r="18"/>
      <circle cx="600" cy="420" r="50"/><circle cx="600" cy="420" r="18"/>
      <path d="M0 470 H800"/>
      <path d="M60 530 H160 M260 530 H360 M460 530 H560 M660 530 H760"/>
      ${cloud(80, 120, 1)}
      ${cloud(520, 100, 0.9)}
      <circle cx="420" cy="80" r="38"/>`
  },
  {
    id: 'butterfly', name: 'פרפר',
    svg: `
      <ellipse cx="400" cy="300" rx="18" ry="120"/>
      <circle cx="400" cy="160" r="22"/>
      <path d="M392 140 Q370 90 340 70 M408 140 Q430 90 460 70"/>
      <circle cx="336" cy="66" r="10"/><circle cx="464" cy="66" r="10"/>
      <path d="M415 230 C480 100 680 80 650 220 C630 290 500 300 418 300"/>
      <path d="M418 305 C520 300 640 360 580 450 C530 520 440 450 415 370"/>
      <path d="M385 230 C320 100 120 80 150 220 C170 290 300 300 382 300"/>
      <path d="M382 305 C280 300 160 360 220 450 C270 520 360 450 385 370"/>
      <circle cx="555" cy="195" r="32"/><circle cx="245" cy="195" r="32"/>
      <circle cx="530" cy="400" r="24"/><circle cx="270" cy="400" r="24"/>
      <circle cx="610" cy="150" r="12"/><circle cx="190" cy="150" r="12"/>
      <path d="M0 560 H800"/>
      <path d="M80 560 C60 520 100 500 100 470 C120 500 140 520 120 560"/>
      <path d="M680 560 C660 520 700 500 700 470 C720 500 740 520 720 560"/>
      ${star(90, 60, 30, 12)}
      ${star(720, 60, 30, 12)}`
  },
  {
    id: 'rocket', name: 'טיל',
    svg: `
      <path d="M400 80 C470 140 480 250 470 430 L330 430 C320 250 330 140 400 80 Z"/>
      <circle cx="400" cy="230" r="42"/><circle cx="400" cy="230" r="26"/>
      <path d="M327 308 L250 420 L250 480 L330 430"/>
      <path d="M473 308 L550 420 L550 480 L470 430"/>
      <path d="M329 375 H471"/>
      <path d="M350 430 L340 470 L460 470 L450 430"/>
      <path d="M352 470 Q360 540 380 520 Q400 590 420 520 Q440 540 448 470"/>
      ${star(120, 110, 45, 20)}
      ${star(680, 420, 40, 17)}
      ${star(140, 470, 30, 13)}
      ${star(620, 70, 26, 11)}
      <circle cx="660" cy="220" r="60"/>
      <path d="M596 236 C540 270 600 280 724 204 C780 168 740 160 722 178"/>
      <path d="M596 236 C580 245 575 255 600 250"/>`
  },
  {
    id: 'icecream', name: 'גלידה',
    svg: `
      <defs><clipPath id="cone"><path d="M310 300 L400 560 L490 300 Z"/></clipPath></defs>
      <path d="M325 300 L310 300 L400 560 L490 300 L475 300"/>
      <g clip-path="url(#cone)" stroke-width="5">
        <path d="M250 330 L520 600 M250 400 L450 600 M300 300 L520 520 M370 300 L520 450 M440 300 L520 380"/>
        <path d="M550 330 L280 600 M550 400 L350 600 M500 300 L280 520 M430 300 L280 450 M360 300 L280 380"/>
      </g>
      <circle cx="400" cy="250" r="90"/>
      <circle cx="400" cy="140" r="22"/>
      <path d="M400 118 Q410 90 432 80"/>
      <path d="M350 215 l12 -8 M420 200 l14 6 M380 260 l-6 13 M440 255 l12 8 M345 280 l12 -4 M465 220 l4 -14"/>
      ${heart(130, 140, 55)}
      ${heart(670, 140, 55)}
      ${star(130, 440, 50, 22)}
      ${star(670, 440, 50, 22)}`
  },
];

// Categories for the coloring-page list. Every page id belongs to one category.
const CATEGORIES = [
  { id: 'hanukkah', name: 'חנוכה', icon: '🕎', pages: ['menorah', 'dreidel', 'sufganiya', 'oiljug', 'gelt'] },
  { id: 'princess', name: 'נסיכות', icon: '👑', pages: ['princess', 'castle', 'crown'] },
  { id: 'heroes', name: 'גיבורי על', icon: '🦸', pages: ['hero', 'heroine'] },
  { id: 'animals', name: 'חיות', icon: '🐶', pages: ['dog', 'cat', 'elephant', 'lion', 'giraffe', 'monkey', 'dino', 'rabbit', 'turtle', 'fish', 'butterfly'] },
  { id: 'vehicles', name: 'תחבורה', icon: '🚌', pages: ['bus', 'car', 'truck', 'train', 'airplane', 'helicopter', 'boat', 'rocket'] },
  { id: 'more', name: 'עוד', icon: '✨', pages: ['house', 'flower', 'icecream'] },
];

function pageSvg(page, w, h) {
  const size = w && h ? `width="${w}" height="${h}"` : '';
  return `<svg xmlns="http://www.w3.org/2000/svg" ${size} viewBox="-30 -30 860 660" preserveAspectRatio="xMidYMid meet">` +
    `<style>.f{fill:#111}</style>` +
    `<g fill="none" stroke="#111" stroke-width="7" stroke-linecap="round" stroke-linejoin="round">${page.svg}</g></svg>`;
}
