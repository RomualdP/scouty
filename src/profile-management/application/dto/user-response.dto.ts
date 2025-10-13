/**
 * DTO pour la réponse contenant les données d'un utilisateur
 * (sans le mot de passe)
 */
export class UserResponseDto {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  fullName: string;
  createdAt: Date;

  constructor(
    id: string,
    email: string,
    firstName: string,
    lastName: string,
    fullName: string,
    createdAt: Date,
  ) {
    this.id = id;
    this.email = email;
    this.firstName = firstName;
    this.lastName = lastName;
    this.fullName = fullName;
    this.createdAt = createdAt;
  }
}
