import { Column, Entity, ManyToMany, PrimaryGeneratedColumn } from "typeorm";
import { Permission } from "../permissions/permission.entity";
@Entity('roles')
export class Roles{
    @PrimaryGeneratedColumn()
    id: number;

    @Column({unique: true})
    name: string;

    @Column({nullable: true})
    description: string;


    @ManyToMany(()=> Permission, (p) => p.roles )
    permissions: Permissions[];



}
