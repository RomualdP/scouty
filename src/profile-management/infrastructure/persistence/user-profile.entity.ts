import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  OneToOne,
  JoinColumn,
  OneToMany,
} from 'typeorm';
import { UserEntity } from './user.entity';
import { ExperienceEntity } from './experience.entity';
import { SkillEntity } from './skill.entity';

/**
 * UserProfile Entity (TypeORM)
 * Profil utilisateur avec données LinkedIn
 */
@Entity('user_profiles')
export class UserProfileEntity {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ name: 'user_id', type: 'uuid' })
  userId: string;

  @Column({ name: 'linkedin_url', type: 'varchar', length: 500, nullable: true })
  linkedInUrl: string | null;

  @Column({ name: 'current_title', type: 'varchar', length: 255, nullable: true })
  currentTitle: string | null;

  @Column({ type: 'varchar', length: 255, nullable: true })
  location: string | null;

  @Column({ type: 'text', nullable: true })
  summary: string | null;

  @Column({ name: 'last_synced_at', type: 'timestamp', nullable: true })
  lastSyncedAt: Date | null;

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;

  @UpdateDateColumn({ name: 'updated_at' })
  updatedAt: Date;

  @OneToOne(() => UserEntity, (user) => user.profile)
  @JoinColumn({ name: 'user_id' })
  user: UserEntity;

  @OneToMany(() => ExperienceEntity, (experience) => experience.profile)
  experiences: ExperienceEntity[];

  @OneToMany(() => SkillEntity, (skill) => skill.profile)
  skills: SkillEntity[];
}
