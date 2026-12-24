# Glaze Icons

Pick by the role the icon plays:

| Role | Where | Size | Library | Wrapper |
| --- | --- | --- | --- | --- |
| UI icon | Buttons, inputs, menus, table actions, list rows, inline status | 14–20px | `@phosphor-icons/react` (Glaze source uses it); `lucide-react` or `@remixicon/react` when the project already does | none, or `<ItemIcon>` for a tinted box |
| Feature icon | Card hero, app entry, empty and result states | 24px+ | `kubai-icons-react` | `<FeatureIcon>` |

UI icons are single color and follow the text color; use one UI library per app. Kubai icons take one seed color and play a motion on hover; keep them out of controls and rows.

## Kubai styles

The import path picks the style. Use one style per page.

| Style | Import path | Pick it for | `variant` |
| --- | --- | --- | --- |
| Layered (default) | `kubai-icons-react/icons/<name>` | Card heroes, empty and result states | `color` (default), `soft` |
| Duotone | `kubai-icons-react/duotone/icons/<name>` | Many icons on one screen: feature lists, settings groups | none |
| Line | `kubai-icons-react/line/icons/<name>` | Dense pages that need a lighter icon | `outline` (default), `line-duo`, `fill`, `solid-tint`; also `strokeWidth` (default 2) |

```tsx
import WalletIcon from 'kubai-icons-react/icons/wallet'
import WalletLine from 'kubai-icons-react/line/icons/wallet'
import { FeatureIcon } from '@/components/ui/feature-icon'

<FeatureIcon hue="mint"><WalletIcon /></FeatureIcon>
<FeatureIcon hue="mint"><WalletLine variant="line-duo" strokeWidth={1.5} /></FeatureIcon>
```

## Kubai icon names (1558)

Names are grouped by the styles they come in; importing a name in another style fails.

Many names also exist with a badge as `<name>-<badge>`:

- layered: `alert`, `backup`, `bolt`, `check`, `clock`, `cog`, `down`, `heart`, `info`, `lock`, `minus`, `off`, `plus`, `right`, `search`, `sparkle`, `star`, `sync`, `up`, `x`
- duotone: `alert`, `backup`, `check`, `clock`, `cog`, `down`, `heart`, `lock`, `minus`, `off`, `plus`, `search`, `sparkle`, `sync`, `up`, `x`
- line: `alert`, `backup`, `check`, `circle`, `code`, `cog`, `crash`, `dot`, `down`, `fire`, `input`, `lock`, `minus`, `off`, `output`, `pen`, `play`, `plus`, `search`, `share`, `shield`, `sparkles`, `square`, `star`, `symlink`, `up`, `x`, `zap`

### Files & Documents

- All styles: `archive` · `certificate` · `clipboard` · `cloud-upload` · `contract` · `file-archive` · `file-audio` · `file-chart` · `file-code` · `file-diff` · `file-image` · `file-spreadsheet` · `file-text` · `file-video` · `file` · `files` · `filing-cabinet` · `folder-open` · `folder` · `folders` · `inbox` · `library` · `newspaper` · `notebook-pen` · `notebook` · `notepad` · `scroll` · `sticky-note` · `sticky-notes`
- Only layered and line: `clipboard-check` · `stamp`
- Only duotone and line: `cloud-download` · `file-warning`
- Only layered: `binder` · `file-pdf` · `stapler`
- Only line: `calendar-fold` · `clipboard-copy` · `clipboard-list` · `clipboard-minus` · `clipboard-plus` · `clipboard-type` · `clipboard-x` · `cloud-alert` · `cloud-backup` · `cloud-check` · `cloud-cog` · `cloud-lock` · `cloud-sync` · `cloud-x` · `file-box` · `file-database` · `file-down` · `file-heart` · `file-input` · `file-lock` · `file-music` · `file-output` · `file-pie-chart` · `file-scan` · `file-search` · `file-sliders` · `file-stack` · `file-symlink` · `file-terminal` · `file-type` · `file-up` · `file-user` · `folder-archive` · `folder-bookmark` · `folder-code` · `folder-git` · `folder-kanban` · `folder-network` · `folder-user` · `notebook-tabs` · `notebook-text` · `save-all`

### Text & Editing

