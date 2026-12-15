"use strict";
// Original reference illustrations. These are not merchant photographs.
// The palettes describe the listing colours; panel placement is illustrative.
function shoeCatalogImage(model){
 const colors=model.colors.filter(c=>/^#[0-9a-f]{6}$/i.test(c));
 const body=colors[0]||'#eceae0';
 const accent=colors[1]||body;
 const dark=parseInt(body.slice(1,3),16)<106;
 const sole=colors.length===4?colors[3]:dark?body:'#e9e5d9';
 const shadow=dark?'#bbbec2':'#34383f';
 const gloss=dark?'#dfe0df':'#ffffff';
 const flower=/^IR8637-/.test(model.sku);
 const croco=model.sku==='IV6306-010';
 const art=`<svg xmlns="http://www.w3.org/2000/svg" width="600" height="340" viewBox="0 0 600 340">
 <defs>
 <linearGradient id="upper" x1="0" y1="0" x2="0" y2="1" gradientUnits="objectBoundingBox"><stop stop-color="${gloss}" stop-opacity=".24"/><stop offset=".54" stop-color="${body}" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".23"/></linearGradient>
 <linearGradient id="bg" x2="0" y2="1" gradientUnits="objectBoundingBox"><stop stop-color="#302f32"/><stop offset="1" stop-color="#161618"/></linearGradient>
 <linearGradient id="rubber" x2="0" y2="1" gradientUnits="objectBoundingBox"><stop stop-color="${gloss}" stop-opacity=".28"/><stop offset="1" stop-color="#000" stop-opacity=".20"/></linearGradient>
 <pattern id="croco" width="24" height="18" patternUnits="userSpaceOnUse"><path d="M1 1h21l-1 6-4 3H5L1 5zM0 12h10l4 4 9-5" fill="none" stroke="${gloss}" opacity=".21"/></pattern>
 </defs>
 <path fill="url(#bg)" d="M0 0h600v340H0z"/>
 <path d="M72 271h456m-426-109h398" stroke="#fff" opacity=".055"/>
 <ellipse cx="296" cy="275" rx="211" ry="12" fill="#030305" opacity=".57"/>
 <g stroke-linecap="round" stroke-linejoin="round">
 <path d="M78 233Q75 216 85 204Q110 188 164 181L211 164Q269 134 326 130Q345 128 375 133Q407 139 441 113Q465 99 489 113Q516 141 526 213L526 235Q493 252 309 251H130Q89 250 78 233Z" fill="${body}" stroke="${shadow}" stroke-opacity=".44" stroke-width="2.4"/>
 <path d="M78 233Q75 216 85 204Q110 188 164 181L211 164Q269 134 326 130Q345 128 375 133Q407 139 441 113Q465 99 489 113Q516 141 526 213L526 235Q493 252 309 251H130Q89 250 78 233Z" fill="url(#upper)"/>
 <path d="M325 130Q349 126 375 132Q406 140 442 114Q462 103 477 106Q466 131 447 142Q418 157 374 148Z" fill="#111115" opacity=".89"/>
 <path d="M447 115Q467 96 489 112L505 138L480 150Z" fill="${body}" stroke="${shadow}" stroke-opacity=".35" stroke-width="1.5"/>
 <path d="M442 141Q468 134 483 118Q508 151 521 212L483 234L435 230Q453 207 452 182Z" fill="${body}" stroke="${shadow}" stroke-opacity=".40" stroke-width="1.5"/>
 ${croco?'<path d="M442 141Q468 134 483 118Q508 151 521 212L483 234L435 230Q453 207 452 182Z" fill="url(#croco)"/>':''}
 <path d="M168 180Q207 168 252 144L317 131Q348 129 360 134L354 145Q316 145 277 162L205 202Z" fill="${body}" stroke="${shadow}" stroke-opacity=".45" stroke-width="2"/>
 <path d="M167 182Q183 197 196 218L198 238M172 181Q188 195 203 216L205 237M449 147Q465 175 458 205L449 229M455 146Q470 172 465 203L457 226" fill="none" stroke="${shadow}" stroke-opacity=".40" stroke-width="1.3" stroke-dasharray="2.3 2.8"/>
 <path d="M251 179Q268 212 305 198L446 157Q396 184 327 216Q261 247 249 218Q242 203 251 179Z" fill="${accent}" stroke="${shadow}" stroke-opacity=".53" stroke-width="1.3"/>
 <path d="M256 193Q273 214 304 203L418 169Q362 194 320 214Q270 237 255 219" fill="none" stroke="${shadow}" stroke-opacity=".36" stroke-dasharray="1.8 2.3"/>
 <g fill="${shadow}" opacity=".42">${[[117,205],[130,201],[144,198],[123,213],[137,209],[150,206],[153,214],[110,217],[166,210],[212,212],[221,217],[229,212]].map(([x,y])=>'<circle cx="'+x+'" cy="'+y+'" r="1.5"/>').join('')}</g>
 <path d="M199 188l19 11m-5-21l22 10m-3-19l22 11m-2-20l24 10m-3-17l24 10m-4-17l25 9m-6-15l23 6" fill="none" stroke="${shadow}" stroke-opacity=".4" stroke-width="7"/>
 <path d="M199 187l19 11m-5-21l22 10m-3-19l22 11m-2-20l24 10m-3-17l24 10m-4-17l25 9m-6-15l23 6" fill="none" stroke="${body}" stroke-width="5"/>
 <path d="M202 193l19-9 5 5-18 10z" fill="#aeb0b1" stroke="#191a1c" stroke-opacity=".5" stroke-width=".8"/>
 ${flower?'<g transform="translate(337 185)" fill="'+accent+'" stroke="'+shadow+'" stroke-width=".9"><path d="M0 0Q-11-3-9-9Q-4-15 0-5Q3-16 9-10Q15-4 5-1Q15 4 8 9Q2 12 1 4Q-4 13-9 7Q-12 2 0 0Z"/><circle r="1.8" fill="#ddd"/></g>':''}
 <path d="M81 226Q107 241 172 241H371Q447 236 526 222L527 244Q522 257 499 262Q372 276 135 267Q91 265 79 247Z" fill="${sole}" stroke="${shadow}" stroke-opacity=".47" stroke-width="2"/>
 <path d="M81 226Q107 241 172 241H371Q447 236 526 222L527 244Q522 257 499 262Q372 276 135 267Q91 265 79 247Z" fill="url(#rubber)"/>
 <path d="M85 236q30 16 87 16h194q75-3 155-22m-426 25q22 9 99 10h165q83-1 151-11" fill="none" stroke="${shadow}" stroke-opacity=".58" stroke-width="1.2"/>
 <path d="M471 245l4-8 4 7m-6-2l5-1m6-5v7m5-7v6m0-4l4-1-1-3-3 1m1 4l4 2" fill="none" stroke="${shadow}" stroke-opacity=".75" stroke-width="1.4"/>
 </g></svg>`;
 return 'data:image/svg+xml;charset=utf-8,'+encodeURIComponent(art);
}
