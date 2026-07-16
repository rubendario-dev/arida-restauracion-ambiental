// PROTOTYPE ONLY — free-license stock photos (Unsplash) standing in for real
// field photography until the client supplies their own assets.
function unsplash(id: string, w: number) {
  return `https://images.unsplash.com/${id}?w=${w}&q=75&auto=format&fit=crop`;
}

// "premium_photo-*" IDs are served from plus.unsplash.com, not images.unsplash.com.
function unsplashPlus(id: string, w: number) {
  return `https://plus.unsplash.com/${id}?w=${w}&q=75&auto=format&fit=crop`;
}

export const photos = {
  hero: unsplash("photo-1543964198-d54e4f0e44e3", 1600), // lone tree, arid landscape
  team: unsplash("photo-1519309621146-2a47d1f7103a", 1200), // crew silhouette, dusk fieldwork
  rescate: unsplash("photo-1539571711714-62cd2534f96e", 900), // native cactus in situ, red rock
  reforestacion: unsplashPlus("premium_photo-1711238064161-d6c1abb2287a", 900), // planting a sapling
  mantenimiento: unsplash("photo-1590682680695-43b964a3ae17", 900), // watering seedling, drip line
  monitoreo: unsplash("photo-1517025423291-770fb99ae547", 900), // saguaro, golden hour
  conservacionSuelo: unsplash("photo-1582288916603-4698cf723bf6", 900), // cracked arid soil
  bitacoras: unsplash("photo-1533066636271-fdbe3e84ad80", 900), // wide desert, saguaro
} as const;

export const galleryPhotos = [
  photos.rescate,
  photos.reforestacion,
  photos.conservacionSuelo,
  photos.team,
  photos.monitoreo,
  photos.mantenimiento,
];

export const servicePhotos = [
  photos.rescate,
  photos.reforestacion,
  photos.mantenimiento,
  photos.monitoreo,
  photos.conservacionSuelo,
  photos.bitacoras,
];
