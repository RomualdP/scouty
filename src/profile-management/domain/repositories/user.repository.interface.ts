import { User } from '../models/user.model';

/**
 * Token d'injection pour le UserRepository
 */
export const USER_REPOSITORY = 'USER_REPOSITORY';

/**
 * User Repository Interface (Domain)
 * Contrat pour la persistance des utilisateurs
 */
export interface IUserRepository {
  /**
   * Créer un nouvel utilisateur
   */
  create(user: User): Promise<User>;

  /**
   * Trouver un utilisateur par ID
   */
  findById(id: string): Promise<User | null>;

  /**
   * Trouver un utilisateur par email
   */
  findByEmail(email: string): Promise<User | null>;

  /**
   * Vérifier si un email existe déjà
   */
  existsByEmail(email: string): Promise<boolean>;

  /**
   * Mettre à jour un utilisateur
   */
  update(user: User): Promise<User>;

  /**
   * Supprimer un utilisateur
   */
  delete(id: string): Promise<void>;
}
