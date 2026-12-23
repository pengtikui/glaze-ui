# Glaze Icons

Pick by the role the icon plays:

| Role | Where | Size | Library | Wrapper |
| --- | --- | --- | --- | --- |
| UI icon | Buttons, inputs, menus, table actions, list rows, inline status | 14–20px | `@phosphor-icons/react` (Glaze source uses it); `lucide-react` or `@remixicon/react` when the project already does | none, or `<ItemIcon>` for a tinted box |
| Feature icon | Card hero, app entry, empty and result states | 24px+ | `kubai-icons-react` | `<FeatureIcon>` |

UI icons are single color and follow the text color; use one UI library per app. Kubai icons are layered, take one seed color and play a motion on hover; keep them out of controls and rows.

```tsx
import WalletIcon from 'kubai-icons-react/icons/wallet'
import { FeatureIcon } from '@/components/ui/feature-icon'

<FeatureIcon icon={WalletIcon} hue="mint" />
```

## Kubai icon names (1002)

Import path: `kubai-icons-react/icons/<name>`. Many names also exist with a badge as `<name>-<badge>` (`alert`, `backup`, `bolt`, `check`, `clock`, `cog`, `down`, `heart`, `info`, `lock`, `minus`, `off`, `plus`, `right`, `search`, `sparkle`, `star`, `sync`, `up`, `x`).

### Files & Documents

`archive` · `binder` · `certificate` · `clipboard-check` · `clipboard` · `cloud-upload` · `contract` · `file-archive` · `file-audio` · `file-chart` · `file-code` · `file-diff` · `file-image` · `file-pdf` · `file-spreadsheet` · `file-text` · `file-video` · `file` · `files` · `filing-cabinet` · `folder-open` · `folder` · `folders` · `inbox` · `library` · `newspaper` · `notebook-pen` · `notebook` · `notepad` · `scroll` · `stamp` · `stapler` · `sticky-note` · `sticky-notes`

### Text & Editing

`align-center` · `align-justify` · `align-left` · `align-right` · `bold` · `clipboard-paste` · `copy` · `eraser` · `heading` · `highlighter` · `indent` · `italic` · `languages` · `list-checks` · `list-ordered` · `list` · `outdent` · `pen` · `pencil` · `pilcrow` · `quote` · `ruby-text` · `signature` · `spell-check` · `strikethrough` · `subscript` · `superscript` · `table` · `text-cursor` · `text-select` · `text-size` · `text-split` · `type` · `underline` · `wrap-text`

### Interface

`adult-content` · `appearance` · `badge` · `ban` · `bomb` · `bookmark` · `checkbox` · `circle-alert` · `circle-check` · `circle-dot` · `circle-help` · `circle-minus` · `circle-plus` · `circle-x` · `command` · `cursor` · `eye` · `filter` · `flag-triangle` · `flag` · `hand-grab` · `info` · `link-2` · `link` · `loader` · `maximize` · `menu` · `minimize` · `more-horizontal` · `more-vertical` · `mouse-pointer-click` · `option` · `paperclip` · `pin` · `plus-square` · `pointer` · `search` · `settings` · `shortcut` · `sliders` · `sort` · `sparkles` · `split-view` · `star-half` · `star` · `tab-group` · `toggle` · `trash` · `triangle-alert` · `unlink` · `zoom-in` · `zoom-out`

### Layout

`app-window` · `columns` · `dock` · `gallery-view` · `grid` · `grip` · `kanban` · `layout-dashboard` · `list-view` · `panel-bottom` · `rows` · `sidebar`

### Arrows

`arrow-down-left` · `arrow-down-right` · `arrow-down` · `arrow-left-right` · `arrow-left` · `arrow-right` · `arrow-up-down` · `arrow-up-left` · `arrow-up-right` · `arrow-up` · `chevron-down` · `chevron-left` · `chevron-right` · `chevron-up` · `chevrons-down` · `chevrons-left` · `chevrons-right` · `chevrons-up` · `corner-down-right` · `corner-up-left` · `download` · `expand` · `export` · `external-link` · `import` · `log-in` · `log-out` · `merge` · `move` · `redo` · `rotate-ccw` · `rotate-cw` · `shrink` · `split` · `square-arrow-down` · `square-arrow-left` · `square-arrow-right` · `square-arrow-up` · `sync` · `undo`

### Communication

