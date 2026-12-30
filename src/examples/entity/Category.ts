import { Column, FirebaseEntity, PrimaryColumn } from '../../Entity';

@FirebaseEntity('categories')
export class Category {
    @PrimaryColumn()
    id: string;

    @Column()
    name: string;
}
