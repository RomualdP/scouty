import { Injectable, ConflictException } from '@nestjs/common';
import { randomUUID } from 'crypto';
import { IUserRepository } from '../../domain/repositories/user.repository.interface';
import { IPasswordHasher } from '../../domain/services/password-hasher.service.interface';
import { User } from '../../domain/models/user.model';
import { RegisterUserDto } from '../dto/register-user.dto';
import { UserResponseDto } from '../dto/user-response.dto';

/**
 * Use Case : Enregistrer un nouvel utilisateur
 */
@Injectable()
export class RegisterUserUseCase {
  constructor(
    private readonly userRepository: IUserRepository,
    private readonly passwordHasher: IPasswordHasher,
  ) {}

  async execute(dto: RegisterUserDto): Promise<UserResponseDto> {
    // 1. Vérifier que l'email n'existe pas déjà
    const emailExists = await this.userRepository.existsByEmail(dto.email);
    if (emailExists) {
      throw new ConflictException('Email already exists');
    }

    // 2. Hasher le mot de passe
    const passwordHash = await this.passwordHasher.hash(dto.password);

    // 3. Créer le modèle domaine User
    const user = User.create(
      randomUUID(),
      dto.email,
      passwordHash,
      dto.firstName,
      dto.lastName,
    );

    // 4. Persister l'utilisateur
    const savedUser = await this.userRepository.create(user);

    // 5. Retourner le DTO (sans le mot de passe)
    return new UserResponseDto(
      savedUser.id,
      savedUser.email,
      savedUser.firstName,
      savedUser.lastName,
      savedUser.fullName,
      savedUser.createdAt,
    );
  }
}