`at-sign` · `bell-ring` · `bell` · `circle-chat` · `circle-mail` · `circle-mic` · `circle-phone` · `circle-send` · `circle-video` · `contact-book` · `dial-pad` · `hash` · `headset` · `mail-open` · `mail` · `mailbox` · `mails` · `megaphone` · `message-circle` · `message-square` · `messages-square` · `messages` · `phone-call` · `phone` · `podcast` · `radio-tower` · `reply` · `rotary-phone` · `rss` · `satellite-dish` · `send` · `share` · `speech` · `sticker` · `video-call` · `voicemail` · `vote`

### People

`accessibility` · `angry` · `astronaut` · `baby` · `balloon` · `crown` · `ear` · `footprints` · `frown` · `ghost` · `glasses` · `hand-heart` · `hand` · `heart` · `id-badge` · `laugh` · `meh` · `party-popper` · `person-running` · `person-standing` · `person-walking` · `ring` · `shirt` · `skull` · `smile` · `stroller` · `thumbs-down` · `thumbs-up` · `user-group` · `user-round` · `user` · `users-round` · `users` · `wink`

### Security

`badge-verified` · `brick-wall` · `cctv` · `combination-lock` · `detective` · `fingerprint` · `key-card` · `key-round` · `key` · `lock-keyhole` · `lock-open` · `lock` · `passkey` · `password` · `radar` · `scan-face` · `security-key` · `shield-check` · `shield-user` · `shield` · `siren` · `vault`

### Devices

`action-camera` · `antenna` · `arcade-machine` · `atm` · `barcode-scanner` · `battery-backup` · `battery-charging` · `battery-empty` · `battery-full` · `battery-low` · `battery-medium` · `bluetooth` · `bot` · `brick-phone` · `cable` · `cast` · `cd-player` · `charger` · `control-unit` · `cpu` · `crash-sensor` · `crt-monitor` · `desktop` · `disc` · `drawing-tablet` · `drone` · `e-reader` · `earbuds` · `ethernet-port` · `fax` · `fitness-band` · `flip-phone` · `foldable-phone` · `game-cartridge` · `game-console` · `gamepad` · `graphics-card` · `handheld-console` · `hard-drive` · `hdmi-port` · `item-tracker` · `joystick` · `keyboard` · `laptop` · `memory-card` · `memory-stick` · `modem` · `monitor` · `mouse` · `music-player` · `nfc` · `pager` · `paper-shredder` · `pda` · `phone-vibrate` · `plug` · `pos-terminal` · `power-bank` · `power` · `printer-3d` · `printer` · `projector-screen` · `projector` · `remote` · `retro-computer` · `ring-light` · `robot-arm` · `router` · `save` · `scan-barcode` · `scan-qr` · `scan-text` · `scan` · `scanner` · `sd-card` · `server-rack` · `server` · `signal` · `sim-card` · `smart-glasses` · `smart-speaker` · `smartphone` · `stylus` · `tablet-smartphone` · `tablet` · `trackpad` · `tv` · `typewriter` · `usb-c-port` · `usb` · `vr-headset` · `walkie-talkie` · `watch` · `webcam` · `wifi` · `wireless-charger`

### Media

`accordion` · `album` · `aperture` · `audio-lines` · `boombox` · `camcorder` · `camera-retro` · `camera` · `cassette-player` · `cassette` · `clapperboard` · `drum` · `eject` · `equalizer` · `fast-forward` · `film-reel` · `film` · `flute` · `focus` · `guitar` · `harp` · `headphones` · `image` · `images` · `jukebox` · `live` · `mic-vocal` · `mic` · `music-library` · `music` · `pause` · `photo-frame` · `piano` · `picture-in-picture` · `play` · `playlist` · `polaroid` · `radio` · `record` · `repeat` · `rewind` · `saxophone` · `shuffle` · `skip-back` · `skip-forward` · `slideshow` · `speaker` · `spotlight` · `stop` · `subtitles` · `theater` · `trumpet` · `turntable` · `vhs-tape` · `video` · `vinyl` · `volume`

### Charts

`activity` · `chart-area` · `chart-bar` · `chart-candlestick` · `chart-column-stacked` · `chart-donut` · `chart-funnel` · `chart-gantt` · `chart-line` · `chart-pie` · `chart-radar` · `chart-scatter` · `chart-waterfall` · `gauge` · `heatmap` · `presentation` · `treemap` · `trending-down` · `trending-up`

### Commerce & Finance

`badge-percent` · `banknote` · `barber-pole` · `barcode` · `baseball-cap` · `basket` · `briefcase` · `calculator` · `cash-register` · `coin` · `coins` · `cream-jar` · `credit-card` · `currency-dollar` · `currency-euro` · `currency-yuan` · `dress` · `gem` · `gift-bag` · `gift-card` · `gift` · `hand-coins` · `handbag` · `high-heel` · `invoice` · `landmark` · `lipstick` · `makeup-brush` · `mitten` · `nail-polish` · `necklace` · `necktie` · `package` · `pants` · `perfume` · `piggy-bank` · `receipt` · `safe` · `scale` · `scarf` · `shipping-label` · `shopping-bag` · `shopping-cart` · `sock` · `store` · `sunglasses` · `tag` · `tags` · `wallet`

