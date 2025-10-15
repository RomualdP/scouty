import { IsString, IsNotEmpty, IsUrl } from 'class-validator';

/**
 * DTO pour la requête de parsing HTML
 */
export class ParseHTMLRequestDto {
  @IsString()
  @IsNotEmpty()
  html: string;

  @IsString()
  @IsNotEmpty()
  @IsUrl()
  url: string;
}

/**
 * DTO pour la réponse de parsing HTML
 */
export class JobDataDto {
  title: string;
  company: string;
  location?: string;
  contractType?: string;
  salary?: string;
  description: string;
  requirements?: string[];
  skills?: string[];
  url: string;
}
