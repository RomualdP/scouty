import { Controller, Get, UseGuards } from '@nestjs/common';
import { JwtAuthGuard } from '@shared/infrastructure/guards/jwt-auth.guard';
import { CurrentUser } from '@shared/infrastructure/decorators/current-user.decorator';
import { GetCurrentUserUseCase } from '../../application/use-cases/get-current-user.use-case';
import { UserProfileResponseDto } from '../../application/dto/user-profile-response.dto';

/**
 * Contrôleur pour la gestion du profil utilisateur
 */
@Controller('profile-management')
@UseGuards(JwtAuthGuard)
export class ProfileController {
  constructor(
    private readonly getCurrentUserUseCase: GetCurrentUserUseCase,
  ) {}

  /**
   * GET /profile-management/me
   * Récupère le profil de l'utilisateur connecté
   */
  @Get('me')
  async getMe(
    @CurrentUser() user: { userId: string; email: string },
  ): Promise<UserProfileResponseDto> {
    return this.getCurrentUserUseCase.execute(user.userId);
  }
}
