import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn, ManyToOne, OneToMany, JoinColumn } from "typeorm";
import { User } from "../user/user.entity";
import { Category } from "../category/category.entity";
import { Post } from "../post/post.entity";

@Entity('topics')
export class Topic {
    @PrimaryGeneratedColumn('uuid')
    id: string;

    @Column()
    title: string;

    @Column({ type: 'text' })
    content: string;

    reply: User

    @Column({ default: 0 })
    viewCount: number;

    // Author relation
    @Column()
    authorId: string;

    @ManyToOne(() => User, (user) => user.topics)
    @JoinColumn({ name: 'authorId' })
    author: User;

    // Category relation
    @Column()
    categoryId: string;

    @ManyToOne(() => Category, (category) => category.topics)
    @JoinColumn({ name: 'categoryId' })
    category: Category;

    @CreateDateColumn()
    createdAt: Date;

    @UpdateDateColumn()
    updatedAt: Date;

    // Relations
    @OneToMany(() => Post, (post) => post.topic)
    posts: Post[];
}
