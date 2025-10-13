/**
 * Password Hasher Service Interface (Domain)
 * Service pour le hashing et la vérification des mots de passe
 */
export interface IPasswordHasher {
  /**
   * Hasher un mot de passe en clair
   */
  hash(password: string): Promise<string>;

  /**
   * Comparer un mot de passe en clair avec un hash
   */
  compare(password: string, hash: string): Promise<boolean>;

  /**
   * Valider la force d'un mot de passe
   */
  validatePasswordStrength(password: string): void;
}
