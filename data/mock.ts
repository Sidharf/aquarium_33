export type FishConfig = {
  speed: number;
  swimRadiusX: number;
  swimRadiusY: number;
  swimRadiusZ: number;
  startPosition: [number, number, number];
};

export type WaterConfig = {
  shimmerSpeed: number;
  waveAmplitude: number;
  bubbleCount: number;
};

export type FilterConfig = {
  scumBuildSeconds: number;
};

export type PlantConfig = {
  swayStrength: number;
  dragElasticity: number;
};

export type PebbleConfig = {
  count: number;
};

export type ShipwreckConfig = {
  label: string;
};

export const tankDimensions = {
  width: 12,
  height: 7,
  depth: 5,
};

export const blueFishConfig: FishConfig = {
  speed: 0.4,
  swimRadiusX: 2.2,
  swimRadiusY: 0.8,
  swimRadiusZ: 1.6,
  startPosition: [0, 0.3, 0],
};

export const orangeFishConfig: FishConfig = {
  speed: 0.55,
  swimRadiusX: 1.5,
  swimRadiusY: 0.5,
  swimRadiusZ: 1.2,
  startPosition: [3.4, -1.9, 1.2],
};

export const waterlineConfig: WaterConfig = {
  shimmerSpeed: 1.6,
  waveAmplitude: 0.07,
  bubbleCount: 10,
};

export const tankFilterConfig: FilterConfig = {
  scumBuildSeconds: 10,
};

export const plantConfig: PlantConfig = {
  swayStrength: 0.18,
  dragElasticity: 0.2,
};

export const pebbleConfig: PebbleConfig = {
  count: 40,
};

export const shipwreckConfig: ShipwreckConfig = {
  label: "seabench",
};
