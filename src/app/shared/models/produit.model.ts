export interface Produit {
  idProduit?: string;
  nomProduit: string;
  effectiveDate: string;   // string au format ISO pour input date
  version: number;         // nombre, pas Float16Array
  category: 'sante' | 'habitation' | 'auto';
  nombreBeneficiaries: number;
  minScore?: number;
  basePrice?: number;
  coverageDuration?: number;
  capital?: number;
  active?: boolean;
}