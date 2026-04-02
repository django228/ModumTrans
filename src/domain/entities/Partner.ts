export interface Partner {
  id: string;
  name: string;
  logoUrl: string;
  category?: 'client' | 'wagon-builder' | 'repair' | 'leasing' | 'infrastructure' | 'charity';
}
