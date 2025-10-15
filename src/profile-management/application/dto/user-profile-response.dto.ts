/**
 * DTO pour la réponse du profil utilisateur complet
 */
export class UserProfileResponseDto {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  createdAt: Date;
  hasProfile: boolean;
  profileCompleteness: number; // 0-100
}
