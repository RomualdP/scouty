import { Inject, Injectable, Logger } from '@nestjs/common';
import {
  ILLMService,
  LLM_SERVICE,
} from '../../domain/services/llm.service.interface';
import { JobDataDto, ParseHTMLRequestDto } from '../dto/parse-html.dto';

/**
 * Use case: Parser le HTML d'une offre d'emploi et extraire les données structurées
 */
@Injectable()
export class ParseJobHTMLUseCase {
  private readonly logger = new Logger(ParseJobHTMLUseCase.name);

  constructor(
    @Inject(LLM_SERVICE)
    private readonly llmService: ILLMService,
  ) {}

  /**
   * Exécute le use case
   */
  async execute(request: ParseHTMLRequestDto): Promise<JobDataDto> {
    this.logger.log(`Parsing job HTML from ${request.url}`);

    try {
      // Appelle le service LLM pour extraire les données
      const extractedData = await this.llmService.extractJobDataFromHTML(
        request.html,
        request.url,
      );

      // Mappe vers le DTO de sortie
      return {
        title: extractedData.title,
        company: extractedData.company,
        location: extractedData.location,
        contractType: extractedData.contractType,
        salary: extractedData.salary,
        description: extractedData.description,
        requirements: extractedData.requirements,
        skills: extractedData.skills,
        url: request.url,
      };
    } catch (error) {
      this.logger.error('Error parsing job HTML', error);
      throw error;
    }
  }
}
