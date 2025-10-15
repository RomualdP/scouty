import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  ManyToOne,
  JoinColumn,
} from 'typeorm';
import { UserProfileEntity } from './user-profile.entity';

/**
 * Skill Entity (TypeORM)
 * Compétence d'un utilisateur
 */
@Entity('skills')
export class SkillEntity {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ name: 'profile_id', type: 'uuid' })
  profileId: string;

  @Column({ type: 'varchar', length: 100 })
  name: string;

  @Column({ name: 'endorsement_count', type: 'int', nullable: true })
  endorsementCount: number | null;

  @Column({ name: 'is_manually_added', type: 'boolean', default: false })
  isManuallyAdded: boolean;

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;

  @UpdateDateColumn({ name: 'updated_at' })
  updatedAt: Date;

  @ManyToOne(() => UserProfileEntity, (profile) => profile.skills)
  @JoinColumn({ name: 'profile_id' })
  profile: UserProfileEntity;
}
