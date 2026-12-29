/**
 * Distribución geométrica preliminar de soportes L en un riel continuo.
 * NO calcula capacidad estructural ni aprueba una distancia entre anclajes.
 */
export type RailLayoutInput = {
  lengthM: number;
  segments: number;
  feet: number;
  endOffsetM: number;
};

export type FootPosition = {
  index: number;
  positionM: number;
  segment: number;
};

export type RailLayout = {
  positions: FootPosition[];
  feetPerSegment: number[];
  intervalM: number;
};

export function calculateRailLayout(input: RailLayoutInput): RailLayout | null {
  const { lengthM, segments, feet, endOffsetM } = input;
  if (![lengthM, segments, feet, endOffsetM].every(Number.isFinite)) return null;
  if (lengthM <= 0 || segments < 1 || !Number.isInteger(segments)) return null;
  if (feet < 2 || !Number.isInteger(feet) || feet > 100) return null;
  if (endOffsetM < 0 || 2 * endOffsetM >= lengthM) return null;

  const segmentLength = lengthM / segments;
  const intervalM = (lengthM - 2 * endOffsetM) / (feet - 1);
  const feetPerSegment = Array.from({ length: segments }, () => 0);
  const positions = Array.from({ length: feet }, (_, index) => {
    const positionM = endOffsetM + index * intervalM;
    // Las posiciones sobre una unión pertenecen al tramo de la izquierda.
    const segment = Math.min(segments, Math.max(1, Math.ceil(positionM / segmentLength)));
    feetPerSegment[segment - 1] += 1;
    return { index: index + 1, positionM, segment };
  });

  return { positions, feetPerSegment, intervalM };
}