- All styles: `align-center` · `align-justify` · `align-left` · `align-right` · `bold` · `clipboard-paste` · `copy` · `eraser` · `heading` · `highlighter` · `indent` · `italic` · `list-checks` · `list-ordered` · `list` · `outdent` · `pen` · `pencil` · `pilcrow` · `quote` · `signature` · `spell-check` · `strikethrough` · `superscript` · `table` · `text-cursor` · `text-size` · `type` · `underline` · `wrap-text`
- Only layered and line: `languages` · `subscript` · `text-select`
- Only duotone and line: `heading-1` · `list-todo` · `remove-formatting` · `square-pen` · `table-of-contents` · `text-quote`
- Only layered: `ruby-text` · `text-split`
- Only line: `a-arrow-down` · `a-arrow-up` · `arrow-down-a-z` · `arrow-down-z-a` · `baseline` · `case-lower` · `case-sensitive` · `case-upper` · `heading-2` · `heading-3` · `heading-4` · `heading-5` · `heading-6` · `letter-spacing` · `letters` · `ligature` · `line-height` · `line-squiggle` · `line-style` · `list-check` · `list-minus` · `list-plus` · `list-tree` · `list-x` · `message-square-quote` · `overline` · `pencil-line` · `pilcrow-left` · `pilcrow-right` · `section` · `space` · `stroke-width` · `text-cursor-input` · `text-initial` · `text-search` · `type-outline` · `type-square` · `whole-word`

### Interface

- All styles: `adult-content` · `appearance` · `badge` · `ban` · `bookmark` · `checkbox` · `circle-alert` · `circle-check` · `circle-dot` · `circle-help` · `circle-minus` · `circle-plus` · `circle-x` · `command` · `cursor` · `eye` · `filter` · `flag-triangle` · `flag` · `info` · `link` · `loader` · `maximize` · `menu` · `minimize` · `more-horizontal` · `mouse-pointer-click` · `pin` · `plus-square` · `search` · `settings` · `shortcut` · `sliders` · `sort` · `sparkles` · `split-view` · `star-half` · `star` · `toggle` · `trash` · `triangle-alert` · `unlink` · `zoom-in` · `zoom-out`
- Only layered and duotone: `bomb`
- Only layered and line: `hand-grab` · `link-2` · `more-vertical` · `option` · `paperclip` · `pointer` · `tab-group`
- Only duotone and line: `circle-ellipsis` · `crosshair` · `delete` · `octagon-alert` · `octagon-x` · `sliders-vertical` · `sparkle` · `square-dot` · `square-minus` · `square-x`
- Only duotone: `heart-circle` · `star-circle`
- Only line: `ampersand` · `asterisk` · `badge-info` · `badge-minus` · `badge-plus` · `blend` · `bookmark-check` · `bookmark-minus` · `bookmark-plus` · `bookmark-x` · `check-check` · `check` · `circle-dot-dashed` · `circle-slash` · `contrast` · `diamond-alert` · `diamond-minus` · `diamond-plus` · `divide` · `equal-not` · `equal` · `exclamation-mark` · `eye-closed` · `funnel` · `hand-tap` · `lasso-select` · `loader-circle` · `loader-pinwheel` · `minus` · `mouse-pointer-ban` · `octagon-minus` · `octagon-pause` · `pencil-sparkles` · `pin-off` · `plus-small` · `plus` · `question-mark` · `replace-all` · `replace` · `scaling` · `search-ai` · `search-check` · `search-slash` · `search-x` · `settings-hexagon` · `square-slash` · `toggle-left` · `x-small` · `x`

### Layout

