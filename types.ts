
export interface Song {
  title: string;
  artist: string;
}

export interface GenerationResult {
  playlist: Song[];
  story: string;
}