### Time

`alarm-clock` · `calendar-days` · `calendar-week` · `calendar` · `clock` · `history` · `hourglass` · `metronome` · `stopwatch` · `sundial` · `timer` · `wristwatch`

### Weather

`cloud-drizzle` · `cloud-fog` · `cloud-hail` · `cloud-lightning` · `cloud-moon-rain` · `cloud-moon` · `cloud-rain` · `cloud-snow` · `cloud-sun-rain` · `cloud-sun` · `cloud` · `clouds` · `droplet` · `moon-star` · `moon` · `rainbow` · `snowflake` · `snowman` · `sun` · `sunrise` · `sunset` · `thermometer` · `tornado` · `umbrella` · `wind` · `windsock` · `zap`

### Nature

`bee` · `beehive` · `bird` · `birdhouse` · `butterfly` · `cactus` · `cat` · `clover` · `dog` · `feather` · `fence` · `fish` · `flame` · `flower-tulip` · `flower` · `greenhouse` · `horse` · `ladybug` · `leaf` · `mountain` · `mushroom` · `owl` · `paw` · `planet` · `rabbit` · `rain-barrel` · `seed-packet` · `shell` · `snail` · `solar-panel` · `sprout` · `sunflower` · `tree-palm` · `tree-pine` · `tree` · `turtle` · `volcano` · `waves` · `whale` · `wind-turbine`

### Home & Life

`air-conditioner` · `air-purifier` · `armchair` · `barn` · `bath` · `bed-double` · `bed` · `bench` · `bird-cage` · `blender` · `bookshelf` · `broom` · `bucket` · `building-office` · `building` · `candle` · `cat-tree` · `ceiling-fan` · `chair` · `chandelier` · `coffee-machine` · `comb` · `cooking-pot` · `crib` · `curtains` · `cutting-board` · `desk-lamp` · `dishwasher` · `door-open` · `door` · `doorbell` · `factory` · `fan` · `faucet` · `fireplace` · `floor-lamp` · `fridge` · `frying-pan` · `garage` · `hair-clipper` · `hair-dryer` · `hanger` · `heater` · `home` · `hospital` · `iron` · `kettle` · `lamp-ceiling` · `lamp` · `laundry-basket` · `light-switch` · `lightbulb` · `litter-box` · `microwave` · `mirror` · `mop` · `nightstand` · `office-chair` · `oven-mitt` · `oven` · `pet-bowl` · `pet-food-bag` · `plant` · `plunger` · `pump-bottle` · `razor` · `robot-vacuum` · `rocking-chair` · `rolling-pin` · `school` · `shower` · `smart-bulb` · `smart-lock` · `smoke-detector` · `soap` · `socket` · `sofa` · `spatula` · `standing-desk` · `stool` · `thermostat` · `toaster` · `toilet` · `toothbrush` · `towel` · `vacuum` · `wardrobe` · `warehouse` · `washing-machine` · `water-cooler` · `watering-can` · `whisk` · `wind-chime` · `window-frame` · `yarn-ball`

### Food & Drink

`apple` · `avocado` · `baby-bottle` · `bagel` · `banana` · `beer` · `bottle` · `bread` · `broccoli` · `burger` · `cake` · `candy-cane` · `candy-jar` · `candy` · `carrot` · `cheese` · `chef-hat` · `cherry` · `chocolate-bar` · `cocktail` · `coffee` · `cookie` · `corn` · `cotton-candy` · `croissant` · `cup-soda` · `donut` · `drumstick` · `egg` · `fries` · `grape` · `grill` · `gumball-machine` · `hot-dog` · `ice-cream` · `ice-pop` · `lemon` · `lollipop` · `milk` · `muffin` · `mug` · `noodles` · `pancake` · `pie` · `pizza` · `popcorn` · `pudding` · `rice-bowl` · `salt-shaker` · `sandwich` · `soup` · `strawberry` · `sushi` · `taco` · `teapot` · `utensils` · `waffle` · `watermelon` · `wine`

### Travel & Maps