- All styles: `app-window` · `columns` · `dock` · `gallery-view` · `grid` · `kanban` · `layout-dashboard` · `panel-bottom` · `rows` · `sidebar`
- Only layered and line: `grip` · `list-view`
- Only duotone and line: `app-windows` · `bring-to-front` · `fullscreen` · `grid-3x3` · `layout-grid` · `layout-list` · `layout-template` · `panel-left-close` · `panel-right`
- Only line: `align-center-horizontal` · `align-center-vertical` · `align-end-horizontal` · `align-end-vertical` · `align-horizontal-distribute-center` · `align-horizontal-justify-center` · `align-horizontal-space-between` · `align-start-horizontal` · `align-start-vertical` · `align-vertical-distribute-center` · `align-vertical-justify-center` · `align-vertical-space-between` · `app-window-mac` · `columns-2` · `form` · `frame` · `gallery-horizontal-end` · `gallery-horizontal` · `gallery-thumbnails` · `gallery-vertical-end` · `gallery-vertical` · `gap-horizontal` · `gap-vertical` · `grip-horizontal` · `grip-vertical` · `group` · `layout-panel-left` · `layout-panel-top` · `margin` · `panel-bottom-close` · `panel-bottom-open` · `panel-left-open` · `panel-right-close` · `panel-right-open` · `panel-top-close` · `panel-top-open` · `panels-left-bottom` · `panels-right-bottom` · `panels-top-left` · `ratio` · `rectangle-ellipsis` · `send-to-back` · `separator-horizontal` · `separator-vertical` · `sheet` · `square-split-horizontal` · `square-split-vertical` · `squares-exclude` · `squares-intersect` · `squares-subtract` · `squares-unite` · `stretch-horizontal` · `stretch-vertical` · `ungroup`

### Arrows

- All styles: `arrow-left-right` · `arrow-up-down` · `corner-down-right` · `corner-up-left` · `download` · `expand` · `external-link` · `log-in` · `log-out` · `move` · `redo` · `rotate-ccw` · `rotate-cw` · `sync` · `undo`
- Only layered and line: `arrow-down-left` · `arrow-down-right` · `arrow-down` · `arrow-left` · `arrow-right` · `arrow-up-left` · `arrow-up-right` · `arrow-up` · `chevron-down` · `chevron-left` · `chevron-right` · `chevron-up` · `chevrons-down` · `chevrons-left` · `chevrons-right` · `chevrons-up` · `export` · `import` · `merge` · `shrink` · `split`
- Only layered and duotone: `square-arrow-down` · `square-arrow-left` · `square-arrow-right` · `square-arrow-up`
- Only duotone and line: `upload`
- Only duotone: `circle-arrow-down` · `circle-arrow-left` · `circle-arrow-right` · `circle-arrow-up` · `circle-chevron-down` · `circle-chevron-right` · `square-arrow-up-right`
- Only line: `arrow-big-down-dash` · `arrow-big-down` · `arrow-big-left` · `arrow-big-right` · `arrow-big-up-dash` · `arrow-big-up` · `arrow-down-from-line` · `arrow-down-to-dot` · `arrow-down-to-line` · `arrow-left-from-line` · `arrow-left-to-line` · `arrow-right-from-line` · `arrow-right-to-line` · `arrow-up-from-dot` · `arrow-up-from-line` · `arrow-up-to-line` · `arrows-from-axis-horizontal` · `arrows-to-axis-horizontal` · `arrows-up-from-line` · `chevron-first` · `chevron-last` · `chevrons-down-up` · `chevrons-left-right` · `chevrons-right-left` · `chevrons-up-down` · `corner-down-left` · `corner-left-down` · `corner-left-up` · `corner-right-down` · `corner-right-up` · `corner-up-right` · `fold-horizontal` · `fold-vertical` · `iteration-ccw` · `iteration-cw` · `move-diagonal-2` · `move-diagonal` · `move-horizontal` · `move-vertical` · `redo-2` · `rotate-3d` · `undo-2` · `unfold-horizontal` · `unfold-vertical`

### Communication

- All styles: `at-sign` · `bell-ring` · `bell` · `contact-book` · `dial-pad` · `hash` · `headset` · `mail` · `mailbox` · `mails` · `megaphone` · `message-circle` · `message-square` · `messages-square` · `phone-call` · `phone` · `podcast` · `radio-tower` · `reply` · `rss` · `send` · `share` · `sticker` · `video-call` · `vote`
- Only layered and line: `mail-open` · `messages` · `satellite-dish` · `speech` · `voicemail`
- Only layered and duotone: `rotary-phone`
- Only duotone and line: `forward` · `inbox-arrow-down` · `phone-incoming` · `phone-outgoing` · `send-horizontal` · `share-2`
- Only layered: `circle-chat` · `circle-mail` · `circle-mic` · `circle-phone` · `circle-send` · `circle-video`
- Only line: `bot-message-square` · `contact-round` · `inbox-arrow-up` · `mail-question-mark` · `megaphone-off` · `message-circle-heart` · `message-circle-off` · `message-circle-plus` · `message-circle-question` · `message-circle-reply` · `message-circle-x` · `message-square-code` · `message-square-diff` · `message-square-heart` · `message-square-off` · `message-square-plus` · `message-square-reply` · `message-square-text` · `message-square-warning` · `message-square-x` · `phone-forwarded` · `phone-hang-up` · `phone-log` · `phone-missed` · `phone-off` · `reply-all`

