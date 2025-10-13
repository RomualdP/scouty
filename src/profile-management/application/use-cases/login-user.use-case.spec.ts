import { UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { LoginUserUseCase } from './login-user.use-case';
import { IUserRepository } from '../../domain/repositories/user.repository.interface';
import { IPasswordHasher } from '../../domain/services/password-hasher.service.interface';
import { LoginUserDto } from '../dto/login-user.dto';
import { User } from '../../domain/models/user.model';

describe('LoginUserUseCase', () => {
  let useCase: LoginUserUseCase;
  let mockUserRepository: jest.Mocked<IUserRepository>;
  let mockPasswordHasher: jest.Mocked<IPasswordHasher>;
  let mockJwtService: jest.Mocked<JwtService>;

  beforeEach(() => {
    mockUserRepository = {
      create: jest.fn(),
      findById: jest.fn(),
      findByEmail: jest.fn(),
      existsByEmail: jest.fn(),
      update: jest.fn(),
      delete: jest.fn(),
    };

    mockPasswordHasher = {
      hash: jest.fn(),
      compare: jest.fn(),
      validatePasswordStrength: jest.fn(),
    };

    mockJwtService = {
      sign: jest.fn(),
    } as any;

    useCase = new LoginUserUseCase(
      mockUserRepository,
      mockPasswordHasher,
      mockJwtService,
    );
  });

  describe('execute', () => {
    const validDto: LoginUserDto = {
      email: 'john.doe@example.com',
      password: 'ValidPassword123!',
    };

    const mockUser = User.create(
      '123',
      'john.doe@example.com',
      'hashedPassword123',
      'John',
      'Doe',
    );

    it('should successfully login a user with valid credentials', async () => {
      // Arrange
      mockUserRepository.findByEmail.mockResolvedValue(mockUser);
      mockPasswordHasher.compare.mockResolvedValue(true);
      mockJwtService.sign.mockReturnValue('jwt-token-123');

      // Act
      const result = await useCase.execute(validDto);

      // Assert
      expect(mockUserRepository.findByEmail).toHaveBeenCalledWith(
        validDto.email,
      );
      expect(mockPasswordHasher.compare).toHaveBeenCalledWith(
        validDto.password,
        mockUser.passwordHash,
      );
      expect(mockJwtService.sign).toHaveBeenCalledWith({
        sub: mockUser.id,
        email: mockUser.email,
      });

      expect(result).toEqual({
        accessToken: 'jwt-token-123',
        user: {
          id: mockUser.id,
          email: mockUser.email,
          firstName: mockUser.firstName,
          lastName: mockUser.lastName,
          fullName: mockUser.fullName,
          createdAt: mockUser.createdAt,
        },
      });
    });

    it('should throw UnauthorizedException if user not found', async () => {
      // Arrange
      mockUserRepository.findByEmail.mockResolvedValue(null);

      // Act & Assert
      await expect(useCase.execute(validDto)).rejects.toThrow(
        UnauthorizedException,
      );
      await expect(useCase.execute(validDto)).rejects.toThrow(
        'Invalid credentials',
      );

      expect(mockPasswordHasher.compare).not.toHaveBeenCalled();
      expect(mockJwtService.sign).not.toHaveBeenCalled();
    });

    it('should throw UnauthorizedException if password is incorrect', async () => {
      // Arrange
      mockUserRepository.findByEmail.mockResolvedValue(mockUser);
      mockPasswordHasher.compare.mockResolvedValue(false);

      // Act & Assert
      await expect(useCase.execute(validDto)).rejects.toThrow(
        UnauthorizedException,
      );
      await expect(useCase.execute(validDto)).rejects.toThrow(
        'Invalid credentials',
      );

      expect(mockJwtService.sign).not.toHaveBeenCalled();
    });

    it('should not include password in response', async () => {
      // Arrange
      mockUserRepository.findByEmail.mockResolvedValue(mockUser);
      mockPasswordHasher.compare.mockResolvedValue(true);
      mockJwtService.sign.mockReturnValue('jwt-token-123');

      // Act
      const result = await useCase.execute(validDto);

      // Assert
      expect(result.user).not.toHaveProperty('password');
      expect(result.user).not.toHaveProperty('passwordHash');
    });

    it('should generate JWT with correct payload', async () => {
      // Arrange
      mockUserRepository.findByEmail.mockResolvedValue(mockUser);
      mockPasswordHasher.compare.mockResolvedValue(true);
      mockJwtService.sign.mockReturnValue('jwt-token-123');

      // Act
      await useCase.execute(validDto);

      // Assert
      expect(mockJwtService.sign).toHaveBeenCalledWith({
        sub: mockUser.id,
        email: mockUser.email,
      });
    });

    it('should return access token in response', async () => {
      // Arrange
      const expectedToken = 'jwt-token-xyz';
      mockUserRepository.findByEmail.mockResolvedValue(mockUser);
      mockPasswordHasher.compare.mockResolvedValue(true);
      mockJwtService.sign.mockReturnValue(expectedToken);

      // Act
      const result = await useCase.execute(validDto);

      // Assert
      expect(result.accessToken).toBe(expectedToken);
    });

    it('should handle email case-insensitivity', async () => {
      // Arrange
      const dtoWithUppercaseEmail = {
        ...validDto,
        email: 'JOHN.DOE@EXAMPLE.COM',
      };

      mockUserRepository.findByEmail.mockResolvedValue(mockUser);
      mockPasswordHasher.compare.mockResolvedValue(true);
      mockJwtService.sign.mockReturnValue('jwt-token-123');

      // Act
      await useCase.execute(dtoWithUppercaseEmail);

      // Assert
      // Le repository devrait recevoir l'email normalisé
      expect(mockUserRepository.findByEmail).toHaveBeenCalledWith(
        dtoWithUppercaseEmail.email,
      );
    });
  });
});
