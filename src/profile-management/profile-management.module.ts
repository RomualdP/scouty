import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { JwtModule, JwtService } from '@nestjs/jwt';
import { PassportModule } from '@nestjs/passport';
import { ConfigModule, ConfigService } from '@nestjs/config';

// Entities
import { UserEntity } from './infrastructure/persistence/user.entity';
import { UserProfileEntity } from './infrastructure/persistence/user-profile.entity';
import { ExperienceEntity } from './infrastructure/persistence/experience.entity';
import { SkillEntity } from './infrastructure/persistence/skill.entity';

// Repositories
import { UserRepository } from './infrastructure/persistence/user.repository';
import { IUserRepository } from './domain/repositories/user.repository.interface';

// Use Cases
import { RegisterUserUseCase } from './application/use-cases/register-user.use-case';
import { LoginUserUseCase } from './application/use-cases/login-user.use-case';
import { GetCurrentUserUseCase } from './application/use-cases/get-current-user.use-case';

// Controllers
import { AuthController } from './infrastructure/controllers/auth.controller';
import { ProfileController } from './infrastructure/controllers/profile.controller';

// Services
import { PasswordHasherService } from '../shared/infrastructure/password-hasher.service';
import { IPasswordHasher } from './domain/services/password-hasher.service.interface';

// Guards & Strategies
import { JwtStrategy } from '../shared/infrastructure/guards/jwt.strategy';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      UserEntity,
      UserProfileEntity,
      ExperienceEntity,
      SkillEntity,
    ]),
    PassportModule,
    JwtModule.registerAsync({
      imports: [ConfigModule],
      useFactory: (configService: ConfigService) => ({
        secret: configService.get<string>('JWT_SECRET'),
        signOptions: {
          expiresIn: configService.get<string>('JWT_EXPIRATION', '7d'),
        },
      }),
      inject: [ConfigService],
    }),
  ],
  controllers: [AuthController, ProfileController],
  providers: [
    // Repositories
    {
      provide: 'IUserRepository',
      useClass: UserRepository,
    },
    // Services
    {
      provide: 'IPasswordHasher',
      useClass: PasswordHasherService,
    },
    // Use Cases
    {
      provide: RegisterUserUseCase,
      useFactory: (
        userRepository: IUserRepository,
        passwordHasher: IPasswordHasher,
      ) => {
        return new RegisterUserUseCase(userRepository, passwordHasher);
      },
      inject: ['IUserRepository', 'IPasswordHasher'],
    },
    {
      provide: LoginUserUseCase,
      useFactory: (
        userRepository: IUserRepository,
        passwordHasher: IPasswordHasher,
        jwtService: JwtService,
      ) => {
        return new LoginUserUseCase(
          userRepository,
          passwordHasher,
          jwtService,
        );
      },
      inject: ['IUserRepository', 'IPasswordHasher', JwtService],
    },
    {
      provide: GetCurrentUserUseCase,
      useFactory: (userRepository: IUserRepository) => {
        return new GetCurrentUserUseCase(userRepository);
      },
      inject: ['IUserRepository'],
    },
    // Strategy
    JwtStrategy,
  ],
  exports: [],
})
export class ProfileManagementModule {}