### People

- All styles: `accessibility` · `angry` · `balloon` · `crown` · `frown` · `ghost` · `glasses` · `heart` · `id-badge` · `laugh` · `meh` · `person-standing` · `shirt` · `smile` · `user-group` · `user-round` · `user` · `users-round` · `users`
- Only layered and line: `baby` · `ear` · `footprints` · `hand` · `person-running` · `person-walking` · `thumbs-down` · `thumbs-up` · `wink`
- Only layered and duotone: `party-popper`
- Only duotone and line: `contact`
- Only layered: `astronaut` · `hand-heart` · `ring` · `skull` · `stroller`
- Only duotone: `id-card`
- Only line: `annoyed` · `hat-glasses` · `mars` · `person-waving` · `user-square` · `venus`

### Security

- All styles: `badge-verified` · `brick-wall` · `cctv` · `combination-lock` · `detective` · `fingerprint` · `key-card` · `key-round` · `key` · `lock-keyhole` · `lock-open` · `lock` · `passkey` · `password` · `radar` · `scan-face` · `security-key` · `shield-user` · `shield` · `siren` · `vault`
- Only layered and line: `shield-check`
- Only duotone and line: `lock-keyhole-open`
- Only line: `badge-alert` · `badge-x` · `cctv-off` · `key-skeleton` · `key-square` · `lock-off` · `scan-eye` · `scan-fingerprint` · `scan-line` · `scan-search` · `scan-user` · `shield-alert` · `shield-ban` · `shield-half` · `shield-heart` · `shield-keyhole` · `shield-lock` · `shield-minus` · `shield-off` · `shield-plus` · `shield-question-mark` · `shield-search` · `shield-x` · `two-factor`

### Devices

- All styles: `antenna` · `battery-charging` · `battery-low` · `battery-medium` · `bluetooth` · `bot` · `cast` · `charger` · `cpu` · `desktop` · `disc` · `e-reader` · `earbuds` · `ethernet-port` · `fitness-band` · `game-console` · `gamepad` · `hard-drive` · `joystick` · `keyboard` · `laptop` · `memory-stick` · `modem` · `monitor` · `mouse` · `music-player` · `nfc` · `paper-shredder` · `phone-vibrate` · `plug` · `power` · `printer` · `projector-screen` · `projector` · `remote` · `ring-light` · `router` · `save` · `scan-barcode` · `scan-qr` · `scan-text` · `scanner` · `sd-card` · `server-rack` · `server` · `signal` · `sim-card` · `smartphone` · `stylus` · `tablet-smartphone` · `tablet` · `tv` · `usb` · `walkie-talkie` · `watch` · `webcam` · `wifi` · `wireless-charger`
- Only layered and duotone: `action-camera` · `battery-full` · `brick-phone` · `crt-monitor` · `drawing-tablet` · `drone` · `flip-phone` · `graphics-card` · `handheld-console` · `power-bank` · `printer-3d` · `retro-computer` · `typewriter` · `vr-headset`
- Only layered and line: `atm` · `battery-empty` · `cable` · `hdmi-port` · `item-tracker` · `memory-card` · `pos-terminal` · `scan` · `smart-speaker` · `trackpad` · `usb-c-port`
- Only duotone and line: `battery` · `hard-drive-download` · `monitor-play` · `monitor-smartphone` · `smartphone-charging`
- Only layered: `arcade-machine` · `barcode-scanner` · `battery-backup` · `cd-player` · `control-unit` · `crash-sensor` · `fax` · `foldable-phone` · `game-cartridge` · `pager` · `pda` · `robot-arm` · `smart-glasses`
- Only line: `battery-plus` · `bluetooth-connected` · `bluetooth-searching` · `computer` · `gamepad-directional` · `hard-drive-upload` · `monitor-check` · `monitor-cloud` · `monitor-pause` · `monitor-stop` · `monitor-x` · `pc-case` · `server-nas` · `signal-high` · `signal-low` · `signal-medium` · `signal-zero` · `smartphone-nfc` · `usb-port` · `wifi-high` · `wifi-low`

