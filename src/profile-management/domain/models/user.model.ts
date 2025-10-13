/**
 * User Domain Model
 * Représente un utilisateur de Scouty
 */
export class User {
  private readonly _id: string;
  private readonly _email: string;
  private readonly _passwordHash: string;
  private readonly _firstName: string;
  private readonly _lastName: string;
  private readonly _createdAt: Date;
  private readonly _updatedAt: Date;

  constructor(
    id: string,
    email: string,
    passwordHash: string,
    firstName: string,
    lastName: string,
    createdAt: Date,
    updatedAt: Date,
  ) {
    this.validateEmail(email);
    this.validateName(firstName, 'firstName');
    this.validateName(lastName, 'lastName');

    this._id = id;
    this._email = email.toLowerCase().trim();
    this._passwordHash = passwordHash;
    this._firstName = firstName.trim();
    this._lastName = lastName.trim();
    this._createdAt = createdAt;
    this._updatedAt = updatedAt;
  }

  /**
   * Factory method pour créer un nouvel utilisateur
   */
  static create(
    id: string,
    email: string,
    passwordHash: string,
    firstName: string,
    lastName: string,
  ): User {
    const now = new Date();
    return new User(id, email, passwordHash, firstName, lastName, now, now);
  }

  /**
   * Validation de l'email
   */
  private validateEmail(email: string): void {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email || !emailRegex.test(email)) {
      throw new Error('Invalid email format');
    }
  }

  /**
   * Validation des noms
   */
  private validateName(name: string, field: string): void {
    if (!name || name.trim().length < 2) {
      throw new Error(`${field} must be at least 2 characters long`);
    }
    if (name.trim().length > 50) {
      throw new Error(`${field} must be at most 50 characters long`);
    }
  }

  // Getters
  get id(): string {
    return this._id;
  }

  get email(): string {
    return this._email;
  }

  get passwordHash(): string {
    return this._passwordHash;
  }

  get firstName(): string {
    return this._firstName;
  }

  get lastName(): string {
    return this._lastName;
  }

  get fullName(): string {
    return `${this._firstName} ${this._lastName}`;
  }

  get createdAt(): Date {
    return this._createdAt;
  }

  get updatedAt(): Date {
    return this._updatedAt;
  }

  /**
   * Vérifier si l'utilisateur est récemment créé (moins de 24h)
   */
  isNewUser(): boolean {
    const oneDayAgo = new Date();
    oneDayAgo.setDate(oneDayAgo.getDate() - 1);
    return this._createdAt > oneDayAgo;
  }
}
