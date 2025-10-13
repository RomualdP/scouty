import { IsEmail, IsString, MinLength } from 'class-validator';

/**
 * DTO pour la connexion d'un utilisateur
 */
export class LoginUserDto {
  @IsEmail({}, { message: 'Invalid email format' })
  email: string;

  @IsString()
  @MinLength(1, { message: 'Password is required' })
  password: string;
}
