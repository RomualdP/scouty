import { Module } from '@nestjs/common';
import { SharedModule } from './shared/shared.module';
import { JobAnalysisModule } from './job-analysis/job-analysis.module';
import { ProfileManagementModule } from './profile-management/profile-management.module';
import { MatchingModule } from './matching/matching.module';
import { LetterGenerationModule } from './letter-generation/letter-generation.module';
import { HistoryModule } from './history/history.module';

@Module({
  imports: [
    SharedModule,
    JobAnalysisModule,
    ProfileManagementModule,
    MatchingModule,
    LetterGenerationModule,
    HistoryModule,
  ],
})
export class AppModule {}