### Media

- All styles: `aperture` · `audio-lines` · `camera` · `clapperboard` · `eject` · `equalizer` · `fast-forward` · `film` · `focus` · `headphones` · `image` · `images` · `live` · `mic` · `music` · `pause` · `picture-in-picture` · `play` · `playlist` · `radio` · `repeat` · `rewind` · `shuffle` · `skip-back` · `skip-forward` · `slideshow` · `speaker` · `stop` · `subtitles` · `video` · `volume`
- Only layered and line: `album` · `record`
- Only layered and duotone: `camcorder` · `camera-retro` · `drum` · `film-reel` · `guitar` · `jukebox` · `mic-vocal` · `music-library` · `photo-frame` · `piano` · `polaroid` · `turntable` · `vinyl`
- Only duotone and line: `airplay` · `audio-waveform` · `music-2` · `play-pause` · `repeat-1` · `screen-share` · `video-library` · `volume-1`
- Only layered: `accordion` · `boombox` · `cassette-player` · `cassette` · `flute` · `harp` · `saxophone` · `spotlight` · `theater` · `trumpet` · `vhs-tape`
- Only duotone: `square-play`
- Only line: `airplay-audio` · `closed-caption` · `hd` · `image-upscale` · `list-video` · `live-photo` · `panorama` · `rectangle-horizontal-play` · `screen-share-off` · `step-back` · `step-forward` · `switch-camera` · `volume-2` · `volume-minus` · `volume-plus` · `volume-x`

### Charts

- All styles: `activity` · `chart-area` · `chart-bar` · `chart-candlestick` · `chart-column-stacked` · `chart-donut` · `chart-funnel` · `chart-gantt` · `chart-line` · `chart-pie` · `chart-radar` · `chart-scatter` · `gauge` · `heatmap` · `presentation` · `trending-down` · `trending-up`
- Only layered and line: `chart-waterfall` · `treemap`
- Only duotone and line: `chart-bar-horizontal` · `chart-bar-stacked` · `chart-column-increasing`
- Only line: `chart-average` · `chart-bar-decreasing` · `chart-bar-increasing` · `chart-bell-curve` · `chart-boxplot` · `chart-bubble` · `chart-column-decreasing` · `chart-combined` · `chart-histogram` · `chart-line-dots` · `chart-line-down` · `chart-line-up` · `chart-network` · `chart-pyramid` · `chart-quadrant` · `chart-spline` · `chart-step` · `circle-gauge` · `diagram-flow-horizontal` · `diagram-flow-vertical` · `diagram-sankey` · `graph-hub` · `square-activity` · `target-arrow` · `trending-up-down`

### Commerce & Finance

- All styles: `badge-percent` · `banknote` · `barcode` · `basket` · `briefcase` · `calculator` · `coins` · `credit-card` · `currency-dollar` · `currency-yuan` · `gem` · `gift` · `invoice` · `landmark` · `lipstick` · `nail-polish` · `package` · `perfume` · `piggy-bank` · `receipt` · `scale` · `shopping-bag` · `shopping-cart` · `store` · `tag` · `tags` · `wallet`
- Only layered and line: `coin` · `currency-euro` · `gift-bag` · `gift-card` · `safe`
- Only layered and duotone: `cream-jar` · `handbag`
- Only duotone and line: `banknotes` · `percent` · `qr-code`
- Only layered: `barber-pole` · `baseball-cap` · `cash-register` · `dress` · `hand-coins` · `high-heel` · `makeup-brush` · `mitten` · `necklace` · `necktie` · `pants` · `scarf` · `shipping-label` · `sock` · `sunglasses`
- Only line: `ad` · `briefcase-business` · `circle-yuan` · `credit-card-off` · `credit-cards` · `currency-bitcoin` · `currency-cent` · `currency-franc` · `currency-lira` · `currency-pound` · `currency-ruble` · `currency-rupee` · `currency-won` · `wallet-cards`

### Time

