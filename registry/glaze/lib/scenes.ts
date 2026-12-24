/**
 * Demo photos under the Unsplash License (https://unsplash.com/license).
 * The docs serve these WebP files locally. The registry publishes absolute URLs
 * so installed examples work without a copy of the docs site's public directory.
 */
export const SCENES = {
  dawn: '/photos/dawn.webp', // ki Zhang · https://unsplash.com/photos/misty-mountain-valley-at-sunrise-with-soft-orange-sky-ULTFRP7yxVE
  lake: '/photos/lake.webp', // Mark Boss · https://unsplash.com/photos/a-sailboat-in-the-middle-of-a-lake-with-mountains-in-the-background-s-sE43VsQbU
  sunset: '/photos/sunset.webp', // Anna Khromova · https://unsplash.com/photos/sailboat-on-lake-in-golden-light-htnwWMnaGLA
  forest: '/photos/forest.webp', // note thanun · https://unsplash.com/photos/a-misty-forest-path-lined-with-tall-pine-trees-3taOw-5MeXs
  night: '/photos/night.webp', // Asanka Rathnayake · https://unsplash.com/photos/yellow-tent-on-green-grass-field-under-blue-sky-with-stars-during-night-time-wxx6SA2FcA4
  coast: '/photos/coast.webp', // Venti Views · https://unsplash.com/photos/a-lighthouse-on-a-rocky-cliff-by-the-ocean-7qphMGSDhoc
  dunes: '/photos/dunes.webp', // Philipp · https://unsplash.com/photos/sunset-over-rolling-sand-dunes-in-a-desert-MKKs8DQpKfE
  snow: '/photos/snow.webp', // Aniket Bhattacharya · https://unsplash.com/photos/a-red-cable-car-ascends-a-snowy-mountain-slope-J1Kp-Upfd-4
  city: '/photos/city.webp', // Zhen Yao · https://unsplash.com/photos/modern-skyscrapers-illuminated-at-dusk-with-city-lights-7uvPkHsaeUg
  field: '/photos/field.webp', // Fred Amini · https://unsplash.com/photos/rows-of-colorful-tulips-in-a-field-D-hOUpyPVgk
  moganshan: '/photos/moganshan.webp', // Han Tu · https://unsplash.com/photos/silhouette-of-trees-and-mountain-M8b7NRHPwhI
  cabin: '/photos/cabin.webp', // Thierry Lemaitre · https://unsplash.com/photos/modern-wooden-cabin-in-autumn-forest-vQjrfnJUVys
  lakeside: '/photos/lakeside.webp', // Daniel Wildbound · https://unsplash.com/photos/wooden-cabin-on-a-lake-in-front-of-mountains-aYp9rXzBIHI
  room: '/photos/room.webp', // Johan Mouchet · https://unsplash.com/photos/olive-green-armchairs-in-sunlit-room-SwKhmTBsOMI
  loft: '/photos/loft.webp', // Lieana Slapinsh · https://unsplash.com/photos/cozy-a-frame-cabin-bedroom-with-a-scenic-landscape-view-YHmPerpuxE0
  twin: '/photos/twin.webp', // Tran Vinh · https://unsplash.com/photos/bedroom-with-two-beds-and-large-windows-overlooking-garden-T0pcSrFn9Qo
  sofa: '/photos/sofa.webp', // Shiv Eshwath Aadhi · https://unsplash.com/photos/green-sofa-in-cozy-living-room-_JqxU0noqJQ
  dish: '/photos/dish.webp', // Roland Suciu · https://unsplash.com/photos/a-white-bowl-filled-with-lettuce-and-hard-boiled-eggs-UzWSYPeVDkg
  noodles: '/photos/noodles.webp', // Charles Chen · https://unsplash.com/photos/a-bowl-of-noodle-soup-gVY36bgvfDM
  coffee: '/photos/coffee.webp', // Blake Wisz · https://unsplash.com/photos/cup-coffee-with-milk-frothed-on-brown-tabletop-eevhwmstyG8
  cake: '/photos/cake.webp', // carlos lugo · https://unsplash.com/photos/a-piece-of-cake-with-strawberries-on-a-plate-bVKb9H4AarQ
  breakfast: '/photos/breakfast.webp', // Raymond Petrik · https://unsplash.com/photos/breakfast-croissants-jam-butter-and-oranges-on-a-tray-QRVNdlF4C6M
  flowers: '/photos/flowers.webp', // Ray Kim · https://unsplash.com/photos/a-vase-of-colorful-flowers-on-a-wooden-table-Uuq5IgLH5Os
  rings: '/photos/rings.webp', // Nicola Ricca · https://unsplash.com/photos/orange-and-brown-spiral-staircase-oSM6a3kSSeA
  arcs: '/photos/arcs.webp', // Nassim Wahba · https://unsplash.com/photos/modern-white-arches-against-a-bright-blue-sky-Cvg2Pbchjvk
  blocks: '/photos/blocks.webp', // Margaret Katsai · https://unsplash.com/photos/unique-yellow-and-grey-cube-houses-under-a-blue-sky-JA_oji5vwNc
  waves: '/photos/waves.webp', // Veronica MORENO-ALVAREZ · https://unsplash.com/photos/ocean-waves-at-sunset-with-pink-sky-l_yA9G07D4A
  gym: '/photos/gym.webp', // Mirko Meister · https://unsplash.com/photos/empty-gym-with-power-rack-barbells-and-weights-j4T5z94b8ns
  parcel: '/photos/parcel.webp', // Jernej Breznik · https://unsplash.com/photos/a-cardboard-box-taped-shut-on-a-colorful-rug-Yji-AlsZpHU
  avatar: '/photos/avatar.webp', // AJ Festa · https://unsplash.com/photos/orange-tabby-cat-looking-at-the-camera-RJJXKODaGpA
}

export type SceneId = keyof typeof SCENES

/** Embed a photo only when exporting a document or downloading a cross-origin file. */
export async function sceneDataUrl(src: string): Promise<string> {
  const response = await fetch(src)
  if (!response.ok) throw new Error(`Could not load photo: ${response.status}`)
  const blob = await response.blob()
  if (!blob.type.startsWith('image/')) throw new Error('Expected a photo')
  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onload = () => resolve(reader.result as string)
    reader.onerror = () => reject(reader.error)
    reader.readAsDataURL(blob)
  })
}

/** Browsers ignore the download attribute on links to a different origin. */
export async function downloadScene(src: string) {
  const url = new URL(src, document.baseURI)
  const link = document.createElement('a')
  link.href = url.origin === location.origin ? url.href : await sceneDataUrl(src)
  link.download = url.pathname.split('/').pop() || 'photo.webp'
  link.click()
}