`anchor` · `beach-umbrella` · `binoculars` · `boarding-pass` · `bridge` · `camp-stove` · `campfire` · `carabiner` · `castle` · `compass` · `cooler` · `ferris-wheel` · `fire-hydrant` · `globe` · `hammock` · `hiking-boot` · `hotel` · `igloo` · `island` · `lantern` · `lifebuoy` · `lighthouse` · `luggage` · `map-pin` · `map-pinned` · `map` · `matchbox` · `museum` · `navigation` · `pagoda` · `parking-meter` · `parking` · `passport` · `picnic-basket` · `pyramid` · `road` · `route` · `signpost` · `sleeping-bag` · `stadium` · `street-lamp` · `tent` · `thermos` · `ticket` · `traffic-light` · `windmill`

### Transport

`bicycle` · `bulldozer` · `bus` · `cable-car` · `camper-van` · `canoe` · `car-crash` · `car-front` · `car-key` · `car` · `cars` · `ev-charger` · `fire-truck` · `forklift` · `fuel` · `garbage-truck` · `gas-can` · `gas-station` · `helicopter` · `hot-air-balloon` · `jetpack` · `locomotive` · `monorail` · `motorcycle` · `parachute` · `plane-landing` · `plane-takeoff` · `plane` · `police-car` · `rocket` · `sailboat` · `scooter` · `ship` · `steering-wheel` · `submarine` · `subway` · `taxi` · `tire` · `toll-booth` · `tractor` · `traffic-cone` · `trailer` · `train` · `tram` · `truck`

### Tools

`anvil` · `axe` · `chain` · `chisel` · `compass-drawing` · `construction-crane` · `crop` · `crowbar` · `drill` · `flashlight` · `glue` · `hammer` · `hard-hat` · `hook` · `ladder` · `magnet` · `nail` · `needle-thread` · `nut-bolt` · `paint-bucket` · `paint-roller` · `paintbrush` · `palette` · `pen-tool` · `pencil-ruler` · `pipette` · `protractor` · `rake` · `ruler` · `safety-vest` · `saw` · `scissors` · `screw` · `screwdriver` · `sewing-machine` · `shovel` · `spirit-level` · `spray-can` · `tape-dispenser` · `tape-measure` · `tape-roll` · `toolbox` · `trowel` · `wand` · `wheelbarrow` · `wrench`

### Development

`binary` · `blocks` · `braces` · `brackets` · `bug` · `code` · `component` · `container` · `cube` · `database` · `function` · `git-branch` · `git-commit` · `git-compare` · `git-fork` · `git-merge` · `git-pull-request` · `layers` · `network` · `puzzle` · `regex` · `sitemap` · `terminal` · `variable` · `webhook` · `workflow`

### Science

`atom` · `beaker` · `bunsen-burner` · `dna` · `flask` · `mars-rover` · `microscope` · `molecule` · `orbit` · `periodic-table` · `petri-dish` · `pi` · `plasma-ball` · `satellite` · `sigma` · `space-station` · `telescope` · `test-tube` · `ufo`

### Education

`abacus` · `alphabet-blocks` · `award` · `backpack` · `book-marked` · `book-open` · `book-stack` · `book` · `flashcards` · `graduation-cap` · `locker` · `pencil-case` · `pencil-cup` · `quiz` · `school-bell` · `school-bus` · `seesaw` · `stacking-rings` · `whiteboard`

### Health

`ambulance` · `bacteria` · `bandage` · `blood-bag` · `blood-pressure` · `bone` · `brain` · `crutch` · `dental-chair` · `eye-drops` · `face-mask` · `first-aid` · `hearing-aid` · `heart-pulse` · `hospital-cross` · `inhaler` · `lungs` · `ointment` · `pill` · `pills` · `scalpel` · `stethoscope` · `stone-stack` · `syringe` · `tooth` · `tweezers` · `virus` · `weight-scale` · `wheelchair` · `x-ray`

### Sports & Games

`american-football` · `badminton` · `baseball` · `basketball` · `bowling` · `boxing-glove` · `chess-king` · `chess-pawn` · `claw-machine` · `dartboard` · `dice` · `digital-pet` · `dumbbell` · `frisbee` · `golf-flag` · `hockey-stick` · `jump-rope` · `kayak` · `kite` · `medal` · `ping-pong` · `pinwheel` · `playing-cards` · `podium` · `roller-skate` · `running-shoe` · `skateboard` · `ski` · `sled` · `soccer-ball` · `surfboard` · `swimmer` · `target` · `tennis-ball` · `toy-robot` · `trophy` · `volleyball` · `whistle` · `yo-yo` · `yoga-mat`

### Shapes

`circle` · `club` · `diamond` · `hexagon` · `infinity` · `octagon` · `pentagon` · `shapes` · `spade` · `square` · `triangle`