- All styles: `alarm-clock` · `calendar-days` · `calendar` · `clock` · `history` · `hourglass` · `metronome` · `stopwatch` · `timer` · `wristwatch`
- Only layered and line: `calendar-week`
- Only duotone and line: `calendar-range`
- Only layered: `sundial`
- Only line: `alarm-clock-off` · `calendar-1` · `calendar-clock` · `calendar-heart` · `calendar-off` · `calendar-search` · `calendars` · `clock-alert` · `clock-arrow-down` · `clock-arrow-up` · `clock-fading` · `timeline` · `timer-off` · `timer-reset`

### Weather

- All styles: `cloud-fog` · `cloud-lightning` · `cloud-moon` · `cloud-rain` · `cloud-snow` · `cloud-sun-rain` · `cloud-sun` · `cloud` · `droplet` · `moon-star` · `moon` · `rainbow` · `snowflake` · `snowman` · `sun` · `sunrise` · `sunset` · `thermometer` · `tornado` · `umbrella` · `wind` · `zap`
- Only layered and line: `cloud-drizzle` · `cloud-hail` · `cloud-moon-rain` · `clouds`
- Only duotone and line: `droplets`
- Only layered: `windsock`
- Only line: `cloud-lightning-rain` · `cloud-rain-heavy` · `cloud-rain-wind` · `cloud-sleet` · `eclipse` · `haze` · `hurricane` · `sun-dim` · `sun-horizon` · `sun-medium` · `sun-moon` · `thermometer-snowflake` · `thermometer-sun` · `wind-snow`

### Nature

- All styles: `bee` · `butterfly` · `cactus` · `cat` · `clover` · `dog` · `fish` · `flame` · `flower-tulip` · `flower` · `leaf` · `mountain` · `mushroom` · `paw` · `planet` · `rabbit` · `sprout` · `tree-pine` · `tree` · `volcano` · `waves`
- Only layered and duotone: `beehive` · `birdhouse` · `wind-turbine`
- Only layered and line: `bird` · `feather` · `ladybug` · `owl` · `snail` · `solar-panel` · `sunflower` · `tree-palm` · `turtle`
- Only duotone and line: `trees`
- Only layered: `fence` · `greenhouse` · `horse` · `rain-barrel` · `seed-packet` · `shell` · `whale`
- Only line: `mountain-snow`

### Home & Life

- All styles: `air-conditioner` · `armchair` · `bath` · `bed-double` · `bed` · `building-office` · `building` · `candle` · `chair` · `comb` · `cooking-pot` · `desk-lamp` · `door-open` · `door` · `doorbell` · `factory` · `fan` · `fireplace` · `floor-lamp` · `fridge` · `garage` · `hair-dryer` · `hanger` · `home` · `hospital` · `iron` · `kettle` · `lamp` · `light-switch` · `lightbulb` · `microwave` · `mirror` · `oven` · `plant` · `school` · `shower` · `smart-lock` · `socket` · `sofa` · `toaster` · `toilet` · `wardrobe` · `warehouse` · `washing-machine` · `window-frame`
- Only layered and duotone: `barn` · `bucket` · `coffee-machine` · `office-chair` · `rolling-pin` · `smart-bulb` · `soap` · `spatula` · `standing-desk` · `toothbrush`
- Only layered and line: `bookshelf` · `curtains` · `dishwasher` · `faucet` · `frying-pan` · `heater` · `lamp-ceiling` · `robot-vacuum` · `smoke-detector` · `thermostat`
- Only layered: `air-purifier` · `bench` · `bird-cage` · `blender` · `broom` · `cat-tree` · `ceiling-fan` · `chandelier` · `crib` · `cutting-board` · `hair-clipper` · `laundry-basket` · `litter-box` · `mop` · `nightstand` · `oven-mitt` · `pet-bowl` · `pet-food-bag` · `plunger` · `pump-bottle` · `razor` · `rocking-chair` · `stool` · `towel` · `vacuum` · `water-cooler` · `watering-can` · `whisk` · `wind-chime` · `yarn-ball`
- Only line: `bed-single` · `broom-sparkles` · `brush-cleaning` · `map-pin-house`

### Food & Drink

