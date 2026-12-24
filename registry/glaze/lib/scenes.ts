/**
 * Placeholder pictures, drawn as SVG data URIs so a copied file shows something without any image to download.
 * Use one wherever an image URL goes (`<img src={SCENES.lake} alt="…" />`) and swap in your own photo later.
 * Pictures look the same in light and dark mode, so their colors are literal values rather than tokens.
 */

const WIDTH = 900
const HEIGHT = 600

function picture(background: string, body: string): string {
  const svg =
    `<svg xmlns="http://www.w3.org/2000/svg" width="${WIDTH}" height="${HEIGHT}" viewBox="0 0 ${WIDTH} ${HEIGHT}" preserveAspectRatio="xMidYMid slice">` +
    `<rect width="${WIDTH}" height="${HEIGHT}" fill="${background}"/>${body}</svg>`
  return `data:image/svg+xml,${encodeURIComponent(svg)}`
}

const shape = (d: string, fill: string, extra = '') => `<path d="${d}" fill="${fill}" ${extra}/>`
const circle = (x: number, y: number, r: number, fill: string, extra = '') =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" ${extra}/>`
const rect = (x: number, y: number, w: number, h: number, fill: string, rx = 0) =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${fill}"/>`
const line = (d: string, stroke: string, width: number, extra = '') =>
  `<path d="${d}" fill="none" stroke="${stroke}" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round" ${extra}/>`

const repeat = (count: number, draw: (index: number) => string) =>
  Array.from({ length: count }, (_, index) => draw(index)).join('')

/** Repeatable pseudo-random number between 0 and 1, so server and client draw the same picture */
const noise = (seed: number) => {
  const value = Math.sin(seed * 127.1 + 11.7) * 43758.5453
  return Math.round((value - Math.floor(value)) * 1000) / 1000
}

const pine = (x: number, y: number, size: number, fill: string) =>
  shape(
    `M${x} ${y - size}L${x + size * 0.24} ${y - size * 0.55}H${x + size * 0.12}L${x + size * 0.34} ${y - size * 0.2}H${x + size * 0.05}V${y}H${x - size * 0.05}V${y - size * 0.2}H${x - size * 0.34}L${x - size * 0.12} ${y - size * 0.55}H${x - size * 0.24}Z`,
    fill,
  )

export type SceneId =
  | 'dawn'
  | 'lake'
  | 'forest'
  | 'night'
  | 'dunes'
  | 'snow'
  | 'city'
  | 'field'
  | 'room'
  | 'cabin'
  | 'dish'
  | 'noodles'
  | 'coffee'
  | 'cake'
  | 'flowers'
  | 'rings'
  | 'arcs'
  | 'blocks'
  | 'waves'

