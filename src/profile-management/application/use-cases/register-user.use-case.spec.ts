import { ConflictException } from '@nestjs/common';
import { RegisterUserUseCase } from './register-user.use-case';
import { IUserRepository } from '../../domain/repositories/user.repository.interface';
import { IPasswordHasher } from '../../domain/services/password-hasher.service.interface';
import { RegisterUserDto } from '../dto/register-user.dto';
import { User } from '../../domain/models/user.model';

describe('RegisterUserUseCase', () => {
  let useCase: RegisterUserUseCase;
  let mockUserRepository: jest.Mocked<IUserRepository>;
  let mockPasswordHasher: jest.Mocked<IPasswordHasher>;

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

    useCase = new RegisterUserUseCase(mockUserRepository, mockPasswordHasher);
  });

  describe('execute', () => {
    const validDto: RegisterUserDto = {
      email: 'john.doe@example.com',
      password: 'ValidPassword123!',
      firstName: 'John',
      lastName: 'Doe',
    };

    it('should successfully register a new user', async () => {
      // Arrange
      mockUserRepository.existsByEmail.mockResolvedValue(false);
      mockPasswordHasher.hash.mockResolvedValue('hashedPassword123');

      const createdUser = User.create(
        '123',
        validDto.email,
        'hashedPassword123',
        validDto.firstName,
        validDto.lastName,
      );
      mockUserRepository.create.mockResolvedValue(createdUser);

      // Act
      const result = await useCase.execute(validDto);

      // Assert
      expect(mockUserRepository.existsByEmail).toHaveBeenCalledWith(
        validDto.email,
      );
      expect(mockPasswordHasher.hash).toHaveBeenCalledWith(validDto.password);
      expect(mockUserRepository.create).toHaveBeenCalled();

      expect(result).toEqual({
        id: createdUser.id,
        email: createdUser.email,
        firstName: createdUser.firstName,
        lastName: createdUser.lastName,
        fullName: createdUser.fullName,
        createdAt: createdUser.createdAt,
      });
    });

    it('should throw ConflictException if email already exists', async () => {
      // Arrange
      mockUserRepository.existsByEmail.mockResolvedValue(true);

      // Act & Assert
      await expect(useCase.execute(validDto)).rejects.toThrow(
        ConflictException,
      );
      await expect(useCase.execute(validDto)).rejects.toThrow(
        'Email already exists',
      );

      expect(mockPasswordHasher.hash).not.toHaveBeenCalled();
      expect(mockUserRepository.create).not.toHaveBeenCalled();
    });

    it('should hash the password before creating user', async () => {
      // Arrange
      mockUserRepository.existsByEmail.mockResolvedValue(false);
      mockPasswordHasher.hash.mockResolvedValue('hashedPassword123');

      const createdUser = User.create(
        '123',
        validDto.email,
        'hashedPassword123',
        validDto.firstName,
        validDto.lastName,
      );
      mockUserRepository.create.mockResolvedValue(createdUser);

      // Act
      await useCase.execute(validDto);

      // Assert
      expect(mockPasswordHasher.hash).toHaveBeenCalledWith(validDto.password);

      const createCall = mockUserRepository.create.mock.calls[0][0];
      expect(createCall.passwordHash).toBe('hashedPassword123');
      expect(createCall.passwordHash).not.toBe(validDto.password);
    });

    it('should not include password in response', async () => {
      // Arrange
      mockUserRepository.existsByEmail.mockResolvedValue(false);
      mockPasswordHasher.hash.mockResolvedValue('hashedPassword123');

      const createdUser = User.create(
        '123',
        validDto.email,
        'hashedPassword123',
        validDto.firstName,
        validDto.lastName,
      );
      mockUserRepository.create.mockResolvedValue(createdUser);

      // Act
      const result = await useCase.execute(validDto);

      // Assert
      expect(result).not.toHaveProperty('password');
      expect(result).not.toHaveProperty('passwordHash');
    });

    it('should normalize email to lowercase', async () => {
      // Arrange
      const dtoWithUppercaseEmail = {
        ...validDto,
        email: 'JOHN.DOE@EXAMPLE.COM',
      };

      mockUserRepository.existsByEmail.mockResolvedValue(false);
      mockPasswordHasher.hash.mockResolvedValue('hashedPassword123');

      const createdUser = User.create(
        '123',
        'john.doe@example.com',
        'hashedPassword123',
        validDto.firstName,
        validDto.lastName,
      );
      mockUserRepository.create.mockResolvedValue(createdUser);

      // Act
      const result = await useCase.execute(dtoWithUppercaseEmail);

      // Assert
      expect(result.email).toBe('john.doe@example.com');
    });
  });
});
