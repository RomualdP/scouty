import { UserResponseDto } from './user-response.dto';

/**
 * DTO pour la réponse d'authentification
 * (contient le token JWT et les données utilisateur)
 */
export class AuthResponseDto {
  accessToken: string;
  user: UserResponseDto;

  constructor(accessToken: string, user: UserResponseDto) {
    this.accessToken = accessToken;
    this.user = user;
  }
}
