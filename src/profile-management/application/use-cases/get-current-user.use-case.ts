import { Injectable, NotFoundException, Inject } from '@nestjs/common';
import {
  IUserRepository,
  USER_REPOSITORY,
} from '../../domain/repositories/user.repository.interface';
import { UserProfileResponseDto } from '../dto/user-profile-response.dto';

/**
 * Use case: Récupérer le profil de l'utilisateur courant
 */
@Injectable()
export class GetCurrentUserUseCase {
  constructor(
    @Inject(USER_REPOSITORY)
    private readonly userRepository: IUserRepository,
  ) {}

  /**
   * Exécute le use case
   */
  async execute(userId: string): Promise<UserProfileResponseDto> {
    const user = await this.userRepository.findById(userId);

    if (!user) {
      throw new NotFoundException('User not found');
    }

    // TODO: Vérifier si l'utilisateur a un profil complet
    // Pour l'instant, retourne des valeurs par défaut
    return {
      id: user.id,
      email: user.email,
      firstName: user.firstName,
      lastName: user.lastName,
      createdAt: user.createdAt,
      hasProfile: false, // À implémenter plus tard
      profileCompleteness: 0, // À calculer en fonction du CV, expériences, etc.
    };
  }
}