export const SCENES: Record<SceneId, string> = {
  /** Layered mountains at sunrise */
  dawn: picture(
    '#FBD9B8',
    rect(0, 0, WIDTH, 170, '#F7C6A6') +
      circle(610, 235, 78, '#FFF3DC') +
      shape('M0 330L150 220L270 300L420 170L560 290L700 215L900 320V600H0Z', '#E3A08D') +
      shape('M0 400L120 330L260 390L400 290L540 400L690 320L900 410V600H0Z', '#B4707A') +
      shape('M0 480L180 400L330 470L480 390L640 480L780 420L900 470V600H0Z', '#7A4A66') +
      shape('M0 540Q220 480 450 535T900 520V600H0Z', '#452C4D'),
  ),
  /** Sailboat on calm water */
  lake: picture(
    '#BFE0EC',
    circle(230, 150, 54, '#FFF6DD') +
      shape('M0 300L160 215L300 285L470 190L640 290L780 230L900 290V330H0Z', '#7FAFC4') +
      rect(0, 325, WIDTH, 275, '#4C8FAE') +
      repeat(9, (i) => rect(noise(i) * 760, 350 + i * 27, 70 + noise(i + 20) * 130, 5, '#7DB4CB', 3)) +
      shape('M560 210V420H440Q540 340 560 210Z', '#FFFFFF') +
      shape('M572 180V420H690Q600 320 572 180Z', '#F4EBDD') +
      shape('M420 432H710L672 482H462Z', '#C25B45') +
      rect(562, 172, 7, 262, '#5A4436'),
  ),
  /** Pine forest in mist */
  forest: picture(
    '#DDE9DC',
    circle(690, 140, 62, '#F7F5E3') +
      repeat(12, (i) => pine(i * 84 + 10, 400, 170 + noise(i) * 70, '#A9C7B0')) +
      repeat(10, (i) => pine(i * 102 + 34, 500, 230 + noise(i + 7) * 80, '#5F9478')) +
      rect(0, 480, WIDTH, 120, '#27553F') +
      repeat(8, (i) => pine(i * 130 + 6, 610, 300 + noise(i + 15) * 90, '#27553F')),
  ),
  /** Lit tent under the stars */
  night: picture(
    '#1B2450',
    rect(0, 0, WIDTH, 200, '#141B40') +
      repeat(60, (i) => circle(noise(i) * WIDTH, noise(i + 100) * 360, 1 + noise(i + 200) * 2.4, '#FFFFFF', `opacity="${0.4 + noise(i + 300) * 0.6}"`)) +
      circle(720, 120, 44, '#FCEFC7') +
      circle(702, 108, 40, '#141B40') +
      shape('M0 400L190 270L340 380L520 250L700 390L900 300V600H0Z', '#2B3A70') +
      shape('M0 480Q250 430 500 470T900 450V600H0Z', '#111733') +
      shape('M310 520L440 350L570 520Z', '#F2A65A') +
      shape('M440 350L480 520H400Z', '#FFE2A8') +
      pine(130, 520, 200, '#0B1027') +
      pine(210, 530, 150, '#0B1027') +
      pine(760, 520, 230, '#0B1027'),
  ),
  /** Desert dunes */
  dunes: picture(
    '#F6DDBB',
    circle(260, 170, 60, '#FFF7E6') +
      shape('M0 340Q200 250 420 330T900 280V600H0Z', '#EDBE8A') +
      shape('M0 430Q300 300 560 420T900 390V600H0Z', '#DB9760') +
      shape('M560 420Q720 470 900 390V600H380Q520 520 560 420Z', '#B96F45') +
      shape('M0 520Q240 430 520 530T900 540V600H0Z', '#8F4D35'),
  ),
  /** Snowy peaks and a cable car */
  snow: picture(
    '#A9CBE8',
    shape('M-40 470L230 130L420 370L590 90L940 480V600H-40Z', '#5F86B0') +
      shape('M230 130L330 256L280 300L235 262L190 318L140 243Z', '#FFFFFF') +
      shape('M590 90L735 252L660 312L600 246L545 310L478 256Z', '#FFFFFF') +
      shape('M0 470Q240 390 480 460T900 440V600H0Z', '#EAF3FB') +
      shape('M0 540Q300 480 560 540T900 520V600H0Z', '#FFFFFF') +
      line('M0 190L900 60', '#3B536F', 4) +
      line('M330 143V185', '#3B536F', 5) +
      rect(286, 183, 92, 62, '#D2503F', 14) +
      rect(298, 195, 68, 24, '#FCEBDD', 5),
  ),
  /** City skyline at dusk */
  city: picture(
    '#F3B9A5',
    rect(0, 0, WIDTH, 220, '#E79FA6') +
      circle(450, 330, 110, '#FDE3BC') +
      repeat(11, (i) => rect(i * 86 - 10, 290 - noise(i) * 120, 74, 400, '#B4728F')) +
      repeat(9, (i) => {
        const x = i * 106 - 24
        const top = 330 - noise(i + 40) * 170
        return (
          rect(x, top, 92, 400, '#4A3560') +
          repeat(18, (j) =>
            noise(i * 20 + j) > 0.45
              ? rect(x + 14 + (j % 3) * 24, top + 22 + Math.floor(j / 3) * 34, 14, 18, '#FFD489', 2)
              : '',
          )
        )
      }) +
      rect(0, 540, WIDTH, 60, '#2B2040'),
  ),
  /** Rows of flowers */
  field: picture(
    '#CBE6F2',
    circle(720, 110, 50, '#FFF8DF') +
      shape('M0 270Q220 200 460 255T900 235V320H0Z', '#8DB994') +
      rect(0, 290, WIDTH, 310, '#6A9C62') +
      ['#E4574F', '#F6B63C', '#EF86A8', '#FFF1D6', '#EF86A8', '#F6B63C', '#E4574F']
        .map((fill, i) => shape(`M${432 + i * 6} 290H${438 + i * 6}L${(i + 1) * 190 - 235} 600H${i * 190 - 235}Z`, fill))
        .join('') +
      rect(640, 170, 34, 125, '#F2E8D8') +
      line('M657 180L600 128M657 180L714 128M657 180L604 236M657 180L710 236', '#7B5A45', 8),
  ),
  /** Living room with an armchair */
  room: picture(
    '#EFE3D3',
    rect(0, 450, WIDTH, 150, '#C69B73') +
      rect(90, 90, 230, 260, '#FFFFFF', 6) +
      rect(104, 104, 96, 232, '#BEDDE9') +
      rect(210, 104, 96, 232, '#BEDDE9') +
      shape('M104 300L170 250L200 280V336H104Z', '#8DB994') +
      shape('M210 290L260 240L306 285V336H210Z', '#6F9F7B') +
      rect(410, 270, 270, 190, '#2F6B62', 40) +
      rect(380, 350, 70, 130, '#27594F', 30) +
      rect(640, 350, 70, 130, '#27594F', 30) +
      rect(440, 380, 210, 80, '#3E8074', 24) +
      rect(490, 320, 90, 80, '#EDB458', 16) +
      line('M790 480V220', '#5A4436', 8) +
      shape('M740 230L765 140H815L840 230Z', '#F5C879') +
      rect(752, 476, 76, 10, '#5A4436', 5) +
      `<ellipse cx="530" cy="535" rx="290" ry="34" fill="#E9D3B8"/>`,
  ),
  /** Wooden cabin by the trees */
  cabin: picture(
    '#D5E8E4',
    shape('M0 330L200 190L380 320L600 170L900 330V600H0Z', '#A5C6BF') +
      repeat(5, (i) => pine(i * 62 + 20, 470, 230 + noise(i + 3) * 70, '#3F7560')) +
      repeat(4, (i) => pine(i * 72 + 690, 470, 240 + noise(i + 9) * 80, '#3F7560')) +
      rect(0, 400, WIDTH, 60, '#3F7560') +
      rect(0, 455, WIDTH, 145, '#8FB573') +
      rect(320, 290, 320, 190, '#B0713F') +
      repeat(5, (i) => rect(320, 322 + i * 34, 320, 4, '#8E5730')) +
      shape('M280 300L480 150L680 300Z', '#4B3A36') +
      rect(440, 370, 80, 110, '#5E3A22', 4) +
      rect(350, 340, 62, 58, '#FFDC93', 4) +
      rect(548, 340, 62, 58, '#FFDC93', 4) +
      shape('M440 480H520L600 600H360Z', '#DCC7A0'),
  ),
  /** Salad bowl from above */
  dish: picture(
    '#E9EFE2',
    circle(450, 300, 252, '#D3DCC8') +
      circle(450, 292, 250, '#FFFFFF') +
      circle(450, 292, 206, '#F1EFE6') +
      repeat(16, (i) => {
        const angle = (i / 16) * Math.PI * 2
        const x = Math.round(450 + Math.cos(angle) * 128)
        const y = Math.round(292 + Math.sin(angle) * 128)
        return `<ellipse cx="${x}" cy="${y}" rx="62" ry="34" fill="${i % 2 ? '#7DB062' : '#558B45'}" transform="rotate(${i * 22.5 + 40} ${x} ${y})"/>`
      }) +
      circle(450, 292, 84, '#A5CB7A') +
      circle(410, 250, 40, '#FFFFFF') +
      circle(410, 250, 21, '#F7B731') +
      circle(505, 262, 32, '#E4574F') +
      circle(478, 344, 34, '#E4574F') +
      circle(545, 330, 24, '#EE7A6A') +
      circle(396, 336, 26, '#EE7A6A') +
      circle(560, 210, 20, '#F7B731') +
      circle(340, 300, 20, '#F7B731'),
  ),
  /** Noodle soup from above */
  noodles: picture(
    '#D9583F',
    circle(450, 306, 246, '#B7432E') +
      circle(450, 296, 244, '#27324A') +
      circle(450, 296, 212, '#F0C48A') +
      circle(450, 296, 196, '#DFA25B') +
      repeat(9, (i) => line(`M${300 + i * 8} ${230 + i * 20}Q${400 + i * 6} ${190 + i * 22} ${470 + i * 4} ${240 + i * 20}T${596 - i * 6} ${226 + i * 20}`, '#FBE7BC', 10)) +
      circle(380, 236, 52, '#FFFFFF') +
      circle(380, 236, 28, '#F59E2C') +
      `<ellipse cx="530" cy="224" rx="78" ry="44" fill="#A65B3F" transform="rotate(24 530 224)"/>` +
      `<ellipse cx="560" cy="286" rx="78" ry="42" fill="#BD6E4E" transform="rotate(30 560 286)"/>` +
      repeat(14, (i) => circle(360 + noise(i + 60) * 180, 330 + noise(i + 80) * 110, 9, i % 2 ? '#5F9B4C' : '#83BB62')) +
      line('M690 60L820 520', '#F4D6A8', 14) +
      line('M730 50L870 505', '#F4D6A8', 14),
  ),
  /** Latte from above */
  coffee: picture(
    '#D8B48F',
    circle(450, 312, 236, '#C19A73') +
      circle(450, 300, 234, '#F7F0E7') +
      circle(450, 300, 160, '#E9DDCD') +
      rect(596, 270, 120, 60, '#F7F0E7', 30) +
      circle(450, 300, 144, '#FFFFFF') +
      circle(450, 300, 126, '#8A5432') +
      shape('M450 402Q346 322 368 254Q394 204 450 256Q506 204 532 254Q554 322 450 402Z', '#F6E3C8') +
      shape('M450 362Q388 312 402 272Q420 246 450 286Q480 246 498 272Q512 312 450 362Z', '#B47B4F') +
      shape('M450 336Q422 310 430 292Q440 282 450 300Q460 282 470 292Q478 310 450 336Z', '#F6E3C8') +
      `<ellipse cx="170" cy="150" rx="26" ry="38" fill="#5B3520" transform="rotate(30 170 150)"/>` +
      `<ellipse cx="236" cy="104" rx="24" ry="36" fill="#6E4329" transform="rotate(-24 236 104)"/>` +
      `<ellipse cx="146" cy="232" rx="22" ry="34" fill="#6E4329" transform="rotate(70 146 232)"/>`,
  ),
  /** Slice of layer cake */
  cake: picture(
    '#F8D3DA',
    `<ellipse cx="450" cy="486" rx="290" ry="46" fill="#EDB6C2"/>` +
      `<ellipse cx="450" cy="472" rx="280" ry="42" fill="#FFFFFF"/>` +
      shape('M270 250L650 210V460L270 474Z', '#F6D79C') +
      shape('M270 318L650 282V312L270 350Z', '#FFFFFF') +
      shape('M270 398L650 368V396L270 428Z', '#D8495C') +
      shape('M250 246Q260 196 330 192L620 168Q676 168 668 214Q664 240 640 232Q622 226 612 250Q600 276 574 262Q552 250 536 264Q518 286 492 270Q470 256 452 272Q432 294 404 278Q382 264 362 280Q336 298 312 280Q296 268 280 278Q248 284 250 246Z', '#FFF6F0') +
      shape('M420 178Q400 110 462 96Q528 104 508 172Q490 196 464 198Q436 198 420 178Z', '#D8303F') +
      shape('M462 98Q430 88 424 68Q452 66 464 86Q474 62 502 66Q494 90 462 98Z', '#4F8F48') +
      repeat(8, (i) => circle(436 + (i % 4) * 18, 126 + Math.floor(i / 4) * 28, 3, '#FBD5A0')),
  ),
  /** Flowers in a vase */
  flowers: picture(
    '#E4DDF3',
    rect(0, 460, WIDTH, 140, '#C9BCE4') +
      line('M450 420Q440 300 360 220M450 420Q452 280 460 170M450 420Q466 310 560 230M450 420Q430 340 300 310M450 420Q480 350 610 330', '#4F7F58', 9) +
      [[360, 210, '#EE6F57'], [462, 156, '#F7B731'], [566, 222, '#E47FA6'], [296, 306, '#F7B731'], [616, 326, '#EE6F57']]
        .map(([x, y, fill]) =>
          repeat(7, (i) => {
            const angle = (i / 7) * Math.PI * 2
            return circle(Math.round(Number(x) + Math.cos(angle) * 34), Math.round(Number(y) + Math.sin(angle) * 34), 25, String(fill))
          }) + circle(Number(x), Number(y), 20, '#5B3A56'),
        )
        .join('') +
      `<ellipse cx="400" cy="330" rx="50" ry="20" fill="#6BA074" transform="rotate(40 400 330)"/>` +
      `<ellipse cx="520" cy="310" rx="50" ry="20" fill="#6BA074" transform="rotate(-40 520 310)"/>` +
      shape('M392 380H508Q500 410 530 450Q556 520 500 540H400Q344 520 370 450Q400 410 392 380Z', '#3F6CB4') +
      shape('M372 450Q450 480 528 450L536 474Q450 504 364 474Z', '#FFFFFF'),
  ),
  /** Abstract cover: concentric circles */
  rings: picture(
    '#F26B4E',
    ['#F9A03F', '#F7D06B', '#FCEFD0', '#3C2A4D', '#F26B4E']
      .map((fill, i) => circle(450, 300, 270 - i * 54, fill))
      .join(''),
  ),
  /** Abstract cover: quarter circles */
  arcs: picture(
    '#F5EBDD',
    repeat(24, (i) => {
      const x = (i % 6) * 150
      const y = Math.floor(i / 6) * 150
      const fill = ['#2F5D8C', '#E4574F', '#F6B63C', '#7FB39A'][Math.floor(noise(i + 5) * 4)] ?? '#2F5D8C'
      return [
        shape(`M${x} ${y}H${x + 150}A150 150 0 0 1 ${x} ${y + 150}Z`, fill),
        shape(`M${x + 150} ${y + 150}H${x}A150 150 0 0 1 ${x + 150} ${y}Z`, fill),
        circle(x + 75, y + 75, 58, fill),
      ][Math.floor(noise(i + 31) * 3)]!
    }),
  ),
  /** Abstract cover: overlapping color blocks */
  blocks: picture(
    '#173B45',
    rect(150, 70, 320, 320, '#F2C14E') +
      circle(560, 340, 180, '#E86A58') +
      shape('M380 390H470V260A180 180 0 0 0 380 340Z', '#FCE8C8') +
      rect(200, 430, 180, 90, '#8CC7B5') +
      repeat(5, (i) => rect(620 + i * 34, 80, 14, 130, '#FCE8C8')),
  ),
  /** Abstract cover: stacked waves */
  waves: picture(
    '#F9DDE6',
    ['#F3A9C4', '#C97BB6', '#8557A8', '#4B3A8C', '#262257']
      .map((fill, i) => {
        const y = 130 + i * 92
        return shape(`M0 ${y}Q112 ${y - 80} 225 ${y}T450 ${y}T675 ${y}T900 ${y}V600H0Z`, fill)
      })
      .join('') + circle(690, 86, 46, '#FFF3E0'),
  ),
}
