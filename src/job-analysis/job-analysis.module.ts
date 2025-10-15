import { Module } from '@nestjs/common';
import { JobAnalysisController } from './infrastructure/controllers/job-analysis.controller';
import { ParseJobHTMLUseCase } from './application/use-cases/parse-job-html.use-case';
import { OpenAILLMService } from './infrastructure/services/openai-llm.service';
import { LLM_SERVICE } from './domain/services/llm.service.interface';

@Module({
  imports: [],
  controllers: [JobAnalysisController],
  providers: [
    ParseJobHTMLUseCase,
    {
      provide: LLM_SERVICE,
      useClass: OpenAILLMService,
    },
  ],
  exports: [],
})
export class JobAnalysisModule {}