- All styles: `apple` · `beer` · `burger` · `cake` · `carrot` · `chef-hat` · `cherry` · `cocktail` · `coffee` · `cookie` · `cup-soda` · `donut` · `egg` · `ice-cream` · `ice-pop` · `milk` · `mug` · `pizza` · `soup` · `utensils` · `wine`
- Only layered and duotone: `avocado` · `baby-bottle` · `bottle` · `bread` · `candy` · `cheese` · `chocolate-bar` · `fries` · `grape` · `muffin` · `noodles` · `pancake` · `popcorn` · `salt-shaker` · `strawberry`
- Only layered and line: `croissant` · `teapot`
- Only duotone and line: `glass-water` · `salad`
- Only layered: `bagel` · `banana` · `broccoli` · `candy-cane` · `candy-jar` · `corn` · `cotton-candy` · `drumstick` · `grill` · `gumball-machine` · `hot-dog` · `lemon` · `lollipop` · `pie` · `pudding` · `rice-bowl` · `sandwich` · `sushi` · `taco` · `waffle` · `watermelon`
- Only line: `cake-slice` · `ice-cream-bowl` · `utensils-crossed`

### Travel & Maps

- All styles: `anchor` · `beach-umbrella` · `binoculars` · `boarding-pass` · `bridge` · `campfire` · `castle` · `compass` · `globe` · `hotel` · `lifebuoy` · `lighthouse` · `luggage` · `map-pin` · `map-pinned` · `map` · `navigation` · `parking` · `passport` · `pyramid` · `road` · `route` · `signpost` · `street-lamp` · `tent` · `ticket` · `traffic-light`
- Only layered and line: `ferris-wheel`
- Only layered and duotone: `fire-hydrant` · `hiking-boot` · `igloo` · `lantern` · `museum` · `thermos`
- Only duotone and line: `concierge-bell` · `directions` · `location-arrow` · `tickets` · `waypoints`
- Only layered: `camp-stove` · `carabiner` · `cooler` · `hammock` · `island` · `matchbox` · `pagoda` · `parking-meter` · `picnic-basket` · `sleeping-bag` · `stadium` · `windmill`
- Only line: `compass-3` · `flag-triangle-right` · `locate-fixed` · `locate` · `signpost-big` · `suitcase-rolling`

### Transport

- All styles: `bus` · `cable-car` · `camper-van` · `car-front` · `car-key` · `car` · `ev-charger` · `fire-truck` · `forklift` · `fuel` · `gas-can` · `helicopter` · `hot-air-balloon` · `motorcycle` · `plane-landing` · `plane-takeoff` · `plane` · `police-car` · `rocket` · `sailboat` · `scooter` · `ship` · `steering-wheel` · `submarine` · `subway` · `taxi` · `tractor` · `traffic-cone` · `trailer` · `train` · `tram` · `truck`
- Only layered and line: `bicycle` · `canoe` · `parachute`
- Only layered and duotone: `gas-station` · `toll-booth`
- Only duotone and line: `bus-front` · `construction` · `ship-wheel` · `van`
- Only layered: `bulldozer` · `car-crash` · `cars` · `garbage-truck` · `jetpack` · `locomotive` · `monorail` · `tire`
- Only line: `car-battery` · `car-taxi-front` · `headlights` · `oil-can` · `shipping-container` · `train-track` · `truck-front`

### Tools

- All styles: `crop` · `drill` · `flashlight` · `hammer` · `hard-hat` · `ladder` · `magnet` · `nail` · `nut-bolt` · `paint-bucket` · `paint-roller` · `paintbrush` · `pen-tool` · `pipette` · `ruler` · `scissors` · `screwdriver` · `shovel` · `spirit-level` · `spray-can` · `tape-measure` · `toolbox` · `wand` · `wrench`
- Only layered and line: `anvil` · `axe` · `compass-drawing` · `hook` · `palette` · `pencil-ruler` · `protractor` · `rake` · `tape-roll` · `trowel`
- Only layered and duotone: `saw`
- Only duotone and line: `triangle-ruler`
- Only layered: `chain` · `chisel` · `construction-crane` · `crowbar` · `glue` · `needle-thread` · `safety-vest` · `screw` · `sewing-machine` · `tape-dispenser` · `wheelbarrow`
- Only line: `brush` · `flashlight-off` · `lasso` · `pickaxe` · `spline-pointer` · `spline` · `swatch-book` · `vector-polygon` · `vector-square` · `wand-sparkles`

