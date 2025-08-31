
export interface FootballClub {
  name: string;
  logo: string;
  colors: [string, string];
}

export interface WallpaperStyle {
  name: string;
  description: string;
  promptHint: string;
  thumbnail: string;
}

export type DeviceType = 'desktop' | 'phone';
