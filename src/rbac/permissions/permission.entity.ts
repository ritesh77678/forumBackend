import { Column, Entity, ManyToMany, PrimaryGeneratedColumn } from "typeorm";
import { Roles } from "../roles/roles.entity";
@Entity('permissions')
export class Permission{
    @PrimaryGeneratedColumn()
    id: number;

    @Column( {unique: true})
    name: String;



    @Column({nullable: true})
    description: string;


    @ManyToMany(() => Roles, (r)=> r.permissions)
    roles: Roles[]



}