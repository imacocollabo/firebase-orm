import { _getDocumentReference } from './Repository';

export {
    AfterLoad,
    AfterSave,
    ArrayReference,
    BeforeSave,
    ClassType,
    Column,
    ColumOption,
    CreateDateColumn,
    DateOption,
    FirebaseEntity,
    ManyToOne,
    NestedFirebaseEntity,
    OneToMany,
    OneToOne,
    PrimaryColumn,
    RelationOption,
    UpdateDateColumn,
} from './Entity';
export { RecordNotFoundError } from './Error';
export {
    addDBToPool,
    Fetcher,
    FetchOption,
    getCurrentDB,
    getRepository,
    Repository,
    runTransaction,
    TransactionManager,
    use,
} from './Repository';
export {
    FirebaseEntityDeserializer,
    FirebaseEntitySerializer,
} from './Serializer';

export const PureReference = _getDocumentReference;
