import { Injectable, Logger } from '@nestjs/common';
import {
  ILLMService,
  JobExtractionResult,
} from '../../domain/services/llm.service.interface';
import OpenAI from 'openai';

/**
 * Implémentation du service LLM avec OpenAI
 */
@Injectable()
export class OpenAILLMService implements ILLMService {
  private readonly logger = new Logger(OpenAILLMService.name);
  private readonly openai: OpenAI;

  constructor() {
    const apiKey = process.env.OPENAI_API_KEY;

    if (!apiKey) {
      throw new Error(
        'OPENAI_API_KEY environment variable is required but not set',
      );
    }

    this.openai = new OpenAI({
      apiKey: apiKey,
    });
  }

  /**
   * Extrait les données d'une offre d'emploi depuis du HTML
   */
  async extractJobDataFromHTML(
    html: string,
    url: string,
  ): Promise<JobExtractionResult> {
    try {
      this.logger.log(`Extracting job data from ${url}`);

      const prompt = this.buildExtractionPrompt(html, url);

      const completion = await this.openai.chat.completions.create({
        model: 'gpt-4o-mini', // Modèle rapide et économique
        messages: [
          {
            role: 'system',
            content: this.getSystemPrompt(),
          },
          {
            role: 'user',
            content: prompt,
          },
        ],
        temperature: 0.1, // Bas pour plus de cohérence
        response_format: { type: 'json_object' },
      });

      const responseContent = completion.choices[0]?.message?.content;

      if (!responseContent) {
        throw new Error('Empty response from OpenAI');
      }

      const parsed = JSON.parse(responseContent) as JobExtractionResult;

      this.logger.log(`Successfully extracted job: ${parsed.title} at ${parsed.company}`);

      return parsed;
    } catch (error) {
      this.logger.error('Error extracting job data from HTML', error);
      throw new Error(
        `Failed to extract job data: ${error instanceof Error ? error.message : 'Unknown error'}`,
      );
    }
  }

  /**
   * Prompt système pour le LLM
   */
  private getSystemPrompt(): string {
    return `You are an expert at extracting structured job posting information from HTML.

Your task is to analyze the HTML content of a job posting page and extract the following information in JSON format:

{
  "title": "Job title (required)",
  "company": "Company name (required)",
  "location": "Job location (optional, can be city, country, or 'Remote')",
  "contractType": "Contract type (optional, e.g., 'CDI', 'CDD', 'Freelance', 'Full-time', 'Part-time')",
  "salary": "Salary range if mentioned (optional)",
  "description": "Full job description (required, can be long)",
  "requirements": ["Array of key requirements or qualifications (optional)"],
  "skills": ["Array of technical skills or technologies mentioned (optional)"]
}

Rules:
1. Return ONLY valid JSON, no additional text
2. If a field is not found, omit it from the JSON (except title, company, description which are required)
3. Keep the description comprehensive but clean (remove HTML formatting)
4. Extract requirements and skills as separate items in arrays
5. Be precise and extract only factual information from the HTML
6. If the HTML doesn't contain a job posting, return an error in this format: {"error": "Not a job posting page"}`;
  }

  /**
   * Construit le prompt utilisateur
   */
  private buildExtractionPrompt(html: string, url: string): string {
    return `Extract the job posting information from the following HTML content.

URL: ${url}

HTML Content:
${html}

Return the extracted information in JSON format.`;
  }
}
