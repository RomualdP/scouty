/**
 * Interface pour le service LLM
 * Permet de garder le domaine indépendant de l'implémentation
 */

export interface JobExtractionResult {
  title: string;
  company: string;
  location?: string;
  contractType?: string;
  salary?: string;
  description: string;
  requirements?: string[];
  skills?: string[];
}

export interface ILLMService {
  /**
   * Extrait les données structurées d'une offre d'emploi depuis du HTML
   */
  extractJobDataFromHTML(
    html: string,
    url: string,
  ): Promise<JobExtractionResult>;
}

export const LLM_SERVICE = Symbol('LLM_SERVICE');
