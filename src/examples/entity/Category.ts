import { Column, PrimaryColumn, FirebaseEntity, } from '../../Entity';

@FirebaseEntity('categories')
export class Category {
    @PrimaryColumn()
    id: string;

    @Column()
    name: string;
}
