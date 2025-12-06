import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn, OneToMany } from "typeorm";
import { Topic } from "../topic/topic.entity";
import { Post } from "../post/post.entity";

@Entity('users')
export class User {
    @PrimaryGeneratedColumn('uuid')
    id: string;

    @Column({ unique: true })
    username: string;

    @Column({ unique: true })
    email: string;

    @Column({ select: false })
    password: string;

    @Column({ nullable: true })
    avatar: string;

    @Column({nullable: false, type: "enum", enum: ["admin", "member", "moderator", "guest"]})
    role: "admin" | "member" | "moderator" | "guest"

    @CreateDateColumn()
    createdAt: Date;

    @UpdateDateColumn()
    updatedAt: Date;

    // Relations
    @OneToMany(() => Topic, (topic) => topic.author)
    topics: Topic[];

    @OneToMany(() => Post, (post) => post.author)
    posts: Post[];

    topic: Topic
}