### Development

- All styles: `binary` · `blocks` · `braces` · `brackets` · `bug` · `code` · `component` · `cube` · `database` · `git-branch` · `git-commit` · `git-compare` · `git-fork` · `git-merge` · `git-pull-request` · `layers` · `network` · `puzzle` · `regex` · `sitemap` · `terminal` · `variable` · `workflow`
- Only layered and line: `container` · `function` · `webhook`
- Only duotone and line: `circuit-board` · `inspect`
- Only line: `axis-3d` · `bot-off` · `bug-off` · `diff` · `git-branch-minus` · `git-branch-plus` · `git-commit-vertical` · `git-compare-arrows` · `git-graph` · `git-merge-conflict` · `git-pull-request-closed` · `git-pull-request-create` · `git-pull-request-draft` · `lambda` · `logs` · `parentheses` · `scale-3d` · `search-code` · `square-code` · `square-terminal` · `webhook-off`

### Science

- All styles: `beaker` · `bunsen-burner` · `flask` · `orbit` · `pi` · `sigma` · `telescope` · `test-tube`
- Only layered and line: `atom` · `dna` · `microscope` · `molecule` · `petri-dish` · `satellite`
- Only layered and duotone: `ufo`
- Only duotone and line: `radiation` · `test-tubes`
- Only layered: `mars-rover` · `periodic-table` · `plasma-ball` · `space-station`
- Only line: `dna-off` · `flask-off` · `flask-round` · `square-root` · `test-tube-diagonal`

### Education

- All styles: `award` · `backpack` · `book-open` · `book-stack` · `book` · `graduation-cap` · `locker` · `school-bell` · `whiteboard`
- Only layered and duotone: `abacus`
- Only layered and line: `book-marked` · `pencil-case` · `pencil-cup`
- Only duotone and line: `book-text`
- Only layered: `alphabet-blocks` · `flashcards` · `quiz` · `school-bus` · `seesaw` · `stacking-rings`
- Only line: `book-a` · `book-open-text` · `globe-stand`

### Health

- All styles: `ambulance` · `bandage` · `first-aid` · `heart-pulse` · `hospital-cross` · `pill` · `pills` · `stethoscope` · `syringe` · `weight-scale` · `wheelchair`
- Only layered and line: `bacteria` · `blood-bag` · `blood-pressure` · `bone` · `brain` · `crutch` · `eye-drops` · `face-mask` · `inhaler` · `lungs` · `ointment` · `scalpel` · `tooth` · `tweezers` · `virus` · `x-ray`
- Only duotone and line: `hospital-bed`
- Only layered: `dental-chair` · `hearing-aid` · `stone-stack`
- Only line: `mortar-pestle` · `pill-bottle` · `sleep` · `thermometer-medical` · `walker`

### Sports & Games

- All styles: `american-football` · `badminton` · `basketball` · `bowling` · `boxing-glove` · `dice` · `dumbbell` · `golf-flag` · `medal` · `podium` · `skateboard` · `soccer-ball` · `target` · `tennis-ball` · `trophy`
- Only layered and line: `baseball` · `dartboard` · `jump-rope` · `ping-pong` · `running-shoe` · `volleyball` · `whistle`
- Only layered and duotone: `chess-king` · `playing-cards` · `toy-robot`
- Only duotone and line: `kettlebell`
- Only layered: `chess-pawn` · `claw-machine` · `digital-pet` · `frisbee` · `hockey-stick` · `kayak` · `kite` · `pinwheel` · `roller-skate` · `ski` · `sled` · `surfboard` · `swimmer` · `yo-yo` · `yoga-mat`

### Shapes

- All styles: `shapes`
- Only layered and line: `circle` · `club` · `diamond` · `hexagon` · `infinity` · `octagon` · `pentagon` · `spade` · `square` · `triangle`
- Only line: `circle-dashed` · `circle-off` · `cone` · `cross` · `cuboid` · `cylinder` · `dot` · `oval` · `parallelogram` · `rectangle-horizontal` · `rectangle-vertical` · `semicircle` · `square-dashed` · `squircle` · `trapezoid` · `triangle-right`
