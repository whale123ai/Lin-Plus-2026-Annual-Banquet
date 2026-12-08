// ■■■■■V0.2 原創示意插畫：延用並改色■■■■■
const shape=[
 '<path fill="#f9f3e8" d="M21 71L44 34h36l22 37z"/><path d="M61 72v21m-18 0h36M15 41l-8-7m100 6l9-7M62 16V7"/>',
 '<path fill="#fff4e9" d="M28 40h69L84 98H41z"/><ellipse cx="62" cy="40" rx="35" ry="10" fill="#e0c9b7"/><path d="M41 30q10-32 33-22 14 6 17 22M48 64q15 10 28 0m-26 14q11 8 22 0"/>',
 '<rect x="15" y="27" width="94" height="63" rx="8" fill="#f9f3e8"/><path d="M26 38h68v39H26zM52 91l-7 9h30l-7-9"/><path d="M35 52l10 10m0-10L35 62m13 0h8m10-10l10 10m0-10L66 62"/>',
 '<path fill="#f9f3e8" d="M24 29l45-8 11 66-45 8z"/><path fill="#ffda28" d="M57 39l48 8-8 50-49-8z"/><path d="M65 58l23 4m-25 7l18 3m-20 8l23 4"/>'
];
const cover=`<svg viewBox="0 0 530 430" role="img" aria-label="插畫：被當成皇冠戴的舊燈罩、泡麵杯包與系統錯誤手冊" xmlns="http://www.w3.org/2000/svg">
<defs><pattern id="dots" width="12" height="12" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1.15" fill="#202020" opacity=".22"/></pattern><pattern id="haz" width="22" height="22" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="11" height="22" fill="#202020"/><rect x="11" width="11" height="22" fill="#ffda28"/></pattern></defs>
<path d="M0 0h530v430H0z" fill="#ffda28"/><path d="M20 20h490v390H20z" fill="url(#dots)" stroke="#202020"/><path d="M20 396h490v14H20z" fill="url(#haz)"/>
<g stroke="#202020" stroke-width="2.7" stroke-linejoin="round"><path d="M90 284L139 80l258 45-37 212z" fill="#202020"/><path d="M74 271l47-204 263 42-39 211z" fill="#fffcf4"/><path d="M83 230l268 43-8 46-270-47z" fill="#202020"/>
<path d="M156 193l30-86 106 16 28 103z" fill="#ffda28"/><path d="M156 193q67 38 164 33l-11 19q-90 9-154-31z" fill="#e6e1d5"/>
<path d="M188 114l-7 86m43-80l-3 96m40-89l12 96m14-95l19 99" fill="none"/><path d="M137 129l-18-15m17 42l-26-4m206-16l17-18m0 45l24-3m-109-55l5-18" fill="none"/>
<path d="M319 202l140 16-17 119-139-12z" fill="#202020"/><path d="M309 192l140 16-17 119-139-13z" fill="#a10218"/><path d="M341 237h72l-11 55h-50z" fill="#fffcf4"/><ellipse cx="377" cy="237" rx="36" ry="9" fill="#ffda28"/><path d="M358 229q13-39 38 0M362 259q16 12 30 0" fill="none"/>
<path d="M44 43l166-16 2 33L48 74z" fill="#ffda28"/><path d="M234 334l199 11-2 35-204-10z" fill="#fffcf4"/></g>
<g font-family="monospace" font-weight="bold" fill="#202020"><text x="58" y="61" font-size="16" transform="rotate(-5 58 61)">USE IT WRONG</text><text x="247" y="357" font-size="15" transform="rotate(3 247 357)">ERROR 404 / 正常用途</text><text x="253" y="374" font-size="10" transform="rotate(3 253 374)">A USER MANUAL FOR MISUSE</text></g>
<text x="106" y="260" fill="#fffaf4" font-size="13" font-weight="bold" font-family="monospace" transform="rotate(9 106 260)">PROP: LAMP / ROLE: CROWN</text></svg>`;
