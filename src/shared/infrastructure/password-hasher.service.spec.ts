import { PasswordHasherService } from './password-hasher.service';

describe('PasswordHasherService', () => {
  let service: PasswordHasherService;

  beforeEach(() => {
    service = new PasswordHasherService();
  });

  describe('hash', () => {
    it('should hash a valid password', async () => {
      const password = 'ValidPassword123!';
      const hash = await service.hash(password);

      expect(hash).toBeDefined();
      expect(hash).not.toBe(password);
      expect(hash.length).toBeGreaterThan(20);
    });

    it('should generate different hashes for same password', async () => {
      const password = 'ValidPassword123!';
      const hash1 = await service.hash(password);
      const hash2 = await service.hash(password);

      expect(hash1).not.toBe(hash2);
    });
  });

  describe('compare', () => {
    it('should return true for matching password', async () => {
      const password = 'ValidPassword123!';
      const hash = await service.hash(password);

      const result = await service.compare(password, hash);

      expect(result).toBe(true);
    });

    it('should return false for non-matching password', async () => {
      const password = 'ValidPassword123!';
      const wrongPassword = 'WrongPassword123!';
      const hash = await service.hash(password);

      const result = await service.compare(wrongPassword, hash);

      expect(result).toBe(false);
    });
  });

  describe('validatePasswordStrength', () => {
    it('should accept a valid password', () => {
      expect(() => {
        service.validatePasswordStrength('ValidPassword123!');
      }).not.toThrow();
    });

    it('should throw error for password too short', () => {
      expect(() => {
        service.validatePasswordStrength('Short1!');
      }).toThrow('Password must be at least 8 characters long');
    });

    it('should throw error for password too long', () => {
      const longPassword = 'A'.repeat(129) + 'a1!';
      expect(() => {
        service.validatePasswordStrength(longPassword);
      }).toThrow('Password must be at most 128 characters long');
    });

    it('should throw error for password without lowercase letter', () => {
      expect(() => {
        service.validatePasswordStrength('PASSWORD123!');
      }).toThrow('Password must contain at least one lowercase letter');
    });

    it('should throw error for password without uppercase letter', () => {
      expect(() => {
        service.validatePasswordStrength('password123!');
      }).toThrow('Password must contain at least one uppercase letter');
    });

    it('should throw error for password without number', () => {
      expect(() => {
        service.validatePasswordStrength('PasswordTest!');
      }).toThrow('Password must contain at least one number');
    });

    it('should throw error for password without special character', () => {
      expect(() => {
        service.validatePasswordStrength('Password123');
      }).toThrow('Password must contain at least one special character');
    });

    it('should accept password with various special characters', () => {
      const specialChars = '!@#$%^&*()_+-=[]{};\':"|,.<>/?';

      specialChars.split('').forEach((char) => {
        expect(() => {
          service.validatePasswordStrength(`Password123${char}`);
        }).not.toThrow();
      });
    });
  });
});
