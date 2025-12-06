import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn, ManyToOne, JoinColumn } from "typeorm";
import { User } from "../user/user.entity";
import { Topic } from "../topic/topic.entity";

@Entity('posts')
export class Post {
    @PrimaryGeneratedColumn('uuid')
    id: string;

    @Column({ type: 'text' })
    content: string;

    // Author relation
    @Column()
    authorId: string;

    @ManyToOne(() => User, (user) => user.posts)
    @JoinColumn({ name: 'authorId' })
    author: User;

    // Topic relation
    @Column()
    topicId: string;

    @ManyToOne(() => Topic, (topic) => topic.posts, { onDelete: 'CASCADE' })
    @JoinColumn({ name: 'topicId' })
    topic: Topic;

    @CreateDateColumn()
    createdAt: Date;

    @UpdateDateColumn()
    updatedAt: Date;
}
