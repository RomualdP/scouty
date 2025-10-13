import { User } from './user.model';

describe('User Domain Model', () => {
  describe('create', () => {
    it('should create a valid user', () => {
      const user = User.create(
        '123e4567-e89b-12d3-a456-426614174000',
        'john.doe@example.com',
        'hashedPassword123',
        'John',
        'Doe',
      );

      expect(user.id).toBe('123e4567-e89b-12d3-a456-426614174000');
      expect(user.email).toBe('john.doe@example.com');
      expect(user.firstName).toBe('John');
      expect(user.lastName).toBe('Doe');
      expect(user.fullName).toBe('John Doe');
      expect(user.passwordHash).toBe('hashedPassword123');
      expect(user.createdAt).toBeInstanceOf(Date);
      expect(user.updatedAt).toBeInstanceOf(Date);
    });

    it('should normalize email to lowercase', () => {
      const user = User.create(
        '123',
        'John.Doe@EXAMPLE.COM',
        'hash',
        'John',
        'Doe',
      );

      expect(user.email).toBe('john.doe@example.com');
    });

    it('should trim whitespace from names', () => {
      const user = User.create(
        '123',
        'john@example.com',
        'hash',
        '  John  ',
        '  Doe  ',
      );

      expect(user.firstName).toBe('John');
      expect(user.lastName).toBe('Doe');
    });
  });

  describe('email validation', () => {
    it('should throw error for invalid email format', () => {
      expect(() => {
        User.create('123', 'invalid-email', 'hash', 'John', 'Doe');
      }).toThrow('Invalid email format');
    });

    it('should throw error for empty email', () => {
      expect(() => {
        User.create('123', '', 'hash', 'John', 'Doe');
      }).toThrow('Invalid email format');
    });

    it('should accept valid email formats', () => {
      const validEmails = [
        'test@example.com',
        'user.name@example.co.uk',
        'user+tag@example.com',
      ];

      validEmails.forEach((email) => {
        expect(() => {
          User.create('123', email, 'hash', 'John', 'Doe');
        }).not.toThrow();
      });
    });
  });

  describe('name validation', () => {
    it('should throw error for firstName too short', () => {
      expect(() => {
        User.create('123', 'john@example.com', 'hash', 'J', 'Doe');
      }).toThrow('firstName must be at least 2 characters long');
    });

    it('should throw error for lastName too short', () => {
      expect(() => {
        User.create('123', 'john@example.com', 'hash', 'John', 'D');
      }).toThrow('lastName must be at least 2 characters long');
    });

    it('should throw error for firstName too long', () => {
      const longName = 'a'.repeat(51);
      expect(() => {
        User.create('123', 'john@example.com', 'hash', longName, 'Doe');
      }).toThrow('firstName must be at most 50 characters long');
    });

    it('should throw error for lastName too long', () => {
      const longName = 'a'.repeat(51);
      expect(() => {
        User.create('123', 'john@example.com', 'hash', 'John', longName);
      }).toThrow('lastName must be at most 50 characters long');
    });

    it('should accept valid names', () => {
      expect(() => {
        User.create('123', 'john@example.com', 'hash', 'John', 'Doe');
      }).not.toThrow();
    });
  });

  describe('isNewUser', () => {
    it('should return true for recently created user', () => {
      const user = User.create(
        '123',
        'john@example.com',
        'hash',
        'John',
        'Doe',
      );

      expect(user.isNewUser()).toBe(true);
    });

    it('should return false for user created more than 24h ago', () => {
      const twoDaysAgo = new Date();
      twoDaysAgo.setDate(twoDaysAgo.getDate() - 2);

      const user = new User(
        '123',
        'john@example.com',
        'hash',
        'John',
        'Doe',
        twoDaysAgo,
        twoDaysAgo,
      );

      expect(user.isNewUser()).toBe(false);
    });
  });

  describe('fullName', () => {
    it('should return full name combining first and last name', () => {
      const user = User.create(
        '123',
        'john@example.com',
        'hash',
        'John',
        'Doe',
      );

      expect(user.fullName).toBe('John Doe');
    });
  });
});
