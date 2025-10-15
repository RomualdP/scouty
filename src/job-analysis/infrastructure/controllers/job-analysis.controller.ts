import {
  Body,
  Controller,
  Post,
  HttpException,
  HttpStatus,
  UseGuards,
} from '@nestjs/common';
import { ParseJobHTMLUseCase } from '../../application/use-cases/parse-job-html.use-case';
import {
  ParseHTMLRequestDto,
  JobDataDto,
} from '../../application/dto/parse-html.dto';
import { JwtAuthGuard } from '@shared/infrastructure/guards/jwt-auth.guard';
import { CurrentUser } from '@shared/infrastructure/decorators/current-user.decorator';

/**
 * Contrôleur pour l'analyse d'offres d'emploi
 * Toutes les routes nécessitent une authentification
 */
@Controller('job-analysis')
@UseGuards(JwtAuthGuard)
export class JobAnalysisController {
  constructor(private readonly parseJobHTMLUseCase: ParseJobHTMLUseCase) {}

  /**
   * POST /job-analysis/parse-html
   * Parse le HTML d'une offre d'emploi et retourne les données structurées
   * Nécessite une authentification JWT
   */
  @Post('parse-html')
  async parseHTML(
    @Body() request: ParseHTMLRequestDto,
    @CurrentUser() user: { userId: string; email: string },
  ): Promise<JobDataDto> {
    try {
      return await this.parseJobHTMLUseCase.execute(request);
    } catch (error) {
      throw new HttpException(
        {
          status: HttpStatus.INTERNAL_SERVER_ERROR,
          error: 'Failed to parse job HTML',
          message: error instanceof Error ? error.message : 'Unknown error',
        },
        HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
  }
}
