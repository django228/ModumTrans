export interface WagonSpec {
  label: string;
  value: string;
}

export interface Wagon {
  id: string;
  model: string;
  type: 'gondola' | 'tank' | 'platform';
  name: string;
  description: string;
  specs: WagonSpec[];
  quantity: number;
  imageUrl: string;
  image360Prefix?: string;
  frameCount?: number;
}
