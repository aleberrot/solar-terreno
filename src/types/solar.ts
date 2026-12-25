/** Una obra agrupa los paños de una instalación fotovoltaica. */
export interface Obra {
  id: number;
  nombre: string;
  direccion: string;
}

/** Cada paño pertenece a una sola obra y puede tener varias mediciones. */
export interface Pano {
  id: number;
  obraId: number;
  nombre: string;
}

/** La obra se obtiene a través del paño para evitar duplicar la relación. */
export interface Medicion {
  id: number;
  panoId: number;
  /** Inclinación en grados respecto de la horizontal. */
  inclinacion: number;
  /** Fecha y hora en UTC, en formato ISO 8601 generado con toISOString(). */
  fecha: string;
}
