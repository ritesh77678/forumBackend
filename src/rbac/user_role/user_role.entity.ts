import { Column, Entity, PrimaryGeneratedColumn } from "typeorm";

@Entity('user_roles')
export class UserRoles{

    @PrimaryGeneratedColumn()
    id: number;

    @Column()
    userId: number;

    @Column()
    roleId: number;
}