export interface InsuranceRequest {
  category: string; // sante, habitation, auto
  clientScore: number;
  coverageDuration?: number;
  coverageCapital?: number;
  healthRiskLevel?: string;
}

export interface InsuranceResponse {
  finalScore: number;
  eligibility: string;
  recommendedProducts: string[];
}
