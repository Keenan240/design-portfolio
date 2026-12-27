/**
 * Miller projection matching `/about/world-land.png`, which is drawn with the
 * same bounds.
 */
const WEST = -169;
const NORTH = 83.7;
const SOUTH = -56;

const miller = (lat: number) =>
  1.25 * Math.log(Math.tan(Math.PI / 4 + (0.4 * lat * Math.PI) / 180));

const TOP = miller(NORTH);
const BOTTOM = miller(SOUTH);

/** Width over height of the map. */
export const WORLD_ASPECT = (2 * Math.PI) / (TOP - BOTTOM);

/** Position on the map, 0 to 1 from its left and top edges. */
export function projectToMap(lat: number, lng: number) {
  return {
    x: ((lng - WEST + 360) % 360) / 360,
    y: (TOP - miller(lat)) / (TOP - BOTTOM),
  };
}
