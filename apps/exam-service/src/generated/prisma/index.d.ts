
/**
 * Client
**/

import * as runtime from './runtime/library.js';
import $Types = runtime.Types // general types
import $Public = runtime.Types.Public
import $Utils = runtime.Types.Utils
import $Extensions = runtime.Types.Extensions
import $Result = runtime.Types.Result

export type PrismaPromise<T> = $Public.PrismaPromise<T>


/**
 * Model Exam
 * 
 */
export type Exam = $Result.DefaultSelection<Prisma.$ExamPayload>
/**
 * Model ExamCentre
 * 
 */
export type ExamCentre = $Result.DefaultSelection<Prisma.$ExamCentrePayload>
/**
 * Model SeatAllocation
 * 
 */
export type SeatAllocation = $Result.DefaultSelection<Prisma.$SeatAllocationPayload>
/**
 * Model AdmitCard
 * 
 */
export type AdmitCard = $Result.DefaultSelection<Prisma.$AdmitCardPayload>
/**
 * Model AnswerSheet
 * 
 */
export type AnswerSheet = $Result.DefaultSelection<Prisma.$AnswerSheetPayload>
/**
 * Model OutboxEvent
 * 
 */
export type OutboxEvent = $Result.DefaultSelection<Prisma.$OutboxEventPayload>

/**
 * Enums
 */
export namespace $Enums {
  export const SeatAllocationStatus: {
  ALLOCATED: 'ALLOCATED',
  CANCELLED: 'CANCELLED'
};

export type SeatAllocationStatus = (typeof SeatAllocationStatus)[keyof typeof SeatAllocationStatus]


export const AnswerSheetStatus: {
  UPLOADED: 'UPLOADED',
  SCORING: 'SCORING',
  SCORED: 'SCORED',
  FAILED: 'FAILED'
};

export type AnswerSheetStatus = (typeof AnswerSheetStatus)[keyof typeof AnswerSheetStatus]


export const OutboxStatus: {
  PENDING: 'PENDING',
  PROCESSED: 'PROCESSED',
  FAILED: 'FAILED'
};

export type OutboxStatus = (typeof OutboxStatus)[keyof typeof OutboxStatus]

}

export type SeatAllocationStatus = $Enums.SeatAllocationStatus

export const SeatAllocationStatus: typeof $Enums.SeatAllocationStatus

export type AnswerSheetStatus = $Enums.AnswerSheetStatus

export const AnswerSheetStatus: typeof $Enums.AnswerSheetStatus

export type OutboxStatus = $Enums.OutboxStatus

export const OutboxStatus: typeof $Enums.OutboxStatus

/**
 * ##  Prisma Client ʲˢ
 *
 * Type-safe database client for TypeScript & Node.js
 * @example
 * ```
 * const prisma = new PrismaClient()
 * // Fetch zero or more Exams
 * const exams = await prisma.exam.findMany()
 * ```
 *
 *
 * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client).
 */
export class PrismaClient<
  ClientOptions extends Prisma.PrismaClientOptions = Prisma.PrismaClientOptions,
  U = 'log' extends keyof ClientOptions ? ClientOptions['log'] extends Array<Prisma.LogLevel | Prisma.LogDefinition> ? Prisma.GetEvents<ClientOptions['log']> : never : never,
  ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs
> {
  [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['other'] }

    /**
   * ##  Prisma Client ʲˢ
   *
   * Type-safe database client for TypeScript & Node.js
   * @example
   * ```
   * const prisma = new PrismaClient()
   * // Fetch zero or more Exams
   * const exams = await prisma.exam.findMany()
   * ```
   *
   *
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client).
   */

  constructor(optionsArg ?: Prisma.Subset<ClientOptions, Prisma.PrismaClientOptions>);
  $on<V extends U>(eventType: V, callback: (event: V extends 'query' ? Prisma.QueryEvent : Prisma.LogEvent) => void): void;

  /**
   * Connect with the database
   */
  $connect(): $Utils.JsPromise<void>;

  /**
   * Disconnect from the database
   */
  $disconnect(): $Utils.JsPromise<void>;

  /**
   * Add a middleware
   * @deprecated since 4.16.0. For new code, prefer client extensions instead.
   * @see https://pris.ly/d/extensions
   */
  $use(cb: Prisma.Middleware): void

/**
   * Executes a prepared raw query and returns the number of affected rows.
   * @example
   * ```
   * const result = await prisma.$executeRaw`UPDATE User SET cool = ${true} WHERE email = ${'user@email.com'};`
   * ```
   *
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/raw-database-access).
   */
  $executeRaw<T = unknown>(query: TemplateStringsArray | Prisma.Sql, ...values: any[]): Prisma.PrismaPromise<number>;

  /**
   * Executes a raw query and returns the number of affected rows.
   * Susceptible to SQL injections, see documentation.
   * @example
   * ```
   * const result = await prisma.$executeRawUnsafe('UPDATE User SET cool = $1 WHERE email = $2 ;', true, 'user@email.com')
   * ```
   *
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/raw-database-access).
   */
  $executeRawUnsafe<T = unknown>(query: string, ...values: any[]): Prisma.PrismaPromise<number>;

  /**
   * Performs a prepared raw query and returns the `SELECT` data.
   * @example
   * ```
   * const result = await prisma.$queryRaw`SELECT * FROM User WHERE id = ${1} OR email = ${'user@email.com'};`
   * ```
   *
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/raw-database-access).
   */
  $queryRaw<T = unknown>(query: TemplateStringsArray | Prisma.Sql, ...values: any[]): Prisma.PrismaPromise<T>;

  /**
   * Performs a raw query and returns the `SELECT` data.
   * Susceptible to SQL injections, see documentation.
   * @example
   * ```
   * const result = await prisma.$queryRawUnsafe('SELECT * FROM User WHERE id = $1 OR email = $2;', 1, 'user@email.com')
   * ```
   *
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/raw-database-access).
   */
  $queryRawUnsafe<T = unknown>(query: string, ...values: any[]): Prisma.PrismaPromise<T>;


  /**
   * Allows the running of a sequence of read/write operations that are guaranteed to either succeed or fail as a whole.
   * @example
   * ```
   * const [george, bob, alice] = await prisma.$transaction([
   *   prisma.user.create({ data: { name: 'George' } }),
   *   prisma.user.create({ data: { name: 'Bob' } }),
   *   prisma.user.create({ data: { name: 'Alice' } }),
   * ])
   * ```
   * 
   * Read more in our [docs](https://www.prisma.io/docs/concepts/components/prisma-client/transactions).
   */
  $transaction<P extends Prisma.PrismaPromise<any>[]>(arg: [...P], options?: { isolationLevel?: Prisma.TransactionIsolationLevel }): $Utils.JsPromise<runtime.Types.Utils.UnwrapTuple<P>>

  $transaction<R>(fn: (prisma: Omit<PrismaClient, runtime.ITXClientDenyList>) => $Utils.JsPromise<R>, options?: { maxWait?: number, timeout?: number, isolationLevel?: Prisma.TransactionIsolationLevel }): $Utils.JsPromise<R>


  $extends: $Extensions.ExtendsHook<"extends", Prisma.TypeMapCb, ExtArgs, $Utils.Call<Prisma.TypeMapCb, {
    extArgs: ExtArgs
  }>, ClientOptions>

      /**
   * `prisma.exam`: Exposes CRUD operations for the **Exam** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Exams
    * const exams = await prisma.exam.findMany()
    * ```
    */
  get exam(): Prisma.ExamDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.examCentre`: Exposes CRUD operations for the **ExamCentre** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more ExamCentres
    * const examCentres = await prisma.examCentre.findMany()
    * ```
    */
  get examCentre(): Prisma.ExamCentreDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.seatAllocation`: Exposes CRUD operations for the **SeatAllocation** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more SeatAllocations
    * const seatAllocations = await prisma.seatAllocation.findMany()
    * ```
    */
  get seatAllocation(): Prisma.SeatAllocationDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.admitCard`: Exposes CRUD operations for the **AdmitCard** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more AdmitCards
    * const admitCards = await prisma.admitCard.findMany()
    * ```
    */
  get admitCard(): Prisma.AdmitCardDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.answerSheet`: Exposes CRUD operations for the **AnswerSheet** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more AnswerSheets
    * const answerSheets = await prisma.answerSheet.findMany()
    * ```
    */
  get answerSheet(): Prisma.AnswerSheetDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.outboxEvent`: Exposes CRUD operations for the **OutboxEvent** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more OutboxEvents
    * const outboxEvents = await prisma.outboxEvent.findMany()
    * ```
    */
  get outboxEvent(): Prisma.OutboxEventDelegate<ExtArgs, ClientOptions>;
}

export namespace Prisma {
  export import DMMF = runtime.DMMF

  export type PrismaPromise<T> = $Public.PrismaPromise<T>

  /**
   * Validator
   */
  export import validator = runtime.Public.validator

  /**
   * Prisma Errors
   */
  export import PrismaClientKnownRequestError = runtime.PrismaClientKnownRequestError
  export import PrismaClientUnknownRequestError = runtime.PrismaClientUnknownRequestError
  export import PrismaClientRustPanicError = runtime.PrismaClientRustPanicError
  export import PrismaClientInitializationError = runtime.PrismaClientInitializationError
  export import PrismaClientValidationError = runtime.PrismaClientValidationError

  /**
   * Re-export of sql-template-tag
   */
  export import sql = runtime.sqltag
  export import empty = runtime.empty
  export import join = runtime.join
  export import raw = runtime.raw
  export import Sql = runtime.Sql



  /**
   * Decimal.js
   */
  export import Decimal = runtime.Decimal

  export type DecimalJsLike = runtime.DecimalJsLike

  /**
   * Metrics
   */
  export type Metrics = runtime.Metrics
  export type Metric<T> = runtime.Metric<T>
  export type MetricHistogram = runtime.MetricHistogram
  export type MetricHistogramBucket = runtime.MetricHistogramBucket

  /**
  * Extensions
  */
  export import Extension = $Extensions.UserArgs
  export import getExtensionContext = runtime.Extensions.getExtensionContext
  export import Args = $Public.Args
  export import Payload = $Public.Payload
  export import Result = $Public.Result
  export import Exact = $Public.Exact

  /**
   * Prisma Client JS version: 6.4.0
   * Query Engine version: a9055b89e58b4b5bfb59600785423b1db3d0e75d
   */
  export type PrismaVersion = {
    client: string
  }

  export const prismaVersion: PrismaVersion

  /**
   * Utility Types
   */


  export import JsonObject = runtime.JsonObject
  export import JsonArray = runtime.JsonArray
  export import JsonValue = runtime.JsonValue
  export import InputJsonObject = runtime.InputJsonObject
  export import InputJsonArray = runtime.InputJsonArray
  export import InputJsonValue = runtime.InputJsonValue

  /**
   * Types of the values used to represent different kinds of `null` values when working with JSON fields.
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  namespace NullTypes {
    /**
    * Type of `Prisma.DbNull`.
    *
    * You cannot use other instances of this class. Please use the `Prisma.DbNull` value.
    *
    * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
    */
    class DbNull {
      private DbNull: never
      private constructor()
    }

    /**
    * Type of `Prisma.JsonNull`.
    *
    * You cannot use other instances of this class. Please use the `Prisma.JsonNull` value.
    *
    * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
    */
    class JsonNull {
      private JsonNull: never
      private constructor()
    }

    /**
    * Type of `Prisma.AnyNull`.
    *
    * You cannot use other instances of this class. Please use the `Prisma.AnyNull` value.
    *
    * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
    */
    class AnyNull {
      private AnyNull: never
      private constructor()
    }
  }

  /**
   * Helper for filtering JSON entries that have `null` on the database (empty on the db)
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  export const DbNull: NullTypes.DbNull

  /**
   * Helper for filtering JSON entries that have JSON `null` values (not empty on the db)
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  export const JsonNull: NullTypes.JsonNull

  /**
   * Helper for filtering JSON entries that are `Prisma.DbNull` or `Prisma.JsonNull`
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  export const AnyNull: NullTypes.AnyNull

  type SelectAndInclude = {
    select: any
    include: any
  }

  type SelectAndOmit = {
    select: any
    omit: any
  }

  /**
   * Get the type of the value, that the Promise holds.
   */
  export type PromiseType<T extends PromiseLike<any>> = T extends PromiseLike<infer U> ? U : T;

  /**
   * Get the return type of a function which returns a Promise.
   */
  export type PromiseReturnType<T extends (...args: any) => $Utils.JsPromise<any>> = PromiseType<ReturnType<T>>

  /**
   * From T, pick a set of properties whose keys are in the union K
   */
  type Prisma__Pick<T, K extends keyof T> = {
      [P in K]: T[P];
  };


  export type Enumerable<T> = T | Array<T>;

  export type RequiredKeys<T> = {
    [K in keyof T]-?: {} extends Prisma__Pick<T, K> ? never : K
  }[keyof T]

  export type TruthyKeys<T> = keyof {
    [K in keyof T as T[K] extends false | undefined | null ? never : K]: K
  }

  export type TrueKeys<T> = TruthyKeys<Prisma__Pick<T, RequiredKeys<T>>>

  /**
   * Subset
   * @desc From `T` pick properties that exist in `U`. Simple version of Intersection
   */
  export type Subset<T, U> = {
    [key in keyof T]: key extends keyof U ? T[key] : never;
  };

  /**
   * SelectSubset
   * @desc From `T` pick properties that exist in `U`. Simple version of Intersection.
   * Additionally, it validates, if both select and include are present. If the case, it errors.
   */
  export type SelectSubset<T, U> = {
    [key in keyof T]: key extends keyof U ? T[key] : never
  } &
    (T extends SelectAndInclude
      ? 'Please either choose `select` or `include`.'
      : T extends SelectAndOmit
        ? 'Please either choose `select` or `omit`.'
        : {})

  /**
   * Subset + Intersection
   * @desc From `T` pick properties that exist in `U` and intersect `K`
   */
  export type SubsetIntersection<T, U, K> = {
    [key in keyof T]: key extends keyof U ? T[key] : never
  } &
    K

  type Without<T, U> = { [P in Exclude<keyof T, keyof U>]?: never };

  /**
   * XOR is needed to have a real mutually exclusive union type
   * https://stackoverflow.com/questions/42123407/does-typescript-support-mutually-exclusive-types
   */
  type XOR<T, U> =
    T extends object ?
    U extends object ?
      (Without<T, U> & U) | (Without<U, T> & T)
    : U : T


  /**
   * Is T a Record?
   */
  type IsObject<T extends any> = T extends Array<any>
  ? False
  : T extends Date
  ? False
  : T extends Uint8Array
  ? False
  : T extends BigInt
  ? False
  : T extends object
  ? True
  : False


  /**
   * If it's T[], return T
   */
  export type UnEnumerate<T extends unknown> = T extends Array<infer U> ? U : T

  /**
   * From ts-toolbelt
   */

  type __Either<O extends object, K extends Key> = Omit<O, K> &
    {
      // Merge all but K
      [P in K]: Prisma__Pick<O, P & keyof O> // With K possibilities
    }[K]

  type EitherStrict<O extends object, K extends Key> = Strict<__Either<O, K>>

  type EitherLoose<O extends object, K extends Key> = ComputeRaw<__Either<O, K>>

  type _Either<
    O extends object,
    K extends Key,
    strict extends Boolean
  > = {
    1: EitherStrict<O, K>
    0: EitherLoose<O, K>
  }[strict]

  type Either<
    O extends object,
    K extends Key,
    strict extends Boolean = 1
  > = O extends unknown ? _Either<O, K, strict> : never

  export type Union = any

  type PatchUndefined<O extends object, O1 extends object> = {
    [K in keyof O]: O[K] extends undefined ? At<O1, K> : O[K]
  } & {}

  /** Helper Types for "Merge" **/
  export type IntersectOf<U extends Union> = (
    U extends unknown ? (k: U) => void : never
  ) extends (k: infer I) => void
    ? I
    : never

  export type Overwrite<O extends object, O1 extends object> = {
      [K in keyof O]: K extends keyof O1 ? O1[K] : O[K];
  } & {};

  type _Merge<U extends object> = IntersectOf<Overwrite<U, {
      [K in keyof U]-?: At<U, K>;
  }>>;

  type Key = string | number | symbol;
  type AtBasic<O extends object, K extends Key> = K extends keyof O ? O[K] : never;
  type AtStrict<O extends object, K extends Key> = O[K & keyof O];
  type AtLoose<O extends object, K extends Key> = O extends unknown ? AtStrict<O, K> : never;
  export type At<O extends object, K extends Key, strict extends Boolean = 1> = {
      1: AtStrict<O, K>;
      0: AtLoose<O, K>;
  }[strict];

  export type ComputeRaw<A extends any> = A extends Function ? A : {
    [K in keyof A]: A[K];
  } & {};

  export type OptionalFlat<O> = {
    [K in keyof O]?: O[K];
  } & {};

  type _Record<K extends keyof any, T> = {
    [P in K]: T;
  };

  // cause typescript not to expand types and preserve names
  type NoExpand<T> = T extends unknown ? T : never;

  // this type assumes the passed object is entirely optional
  type AtLeast<O extends object, K extends string> = NoExpand<
    O extends unknown
    ? | (K extends keyof O ? { [P in K]: O[P] } & O : O)
      | {[P in keyof O as P extends K ? K : never]-?: O[P]} & O
    : never>;

  type _Strict<U, _U = U> = U extends unknown ? U & OptionalFlat<_Record<Exclude<Keys<_U>, keyof U>, never>> : never;

  export type Strict<U extends object> = ComputeRaw<_Strict<U>>;
  /** End Helper Types for "Merge" **/

  export type Merge<U extends object> = ComputeRaw<_Merge<Strict<U>>>;

  /**
  A [[Boolean]]
  */
  export type Boolean = True | False

  // /**
  // 1
  // */
  export type True = 1

  /**
  0
  */
  export type False = 0

  export type Not<B extends Boolean> = {
    0: 1
    1: 0
  }[B]

  export type Extends<A1 extends any, A2 extends any> = [A1] extends [never]
    ? 0 // anything `never` is false
    : A1 extends A2
    ? 1
    : 0

  export type Has<U extends Union, U1 extends Union> = Not<
    Extends<Exclude<U1, U>, U1>
  >

  export type Or<B1 extends Boolean, B2 extends Boolean> = {
    0: {
      0: 0
      1: 1
    }
    1: {
      0: 1
      1: 1
    }
  }[B1][B2]

  export type Keys<U extends Union> = U extends unknown ? keyof U : never

  type Cast<A, B> = A extends B ? A : B;

  export const type: unique symbol;



  /**
   * Used by group by
   */

  export type GetScalarType<T, O> = O extends object ? {
    [P in keyof T]: P extends keyof O
      ? O[P]
      : never
  } : never

  type FieldPaths<
    T,
    U = Omit<T, '_avg' | '_sum' | '_count' | '_min' | '_max'>
  > = IsObject<T> extends True ? U : T

  type GetHavingFields<T> = {
    [K in keyof T]: Or<
      Or<Extends<'OR', K>, Extends<'AND', K>>,
      Extends<'NOT', K>
    > extends True
      ? // infer is only needed to not hit TS limit
        // based on the brilliant idea of Pierre-Antoine Mills
        // https://github.com/microsoft/TypeScript/issues/30188#issuecomment-478938437
        T[K] extends infer TK
        ? GetHavingFields<UnEnumerate<TK> extends object ? Merge<UnEnumerate<TK>> : never>
        : never
      : {} extends FieldPaths<T[K]>
      ? never
      : K
  }[keyof T]

  /**
   * Convert tuple to union
   */
  type _TupleToUnion<T> = T extends (infer E)[] ? E : never
  type TupleToUnion<K extends readonly any[]> = _TupleToUnion<K>
  type MaybeTupleToUnion<T> = T extends any[] ? TupleToUnion<T> : T

  /**
   * Like `Pick`, but additionally can also accept an array of keys
   */
  type PickEnumerable<T, K extends Enumerable<keyof T> | keyof T> = Prisma__Pick<T, MaybeTupleToUnion<K>>

  /**
   * Exclude all keys with underscores
   */
  type ExcludeUnderscoreKeys<T extends string> = T extends `_${string}` ? never : T


  export type FieldRef<Model, FieldType> = runtime.FieldRef<Model, FieldType>

  type FieldRefInputType<Model, FieldType> = Model extends never ? never : FieldRef<Model, FieldType>


  export const ModelName: {
    Exam: 'Exam',
    ExamCentre: 'ExamCentre',
    SeatAllocation: 'SeatAllocation',
    AdmitCard: 'AdmitCard',
    AnswerSheet: 'AnswerSheet',
    OutboxEvent: 'OutboxEvent'
  };

  export type ModelName = (typeof ModelName)[keyof typeof ModelName]


  export type Datasources = {
    db?: Datasource
  }

  interface TypeMapCb extends $Utils.Fn<{extArgs: $Extensions.InternalArgs, clientOptions: PrismaClientOptions }, $Utils.Record<string, any>> {
    returns: Prisma.TypeMap<this['params']['extArgs'], this['params']['clientOptions']>
  }

  export type TypeMap<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, ClientOptions = {}> = {
    meta: {
      modelProps: "exam" | "examCentre" | "seatAllocation" | "admitCard" | "answerSheet" | "outboxEvent"
      txIsolationLevel: Prisma.TransactionIsolationLevel
    }
    model: {
      Exam: {
        payload: Prisma.$ExamPayload<ExtArgs>
        fields: Prisma.ExamFieldRefs
        operations: {
          findUnique: {
            args: Prisma.ExamFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ExamPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.ExamFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ExamPayload>
          }
          findFirst: {
            args: Prisma.ExamFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ExamPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.ExamFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ExamPayload>
          }
          findMany: {
            args: Prisma.ExamFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ExamPayload>[]
          }
          create: {
            args: Prisma.ExamCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ExamPayload>
          }
          createMany: {
            args: Prisma.ExamCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.ExamCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ExamPayload>[]
          }
          delete: {
            args: Prisma.ExamDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ExamPayload>
          }
          update: {
            args: Prisma.ExamUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ExamPayload>
          }
          deleteMany: {
            args: Prisma.ExamDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.ExamUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.ExamUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ExamPayload>[]
          }
          upsert: {
            args: Prisma.ExamUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ExamPayload>
          }
          aggregate: {
            args: Prisma.ExamAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateExam>
          }
          groupBy: {
            args: Prisma.ExamGroupByArgs<ExtArgs>
            result: $Utils.Optional<ExamGroupByOutputType>[]
          }
          count: {
            args: Prisma.ExamCountArgs<ExtArgs>
            result: $Utils.Optional<ExamCountAggregateOutputType> | number
          }
        }
      }
      ExamCentre: {
        payload: Prisma.$ExamCentrePayload<ExtArgs>
        fields: Prisma.ExamCentreFieldRefs
        operations: {
          findUnique: {
            args: Prisma.ExamCentreFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ExamCentrePayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.ExamCentreFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ExamCentrePayload>
          }
          findFirst: {
            args: Prisma.ExamCentreFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ExamCentrePayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.ExamCentreFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ExamCentrePayload>
          }
          findMany: {
            args: Prisma.ExamCentreFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ExamCentrePayload>[]
          }
          create: {
            args: Prisma.ExamCentreCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ExamCentrePayload>
          }
          createMany: {
            args: Prisma.ExamCentreCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.ExamCentreCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ExamCentrePayload>[]
          }
          delete: {
            args: Prisma.ExamCentreDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ExamCentrePayload>
          }
          update: {
            args: Prisma.ExamCentreUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ExamCentrePayload>
          }
          deleteMany: {
            args: Prisma.ExamCentreDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.ExamCentreUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.ExamCentreUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ExamCentrePayload>[]
          }
          upsert: {
            args: Prisma.ExamCentreUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ExamCentrePayload>
          }
          aggregate: {
            args: Prisma.ExamCentreAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateExamCentre>
          }
          groupBy: {
            args: Prisma.ExamCentreGroupByArgs<ExtArgs>
            result: $Utils.Optional<ExamCentreGroupByOutputType>[]
          }
          count: {
            args: Prisma.ExamCentreCountArgs<ExtArgs>
            result: $Utils.Optional<ExamCentreCountAggregateOutputType> | number
          }
        }
      }
      SeatAllocation: {
        payload: Prisma.$SeatAllocationPayload<ExtArgs>
        fields: Prisma.SeatAllocationFieldRefs
        operations: {
          findUnique: {
            args: Prisma.SeatAllocationFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SeatAllocationPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.SeatAllocationFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SeatAllocationPayload>
          }
          findFirst: {
            args: Prisma.SeatAllocationFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SeatAllocationPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.SeatAllocationFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SeatAllocationPayload>
          }
          findMany: {
            args: Prisma.SeatAllocationFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SeatAllocationPayload>[]
          }
          create: {
            args: Prisma.SeatAllocationCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SeatAllocationPayload>
          }
          createMany: {
            args: Prisma.SeatAllocationCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.SeatAllocationCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SeatAllocationPayload>[]
          }
          delete: {
            args: Prisma.SeatAllocationDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SeatAllocationPayload>
          }
          update: {
            args: Prisma.SeatAllocationUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SeatAllocationPayload>
          }
          deleteMany: {
            args: Prisma.SeatAllocationDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.SeatAllocationUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.SeatAllocationUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SeatAllocationPayload>[]
          }
          upsert: {
            args: Prisma.SeatAllocationUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SeatAllocationPayload>
          }
          aggregate: {
            args: Prisma.SeatAllocationAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateSeatAllocation>
          }
          groupBy: {
            args: Prisma.SeatAllocationGroupByArgs<ExtArgs>
            result: $Utils.Optional<SeatAllocationGroupByOutputType>[]
          }
          count: {
            args: Prisma.SeatAllocationCountArgs<ExtArgs>
            result: $Utils.Optional<SeatAllocationCountAggregateOutputType> | number
          }
        }
      }
      AdmitCard: {
        payload: Prisma.$AdmitCardPayload<ExtArgs>
        fields: Prisma.AdmitCardFieldRefs
        operations: {
          findUnique: {
            args: Prisma.AdmitCardFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AdmitCardPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.AdmitCardFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AdmitCardPayload>
          }
          findFirst: {
            args: Prisma.AdmitCardFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AdmitCardPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.AdmitCardFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AdmitCardPayload>
          }
          findMany: {
            args: Prisma.AdmitCardFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AdmitCardPayload>[]
          }
          create: {
            args: Prisma.AdmitCardCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AdmitCardPayload>
          }
          createMany: {
            args: Prisma.AdmitCardCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.AdmitCardCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AdmitCardPayload>[]
          }
          delete: {
            args: Prisma.AdmitCardDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AdmitCardPayload>
          }
          update: {
            args: Prisma.AdmitCardUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AdmitCardPayload>
          }
          deleteMany: {
            args: Prisma.AdmitCardDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.AdmitCardUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.AdmitCardUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AdmitCardPayload>[]
          }
          upsert: {
            args: Prisma.AdmitCardUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AdmitCardPayload>
          }
          aggregate: {
            args: Prisma.AdmitCardAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateAdmitCard>
          }
          groupBy: {
            args: Prisma.AdmitCardGroupByArgs<ExtArgs>
            result: $Utils.Optional<AdmitCardGroupByOutputType>[]
          }
          count: {
            args: Prisma.AdmitCardCountArgs<ExtArgs>
            result: $Utils.Optional<AdmitCardCountAggregateOutputType> | number
          }
        }
      }
      AnswerSheet: {
        payload: Prisma.$AnswerSheetPayload<ExtArgs>
        fields: Prisma.AnswerSheetFieldRefs
        operations: {
          findUnique: {
            args: Prisma.AnswerSheetFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AnswerSheetPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.AnswerSheetFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AnswerSheetPayload>
          }
          findFirst: {
            args: Prisma.AnswerSheetFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AnswerSheetPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.AnswerSheetFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AnswerSheetPayload>
          }
          findMany: {
            args: Prisma.AnswerSheetFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AnswerSheetPayload>[]
          }
          create: {
            args: Prisma.AnswerSheetCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AnswerSheetPayload>
          }
          createMany: {
            args: Prisma.AnswerSheetCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.AnswerSheetCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AnswerSheetPayload>[]
          }
          delete: {
            args: Prisma.AnswerSheetDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AnswerSheetPayload>
          }
          update: {
            args: Prisma.AnswerSheetUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AnswerSheetPayload>
          }
          deleteMany: {
            args: Prisma.AnswerSheetDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.AnswerSheetUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.AnswerSheetUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AnswerSheetPayload>[]
          }
          upsert: {
            args: Prisma.AnswerSheetUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AnswerSheetPayload>
          }
          aggregate: {
            args: Prisma.AnswerSheetAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateAnswerSheet>
          }
          groupBy: {
            args: Prisma.AnswerSheetGroupByArgs<ExtArgs>
            result: $Utils.Optional<AnswerSheetGroupByOutputType>[]
          }
          count: {
            args: Prisma.AnswerSheetCountArgs<ExtArgs>
            result: $Utils.Optional<AnswerSheetCountAggregateOutputType> | number
          }
        }
      }
      OutboxEvent: {
        payload: Prisma.$OutboxEventPayload<ExtArgs>
        fields: Prisma.OutboxEventFieldRefs
        operations: {
          findUnique: {
            args: Prisma.OutboxEventFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OutboxEventPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.OutboxEventFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OutboxEventPayload>
          }
          findFirst: {
            args: Prisma.OutboxEventFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OutboxEventPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.OutboxEventFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OutboxEventPayload>
          }
          findMany: {
            args: Prisma.OutboxEventFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OutboxEventPayload>[]
          }
          create: {
            args: Prisma.OutboxEventCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OutboxEventPayload>
          }
          createMany: {
            args: Prisma.OutboxEventCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.OutboxEventCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OutboxEventPayload>[]
          }
          delete: {
            args: Prisma.OutboxEventDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OutboxEventPayload>
          }
          update: {
            args: Prisma.OutboxEventUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OutboxEventPayload>
          }
          deleteMany: {
            args: Prisma.OutboxEventDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.OutboxEventUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.OutboxEventUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OutboxEventPayload>[]
          }
          upsert: {
            args: Prisma.OutboxEventUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OutboxEventPayload>
          }
          aggregate: {
            args: Prisma.OutboxEventAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateOutboxEvent>
          }
          groupBy: {
            args: Prisma.OutboxEventGroupByArgs<ExtArgs>
            result: $Utils.Optional<OutboxEventGroupByOutputType>[]
          }
          count: {
            args: Prisma.OutboxEventCountArgs<ExtArgs>
            result: $Utils.Optional<OutboxEventCountAggregateOutputType> | number
          }
        }
      }
    }
  } & {
    other: {
      payload: any
      operations: {
        $executeRaw: {
          args: [query: TemplateStringsArray | Prisma.Sql, ...values: any[]],
          result: any
        }
        $executeRawUnsafe: {
          args: [query: string, ...values: any[]],
          result: any
        }
        $queryRaw: {
          args: [query: TemplateStringsArray | Prisma.Sql, ...values: any[]],
          result: any
        }
        $queryRawUnsafe: {
          args: [query: string, ...values: any[]],
          result: any
        }
      }
    }
  }
  export const defineExtension: $Extensions.ExtendsHook<"define", Prisma.TypeMapCb, $Extensions.DefaultArgs>
  export type DefaultPrismaClient = PrismaClient
  export type ErrorFormat = 'pretty' | 'colorless' | 'minimal'
  export interface PrismaClientOptions {
    /**
     * Overwrites the datasource url from your schema.prisma file
     */
    datasources?: Datasources
    /**
     * Overwrites the datasource url from your schema.prisma file
     */
    datasourceUrl?: string
    /**
     * @default "colorless"
     */
    errorFormat?: ErrorFormat
    /**
     * @example
     * ```
     * // Defaults to stdout
     * log: ['query', 'info', 'warn', 'error']
     * 
     * // Emit as events
     * log: [
     *   { emit: 'stdout', level: 'query' },
     *   { emit: 'stdout', level: 'info' },
     *   { emit: 'stdout', level: 'warn' }
     *   { emit: 'stdout', level: 'error' }
     * ]
     * ```
     * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/logging#the-log-option).
     */
    log?: (LogLevel | LogDefinition)[]
    /**
     * The default values for transactionOptions
     * maxWait ?= 2000
     * timeout ?= 5000
     */
    transactionOptions?: {
      maxWait?: number
      timeout?: number
      isolationLevel?: Prisma.TransactionIsolationLevel
    }
    /**
     * Global configuration for omitting model fields by default.
     * 
     * @example
     * ```
     * const prisma = new PrismaClient({
     *   omit: {
     *     user: {
     *       password: true
     *     }
     *   }
     * })
     * ```
     */
    omit?: Prisma.GlobalOmitConfig
  }
  export type GlobalOmitConfig = {
    exam?: ExamOmit
    examCentre?: ExamCentreOmit
    seatAllocation?: SeatAllocationOmit
    admitCard?: AdmitCardOmit
    answerSheet?: AnswerSheetOmit
    outboxEvent?: OutboxEventOmit
  }

  /* Types for Logging */
  export type LogLevel = 'info' | 'query' | 'warn' | 'error'
  export type LogDefinition = {
    level: LogLevel
    emit: 'stdout' | 'event'
  }

  export type GetLogType<T extends LogLevel | LogDefinition> = T extends LogDefinition ? T['emit'] extends 'event' ? T['level'] : never : never
  export type GetEvents<T extends any> = T extends Array<LogLevel | LogDefinition> ?
    GetLogType<T[0]> | GetLogType<T[1]> | GetLogType<T[2]> | GetLogType<T[3]>
    : never

  export type QueryEvent = {
    timestamp: Date
    query: string
    params: string
    duration: number
    target: string
  }

  export type LogEvent = {
    timestamp: Date
    message: string
    target: string
  }
  /* End Types for Logging */


  export type PrismaAction =
    | 'findUnique'
    | 'findUniqueOrThrow'
    | 'findMany'
    | 'findFirst'
    | 'findFirstOrThrow'
    | 'create'
    | 'createMany'
    | 'createManyAndReturn'
    | 'update'
    | 'updateMany'
    | 'updateManyAndReturn'
    | 'upsert'
    | 'delete'
    | 'deleteMany'
    | 'executeRaw'
    | 'queryRaw'
    | 'aggregate'
    | 'count'
    | 'runCommandRaw'
    | 'findRaw'
    | 'groupBy'

  /**
   * These options are being passed into the middleware as "params"
   */
  export type MiddlewareParams = {
    model?: ModelName
    action: PrismaAction
    args: any
    dataPath: string[]
    runInTransaction: boolean
  }

  /**
   * The `T` type makes sure, that the `return proceed` is not forgotten in the middleware implementation
   */
  export type Middleware<T = any> = (
    params: MiddlewareParams,
    next: (params: MiddlewareParams) => $Utils.JsPromise<T>,
  ) => $Utils.JsPromise<T>

  // tested in getLogLevel.test.ts
  export function getLogLevel(log: Array<LogLevel | LogDefinition>): LogLevel | undefined;

  /**
   * `PrismaClient` proxy available in interactive transactions.
   */
  export type TransactionClient = Omit<Prisma.DefaultPrismaClient, runtime.ITXClientDenyList>

  export type Datasource = {
    url?: string
  }

  /**
   * Count Types
   */


  /**
   * Count Type ExamCountOutputType
   */

  export type ExamCountOutputType = {
    centres: number
    seatAllocations: number
    answerSheets: number
  }

  export type ExamCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    centres?: boolean | ExamCountOutputTypeCountCentresArgs
    seatAllocations?: boolean | ExamCountOutputTypeCountSeatAllocationsArgs
    answerSheets?: boolean | ExamCountOutputTypeCountAnswerSheetsArgs
  }

  // Custom InputTypes
  /**
   * ExamCountOutputType without action
   */
  export type ExamCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ExamCountOutputType
     */
    select?: ExamCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * ExamCountOutputType without action
   */
  export type ExamCountOutputTypeCountCentresArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: ExamCentreWhereInput
  }

  /**
   * ExamCountOutputType without action
   */
  export type ExamCountOutputTypeCountSeatAllocationsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: SeatAllocationWhereInput
  }

  /**
   * ExamCountOutputType without action
   */
  export type ExamCountOutputTypeCountAnswerSheetsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: AnswerSheetWhereInput
  }


  /**
   * Count Type ExamCentreCountOutputType
   */

  export type ExamCentreCountOutputType = {
    seatAllocations: number
  }

  export type ExamCentreCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    seatAllocations?: boolean | ExamCentreCountOutputTypeCountSeatAllocationsArgs
  }

  // Custom InputTypes
  /**
   * ExamCentreCountOutputType without action
   */
  export type ExamCentreCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ExamCentreCountOutputType
     */
    select?: ExamCentreCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * ExamCentreCountOutputType without action
   */
  export type ExamCentreCountOutputTypeCountSeatAllocationsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: SeatAllocationWhereInput
  }


  /**
   * Models
   */

  /**
   * Model Exam
   */

  export type AggregateExam = {
    _count: ExamCountAggregateOutputType | null
    _avg: ExamAvgAggregateOutputType | null
    _sum: ExamSumAggregateOutputType | null
    _min: ExamMinAggregateOutputType | null
    _max: ExamMaxAggregateOutputType | null
  }

  export type ExamAvgAggregateOutputType = {
    totalSeats: number | null
  }

  export type ExamSumAggregateOutputType = {
    totalSeats: number | null
  }

  export type ExamMinAggregateOutputType = {
    id: string | null
    code: string | null
    name: string | null
    totalSeats: number | null
    registrationOpenAt: Date | null
    registrationCloseAt: Date | null
    resultPublishAt: Date | null
    createdAt: Date | null
  }

  export type ExamMaxAggregateOutputType = {
    id: string | null
    code: string | null
    name: string | null
    totalSeats: number | null
    registrationOpenAt: Date | null
    registrationCloseAt: Date | null
    resultPublishAt: Date | null
    createdAt: Date | null
  }

  export type ExamCountAggregateOutputType = {
    id: number
    code: number
    name: number
    totalSeats: number
    registrationOpenAt: number
    registrationCloseAt: number
    resultPublishAt: number
    createdAt: number
    _all: number
  }


  export type ExamAvgAggregateInputType = {
    totalSeats?: true
  }

  export type ExamSumAggregateInputType = {
    totalSeats?: true
  }

  export type ExamMinAggregateInputType = {
    id?: true
    code?: true
    name?: true
    totalSeats?: true
    registrationOpenAt?: true
    registrationCloseAt?: true
    resultPublishAt?: true
    createdAt?: true
  }

  export type ExamMaxAggregateInputType = {
    id?: true
    code?: true
    name?: true
    totalSeats?: true
    registrationOpenAt?: true
    registrationCloseAt?: true
    resultPublishAt?: true
    createdAt?: true
  }

  export type ExamCountAggregateInputType = {
    id?: true
    code?: true
    name?: true
    totalSeats?: true
    registrationOpenAt?: true
    registrationCloseAt?: true
    resultPublishAt?: true
    createdAt?: true
    _all?: true
  }

  export type ExamAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Exam to aggregate.
     */
    where?: ExamWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Exams to fetch.
     */
    orderBy?: ExamOrderByWithRelationInput | ExamOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: ExamWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Exams from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Exams.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Exams
    **/
    _count?: true | ExamCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: ExamAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: ExamSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: ExamMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: ExamMaxAggregateInputType
  }

  export type GetExamAggregateType<T extends ExamAggregateArgs> = {
        [P in keyof T & keyof AggregateExam]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateExam[P]>
      : GetScalarType<T[P], AggregateExam[P]>
  }




  export type ExamGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: ExamWhereInput
    orderBy?: ExamOrderByWithAggregationInput | ExamOrderByWithAggregationInput[]
    by: ExamScalarFieldEnum[] | ExamScalarFieldEnum
    having?: ExamScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: ExamCountAggregateInputType | true
    _avg?: ExamAvgAggregateInputType
    _sum?: ExamSumAggregateInputType
    _min?: ExamMinAggregateInputType
    _max?: ExamMaxAggregateInputType
  }

  export type ExamGroupByOutputType = {
    id: string
    code: string
    name: string
    totalSeats: number
    registrationOpenAt: Date
    registrationCloseAt: Date
    resultPublishAt: Date
    createdAt: Date
    _count: ExamCountAggregateOutputType | null
    _avg: ExamAvgAggregateOutputType | null
    _sum: ExamSumAggregateOutputType | null
    _min: ExamMinAggregateOutputType | null
    _max: ExamMaxAggregateOutputType | null
  }

  type GetExamGroupByPayload<T extends ExamGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<ExamGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof ExamGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], ExamGroupByOutputType[P]>
            : GetScalarType<T[P], ExamGroupByOutputType[P]>
        }
      >
    >


  export type ExamSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    code?: boolean
    name?: boolean
    totalSeats?: boolean
    registrationOpenAt?: boolean
    registrationCloseAt?: boolean
    resultPublishAt?: boolean
    createdAt?: boolean
    centres?: boolean | Exam$centresArgs<ExtArgs>
    seatAllocations?: boolean | Exam$seatAllocationsArgs<ExtArgs>
    answerSheets?: boolean | Exam$answerSheetsArgs<ExtArgs>
    _count?: boolean | ExamCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["exam"]>

  export type ExamSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    code?: boolean
    name?: boolean
    totalSeats?: boolean
    registrationOpenAt?: boolean
    registrationCloseAt?: boolean
    resultPublishAt?: boolean
    createdAt?: boolean
  }, ExtArgs["result"]["exam"]>

  export type ExamSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    code?: boolean
    name?: boolean
    totalSeats?: boolean
    registrationOpenAt?: boolean
    registrationCloseAt?: boolean
    resultPublishAt?: boolean
    createdAt?: boolean
  }, ExtArgs["result"]["exam"]>

  export type ExamSelectScalar = {
    id?: boolean
    code?: boolean
    name?: boolean
    totalSeats?: boolean
    registrationOpenAt?: boolean
    registrationCloseAt?: boolean
    resultPublishAt?: boolean
    createdAt?: boolean
  }

  export type ExamOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "code" | "name" | "totalSeats" | "registrationOpenAt" | "registrationCloseAt" | "resultPublishAt" | "createdAt", ExtArgs["result"]["exam"]>
  export type ExamInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    centres?: boolean | Exam$centresArgs<ExtArgs>
    seatAllocations?: boolean | Exam$seatAllocationsArgs<ExtArgs>
    answerSheets?: boolean | Exam$answerSheetsArgs<ExtArgs>
    _count?: boolean | ExamCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type ExamIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}
  export type ExamIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}

  export type $ExamPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Exam"
    objects: {
      centres: Prisma.$ExamCentrePayload<ExtArgs>[]
      seatAllocations: Prisma.$SeatAllocationPayload<ExtArgs>[]
      answerSheets: Prisma.$AnswerSheetPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      code: string
      name: string
      totalSeats: number
      registrationOpenAt: Date
      registrationCloseAt: Date
      resultPublishAt: Date
      createdAt: Date
    }, ExtArgs["result"]["exam"]>
    composites: {}
  }

  type ExamGetPayload<S extends boolean | null | undefined | ExamDefaultArgs> = $Result.GetResult<Prisma.$ExamPayload, S>

  type ExamCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<ExamFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: ExamCountAggregateInputType | true
    }

  export interface ExamDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, ClientOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Exam'], meta: { name: 'Exam' } }
    /**
     * Find zero or one Exam that matches the filter.
     * @param {ExamFindUniqueArgs} args - Arguments to find a Exam
     * @example
     * // Get one Exam
     * const exam = await prisma.exam.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends ExamFindUniqueArgs>(args: SelectSubset<T, ExamFindUniqueArgs<ExtArgs>>): Prisma__ExamClient<$Result.GetResult<Prisma.$ExamPayload<ExtArgs>, T, "findUnique", ClientOptions> | null, null, ExtArgs, ClientOptions>

    /**
     * Find one Exam that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {ExamFindUniqueOrThrowArgs} args - Arguments to find a Exam
     * @example
     * // Get one Exam
     * const exam = await prisma.exam.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends ExamFindUniqueOrThrowArgs>(args: SelectSubset<T, ExamFindUniqueOrThrowArgs<ExtArgs>>): Prisma__ExamClient<$Result.GetResult<Prisma.$ExamPayload<ExtArgs>, T, "findUniqueOrThrow", ClientOptions>, never, ExtArgs, ClientOptions>

    /**
     * Find the first Exam that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ExamFindFirstArgs} args - Arguments to find a Exam
     * @example
     * // Get one Exam
     * const exam = await prisma.exam.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends ExamFindFirstArgs>(args?: SelectSubset<T, ExamFindFirstArgs<ExtArgs>>): Prisma__ExamClient<$Result.GetResult<Prisma.$ExamPayload<ExtArgs>, T, "findFirst", ClientOptions> | null, null, ExtArgs, ClientOptions>

    /**
     * Find the first Exam that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ExamFindFirstOrThrowArgs} args - Arguments to find a Exam
     * @example
     * // Get one Exam
     * const exam = await prisma.exam.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends ExamFindFirstOrThrowArgs>(args?: SelectSubset<T, ExamFindFirstOrThrowArgs<ExtArgs>>): Prisma__ExamClient<$Result.GetResult<Prisma.$ExamPayload<ExtArgs>, T, "findFirstOrThrow", ClientOptions>, never, ExtArgs, ClientOptions>

    /**
     * Find zero or more Exams that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ExamFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Exams
     * const exams = await prisma.exam.findMany()
     * 
     * // Get first 10 Exams
     * const exams = await prisma.exam.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const examWithIdOnly = await prisma.exam.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends ExamFindManyArgs>(args?: SelectSubset<T, ExamFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ExamPayload<ExtArgs>, T, "findMany", ClientOptions>>

    /**
     * Create a Exam.
     * @param {ExamCreateArgs} args - Arguments to create a Exam.
     * @example
     * // Create one Exam
     * const Exam = await prisma.exam.create({
     *   data: {
     *     // ... data to create a Exam
     *   }
     * })
     * 
     */
    create<T extends ExamCreateArgs>(args: SelectSubset<T, ExamCreateArgs<ExtArgs>>): Prisma__ExamClient<$Result.GetResult<Prisma.$ExamPayload<ExtArgs>, T, "create", ClientOptions>, never, ExtArgs, ClientOptions>

    /**
     * Create many Exams.
     * @param {ExamCreateManyArgs} args - Arguments to create many Exams.
     * @example
     * // Create many Exams
     * const exam = await prisma.exam.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends ExamCreateManyArgs>(args?: SelectSubset<T, ExamCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Exams and returns the data saved in the database.
     * @param {ExamCreateManyAndReturnArgs} args - Arguments to create many Exams.
     * @example
     * // Create many Exams
     * const exam = await prisma.exam.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Exams and only return the `id`
     * const examWithIdOnly = await prisma.exam.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends ExamCreateManyAndReturnArgs>(args?: SelectSubset<T, ExamCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ExamPayload<ExtArgs>, T, "createManyAndReturn", ClientOptions>>

    /**
     * Delete a Exam.
     * @param {ExamDeleteArgs} args - Arguments to delete one Exam.
     * @example
     * // Delete one Exam
     * const Exam = await prisma.exam.delete({
     *   where: {
     *     // ... filter to delete one Exam
     *   }
     * })
     * 
     */
    delete<T extends ExamDeleteArgs>(args: SelectSubset<T, ExamDeleteArgs<ExtArgs>>): Prisma__ExamClient<$Result.GetResult<Prisma.$ExamPayload<ExtArgs>, T, "delete", ClientOptions>, never, ExtArgs, ClientOptions>

    /**
     * Update one Exam.
     * @param {ExamUpdateArgs} args - Arguments to update one Exam.
     * @example
     * // Update one Exam
     * const exam = await prisma.exam.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends ExamUpdateArgs>(args: SelectSubset<T, ExamUpdateArgs<ExtArgs>>): Prisma__ExamClient<$Result.GetResult<Prisma.$ExamPayload<ExtArgs>, T, "update", ClientOptions>, never, ExtArgs, ClientOptions>

    /**
     * Delete zero or more Exams.
     * @param {ExamDeleteManyArgs} args - Arguments to filter Exams to delete.
     * @example
     * // Delete a few Exams
     * const { count } = await prisma.exam.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends ExamDeleteManyArgs>(args?: SelectSubset<T, ExamDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Exams.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ExamUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Exams
     * const exam = await prisma.exam.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends ExamUpdateManyArgs>(args: SelectSubset<T, ExamUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Exams and returns the data updated in the database.
     * @param {ExamUpdateManyAndReturnArgs} args - Arguments to update many Exams.
     * @example
     * // Update many Exams
     * const exam = await prisma.exam.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Exams and only return the `id`
     * const examWithIdOnly = await prisma.exam.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends ExamUpdateManyAndReturnArgs>(args: SelectSubset<T, ExamUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ExamPayload<ExtArgs>, T, "updateManyAndReturn", ClientOptions>>

    /**
     * Create or update one Exam.
     * @param {ExamUpsertArgs} args - Arguments to update or create a Exam.
     * @example
     * // Update or create a Exam
     * const exam = await prisma.exam.upsert({
     *   create: {
     *     // ... data to create a Exam
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Exam we want to update
     *   }
     * })
     */
    upsert<T extends ExamUpsertArgs>(args: SelectSubset<T, ExamUpsertArgs<ExtArgs>>): Prisma__ExamClient<$Result.GetResult<Prisma.$ExamPayload<ExtArgs>, T, "upsert", ClientOptions>, never, ExtArgs, ClientOptions>


    /**
     * Count the number of Exams.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ExamCountArgs} args - Arguments to filter Exams to count.
     * @example
     * // Count the number of Exams
     * const count = await prisma.exam.count({
     *   where: {
     *     // ... the filter for the Exams we want to count
     *   }
     * })
    **/
    count<T extends ExamCountArgs>(
      args?: Subset<T, ExamCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], ExamCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Exam.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ExamAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends ExamAggregateArgs>(args: Subset<T, ExamAggregateArgs>): Prisma.PrismaPromise<GetExamAggregateType<T>>

    /**
     * Group by Exam.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ExamGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends ExamGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: ExamGroupByArgs['orderBy'] }
        : { orderBy?: ExamGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, ExamGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetExamGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Exam model
   */
  readonly fields: ExamFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Exam.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__ExamClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, ClientOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    centres<T extends Exam$centresArgs<ExtArgs> = {}>(args?: Subset<T, Exam$centresArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ExamCentrePayload<ExtArgs>, T, "findMany", ClientOptions> | Null>
    seatAllocations<T extends Exam$seatAllocationsArgs<ExtArgs> = {}>(args?: Subset<T, Exam$seatAllocationsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$SeatAllocationPayload<ExtArgs>, T, "findMany", ClientOptions> | Null>
    answerSheets<T extends Exam$answerSheetsArgs<ExtArgs> = {}>(args?: Subset<T, Exam$answerSheetsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$AnswerSheetPayload<ExtArgs>, T, "findMany", ClientOptions> | Null>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the Exam model
   */ 
  interface ExamFieldRefs {
    readonly id: FieldRef<"Exam", 'String'>
    readonly code: FieldRef<"Exam", 'String'>
    readonly name: FieldRef<"Exam", 'String'>
    readonly totalSeats: FieldRef<"Exam", 'Int'>
    readonly registrationOpenAt: FieldRef<"Exam", 'DateTime'>
    readonly registrationCloseAt: FieldRef<"Exam", 'DateTime'>
    readonly resultPublishAt: FieldRef<"Exam", 'DateTime'>
    readonly createdAt: FieldRef<"Exam", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * Exam findUnique
   */
  export type ExamFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Exam
     */
    select?: ExamSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Exam
     */
    omit?: ExamOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ExamInclude<ExtArgs> | null
    /**
     * Filter, which Exam to fetch.
     */
    where: ExamWhereUniqueInput
  }

  /**
   * Exam findUniqueOrThrow
   */
  export type ExamFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Exam
     */
    select?: ExamSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Exam
     */
    omit?: ExamOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ExamInclude<ExtArgs> | null
    /**
     * Filter, which Exam to fetch.
     */
    where: ExamWhereUniqueInput
  }

  /**
   * Exam findFirst
   */
  export type ExamFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Exam
     */
    select?: ExamSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Exam
     */
    omit?: ExamOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ExamInclude<ExtArgs> | null
    /**
     * Filter, which Exam to fetch.
     */
    where?: ExamWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Exams to fetch.
     */
    orderBy?: ExamOrderByWithRelationInput | ExamOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Exams.
     */
    cursor?: ExamWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Exams from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Exams.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Exams.
     */
    distinct?: ExamScalarFieldEnum | ExamScalarFieldEnum[]
  }

  /**
   * Exam findFirstOrThrow
   */
  export type ExamFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Exam
     */
    select?: ExamSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Exam
     */
    omit?: ExamOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ExamInclude<ExtArgs> | null
    /**
     * Filter, which Exam to fetch.
     */
    where?: ExamWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Exams to fetch.
     */
    orderBy?: ExamOrderByWithRelationInput | ExamOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Exams.
     */
    cursor?: ExamWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Exams from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Exams.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Exams.
     */
    distinct?: ExamScalarFieldEnum | ExamScalarFieldEnum[]
  }

  /**
   * Exam findMany
   */
  export type ExamFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Exam
     */
    select?: ExamSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Exam
     */
    omit?: ExamOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ExamInclude<ExtArgs> | null
    /**
     * Filter, which Exams to fetch.
     */
    where?: ExamWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Exams to fetch.
     */
    orderBy?: ExamOrderByWithRelationInput | ExamOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Exams.
     */
    cursor?: ExamWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Exams from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Exams.
     */
    skip?: number
    distinct?: ExamScalarFieldEnum | ExamScalarFieldEnum[]
  }

  /**
   * Exam create
   */
  export type ExamCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Exam
     */
    select?: ExamSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Exam
     */
    omit?: ExamOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ExamInclude<ExtArgs> | null
    /**
     * The data needed to create a Exam.
     */
    data: XOR<ExamCreateInput, ExamUncheckedCreateInput>
  }

  /**
   * Exam createMany
   */
  export type ExamCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Exams.
     */
    data: ExamCreateManyInput | ExamCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Exam createManyAndReturn
   */
  export type ExamCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Exam
     */
    select?: ExamSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Exam
     */
    omit?: ExamOmit<ExtArgs> | null
    /**
     * The data used to create many Exams.
     */
    data: ExamCreateManyInput | ExamCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Exam update
   */
  export type ExamUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Exam
     */
    select?: ExamSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Exam
     */
    omit?: ExamOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ExamInclude<ExtArgs> | null
    /**
     * The data needed to update a Exam.
     */
    data: XOR<ExamUpdateInput, ExamUncheckedUpdateInput>
    /**
     * Choose, which Exam to update.
     */
    where: ExamWhereUniqueInput
  }

  /**
   * Exam updateMany
   */
  export type ExamUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Exams.
     */
    data: XOR<ExamUpdateManyMutationInput, ExamUncheckedUpdateManyInput>
    /**
     * Filter which Exams to update
     */
    where?: ExamWhereInput
    /**
     * Limit how many Exams to update.
     */
    limit?: number
  }

  /**
   * Exam updateManyAndReturn
   */
  export type ExamUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Exam
     */
    select?: ExamSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Exam
     */
    omit?: ExamOmit<ExtArgs> | null
    /**
     * The data used to update Exams.
     */
    data: XOR<ExamUpdateManyMutationInput, ExamUncheckedUpdateManyInput>
    /**
     * Filter which Exams to update
     */
    where?: ExamWhereInput
    /**
     * Limit how many Exams to update.
     */
    limit?: number
  }

  /**
   * Exam upsert
   */
  export type ExamUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Exam
     */
    select?: ExamSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Exam
     */
    omit?: ExamOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ExamInclude<ExtArgs> | null
    /**
     * The filter to search for the Exam to update in case it exists.
     */
    where: ExamWhereUniqueInput
    /**
     * In case the Exam found by the `where` argument doesn't exist, create a new Exam with this data.
     */
    create: XOR<ExamCreateInput, ExamUncheckedCreateInput>
    /**
     * In case the Exam was found with the provided `where` argument, update it with this data.
     */
    update: XOR<ExamUpdateInput, ExamUncheckedUpdateInput>
  }

  /**
   * Exam delete
   */
  export type ExamDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Exam
     */
    select?: ExamSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Exam
     */
    omit?: ExamOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ExamInclude<ExtArgs> | null
    /**
     * Filter which Exam to delete.
     */
    where: ExamWhereUniqueInput
  }

  /**
   * Exam deleteMany
   */
  export type ExamDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Exams to delete
     */
    where?: ExamWhereInput
    /**
     * Limit how many Exams to delete.
     */
    limit?: number
  }

  /**
   * Exam.centres
   */
  export type Exam$centresArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ExamCentre
     */
    select?: ExamCentreSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ExamCentre
     */
    omit?: ExamCentreOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ExamCentreInclude<ExtArgs> | null
    where?: ExamCentreWhereInput
    orderBy?: ExamCentreOrderByWithRelationInput | ExamCentreOrderByWithRelationInput[]
    cursor?: ExamCentreWhereUniqueInput
    take?: number
    skip?: number
    distinct?: ExamCentreScalarFieldEnum | ExamCentreScalarFieldEnum[]
  }

  /**
   * Exam.seatAllocations
   */
  export type Exam$seatAllocationsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SeatAllocation
     */
    select?: SeatAllocationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the SeatAllocation
     */
    omit?: SeatAllocationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SeatAllocationInclude<ExtArgs> | null
    where?: SeatAllocationWhereInput
    orderBy?: SeatAllocationOrderByWithRelationInput | SeatAllocationOrderByWithRelationInput[]
    cursor?: SeatAllocationWhereUniqueInput
    take?: number
    skip?: number
    distinct?: SeatAllocationScalarFieldEnum | SeatAllocationScalarFieldEnum[]
  }

  /**
   * Exam.answerSheets
   */
  export type Exam$answerSheetsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AnswerSheet
     */
    select?: AnswerSheetSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AnswerSheet
     */
    omit?: AnswerSheetOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AnswerSheetInclude<ExtArgs> | null
    where?: AnswerSheetWhereInput
    orderBy?: AnswerSheetOrderByWithRelationInput | AnswerSheetOrderByWithRelationInput[]
    cursor?: AnswerSheetWhereUniqueInput
    take?: number
    skip?: number
    distinct?: AnswerSheetScalarFieldEnum | AnswerSheetScalarFieldEnum[]
  }

  /**
   * Exam without action
   */
  export type ExamDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Exam
     */
    select?: ExamSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Exam
     */
    omit?: ExamOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ExamInclude<ExtArgs> | null
  }


  /**
   * Model ExamCentre
   */

  export type AggregateExamCentre = {
    _count: ExamCentreCountAggregateOutputType | null
    _avg: ExamCentreAvgAggregateOutputType | null
    _sum: ExamCentreSumAggregateOutputType | null
    _min: ExamCentreMinAggregateOutputType | null
    _max: ExamCentreMaxAggregateOutputType | null
  }

  export type ExamCentreAvgAggregateOutputType = {
    capacity: number | null
    allocatedCount: number | null
  }

  export type ExamCentreSumAggregateOutputType = {
    capacity: number | null
    allocatedCount: number | null
  }

  export type ExamCentreMinAggregateOutputType = {
    id: string | null
    examId: string | null
    name: string | null
    capacity: number | null
    allocatedCount: number | null
  }

  export type ExamCentreMaxAggregateOutputType = {
    id: string | null
    examId: string | null
    name: string | null
    capacity: number | null
    allocatedCount: number | null
  }

  export type ExamCentreCountAggregateOutputType = {
    id: number
    examId: number
    name: number
    capacity: number
    allocatedCount: number
    _all: number
  }


  export type ExamCentreAvgAggregateInputType = {
    capacity?: true
    allocatedCount?: true
  }

  export type ExamCentreSumAggregateInputType = {
    capacity?: true
    allocatedCount?: true
  }

  export type ExamCentreMinAggregateInputType = {
    id?: true
    examId?: true
    name?: true
    capacity?: true
    allocatedCount?: true
  }

  export type ExamCentreMaxAggregateInputType = {
    id?: true
    examId?: true
    name?: true
    capacity?: true
    allocatedCount?: true
  }

  export type ExamCentreCountAggregateInputType = {
    id?: true
    examId?: true
    name?: true
    capacity?: true
    allocatedCount?: true
    _all?: true
  }

  export type ExamCentreAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which ExamCentre to aggregate.
     */
    where?: ExamCentreWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ExamCentres to fetch.
     */
    orderBy?: ExamCentreOrderByWithRelationInput | ExamCentreOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: ExamCentreWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ExamCentres from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ExamCentres.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned ExamCentres
    **/
    _count?: true | ExamCentreCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: ExamCentreAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: ExamCentreSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: ExamCentreMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: ExamCentreMaxAggregateInputType
  }

  export type GetExamCentreAggregateType<T extends ExamCentreAggregateArgs> = {
        [P in keyof T & keyof AggregateExamCentre]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateExamCentre[P]>
      : GetScalarType<T[P], AggregateExamCentre[P]>
  }




  export type ExamCentreGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: ExamCentreWhereInput
    orderBy?: ExamCentreOrderByWithAggregationInput | ExamCentreOrderByWithAggregationInput[]
    by: ExamCentreScalarFieldEnum[] | ExamCentreScalarFieldEnum
    having?: ExamCentreScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: ExamCentreCountAggregateInputType | true
    _avg?: ExamCentreAvgAggregateInputType
    _sum?: ExamCentreSumAggregateInputType
    _min?: ExamCentreMinAggregateInputType
    _max?: ExamCentreMaxAggregateInputType
  }

  export type ExamCentreGroupByOutputType = {
    id: string
    examId: string
    name: string
    capacity: number
    allocatedCount: number
    _count: ExamCentreCountAggregateOutputType | null
    _avg: ExamCentreAvgAggregateOutputType | null
    _sum: ExamCentreSumAggregateOutputType | null
    _min: ExamCentreMinAggregateOutputType | null
    _max: ExamCentreMaxAggregateOutputType | null
  }

  type GetExamCentreGroupByPayload<T extends ExamCentreGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<ExamCentreGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof ExamCentreGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], ExamCentreGroupByOutputType[P]>
            : GetScalarType<T[P], ExamCentreGroupByOutputType[P]>
        }
      >
    >


  export type ExamCentreSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    examId?: boolean
    name?: boolean
    capacity?: boolean
    allocatedCount?: boolean
    exam?: boolean | ExamDefaultArgs<ExtArgs>
    seatAllocations?: boolean | ExamCentre$seatAllocationsArgs<ExtArgs>
    _count?: boolean | ExamCentreCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["examCentre"]>

  export type ExamCentreSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    examId?: boolean
    name?: boolean
    capacity?: boolean
    allocatedCount?: boolean
    exam?: boolean | ExamDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["examCentre"]>

  export type ExamCentreSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    examId?: boolean
    name?: boolean
    capacity?: boolean
    allocatedCount?: boolean
    exam?: boolean | ExamDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["examCentre"]>

  export type ExamCentreSelectScalar = {
    id?: boolean
    examId?: boolean
    name?: boolean
    capacity?: boolean
    allocatedCount?: boolean
  }

  export type ExamCentreOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "examId" | "name" | "capacity" | "allocatedCount", ExtArgs["result"]["examCentre"]>
  export type ExamCentreInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    exam?: boolean | ExamDefaultArgs<ExtArgs>
    seatAllocations?: boolean | ExamCentre$seatAllocationsArgs<ExtArgs>
    _count?: boolean | ExamCentreCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type ExamCentreIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    exam?: boolean | ExamDefaultArgs<ExtArgs>
  }
  export type ExamCentreIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    exam?: boolean | ExamDefaultArgs<ExtArgs>
  }

  export type $ExamCentrePayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "ExamCentre"
    objects: {
      exam: Prisma.$ExamPayload<ExtArgs>
      seatAllocations: Prisma.$SeatAllocationPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      examId: string
      name: string
      capacity: number
      allocatedCount: number
    }, ExtArgs["result"]["examCentre"]>
    composites: {}
  }

  type ExamCentreGetPayload<S extends boolean | null | undefined | ExamCentreDefaultArgs> = $Result.GetResult<Prisma.$ExamCentrePayload, S>

  type ExamCentreCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<ExamCentreFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: ExamCentreCountAggregateInputType | true
    }

  export interface ExamCentreDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, ClientOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['ExamCentre'], meta: { name: 'ExamCentre' } }
    /**
     * Find zero or one ExamCentre that matches the filter.
     * @param {ExamCentreFindUniqueArgs} args - Arguments to find a ExamCentre
     * @example
     * // Get one ExamCentre
     * const examCentre = await prisma.examCentre.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends ExamCentreFindUniqueArgs>(args: SelectSubset<T, ExamCentreFindUniqueArgs<ExtArgs>>): Prisma__ExamCentreClient<$Result.GetResult<Prisma.$ExamCentrePayload<ExtArgs>, T, "findUnique", ClientOptions> | null, null, ExtArgs, ClientOptions>

    /**
     * Find one ExamCentre that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {ExamCentreFindUniqueOrThrowArgs} args - Arguments to find a ExamCentre
     * @example
     * // Get one ExamCentre
     * const examCentre = await prisma.examCentre.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends ExamCentreFindUniqueOrThrowArgs>(args: SelectSubset<T, ExamCentreFindUniqueOrThrowArgs<ExtArgs>>): Prisma__ExamCentreClient<$Result.GetResult<Prisma.$ExamCentrePayload<ExtArgs>, T, "findUniqueOrThrow", ClientOptions>, never, ExtArgs, ClientOptions>

    /**
     * Find the first ExamCentre that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ExamCentreFindFirstArgs} args - Arguments to find a ExamCentre
     * @example
     * // Get one ExamCentre
     * const examCentre = await prisma.examCentre.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends ExamCentreFindFirstArgs>(args?: SelectSubset<T, ExamCentreFindFirstArgs<ExtArgs>>): Prisma__ExamCentreClient<$Result.GetResult<Prisma.$ExamCentrePayload<ExtArgs>, T, "findFirst", ClientOptions> | null, null, ExtArgs, ClientOptions>

    /**
     * Find the first ExamCentre that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ExamCentreFindFirstOrThrowArgs} args - Arguments to find a ExamCentre
     * @example
     * // Get one ExamCentre
     * const examCentre = await prisma.examCentre.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends ExamCentreFindFirstOrThrowArgs>(args?: SelectSubset<T, ExamCentreFindFirstOrThrowArgs<ExtArgs>>): Prisma__ExamCentreClient<$Result.GetResult<Prisma.$ExamCentrePayload<ExtArgs>, T, "findFirstOrThrow", ClientOptions>, never, ExtArgs, ClientOptions>

    /**
     * Find zero or more ExamCentres that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ExamCentreFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all ExamCentres
     * const examCentres = await prisma.examCentre.findMany()
     * 
     * // Get first 10 ExamCentres
     * const examCentres = await prisma.examCentre.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const examCentreWithIdOnly = await prisma.examCentre.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends ExamCentreFindManyArgs>(args?: SelectSubset<T, ExamCentreFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ExamCentrePayload<ExtArgs>, T, "findMany", ClientOptions>>

    /**
     * Create a ExamCentre.
     * @param {ExamCentreCreateArgs} args - Arguments to create a ExamCentre.
     * @example
     * // Create one ExamCentre
     * const ExamCentre = await prisma.examCentre.create({
     *   data: {
     *     // ... data to create a ExamCentre
     *   }
     * })
     * 
     */
    create<T extends ExamCentreCreateArgs>(args: SelectSubset<T, ExamCentreCreateArgs<ExtArgs>>): Prisma__ExamCentreClient<$Result.GetResult<Prisma.$ExamCentrePayload<ExtArgs>, T, "create", ClientOptions>, never, ExtArgs, ClientOptions>

    /**
     * Create many ExamCentres.
     * @param {ExamCentreCreateManyArgs} args - Arguments to create many ExamCentres.
     * @example
     * // Create many ExamCentres
     * const examCentre = await prisma.examCentre.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends ExamCentreCreateManyArgs>(args?: SelectSubset<T, ExamCentreCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many ExamCentres and returns the data saved in the database.
     * @param {ExamCentreCreateManyAndReturnArgs} args - Arguments to create many ExamCentres.
     * @example
     * // Create many ExamCentres
     * const examCentre = await prisma.examCentre.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many ExamCentres and only return the `id`
     * const examCentreWithIdOnly = await prisma.examCentre.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends ExamCentreCreateManyAndReturnArgs>(args?: SelectSubset<T, ExamCentreCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ExamCentrePayload<ExtArgs>, T, "createManyAndReturn", ClientOptions>>

    /**
     * Delete a ExamCentre.
     * @param {ExamCentreDeleteArgs} args - Arguments to delete one ExamCentre.
     * @example
     * // Delete one ExamCentre
     * const ExamCentre = await prisma.examCentre.delete({
     *   where: {
     *     // ... filter to delete one ExamCentre
     *   }
     * })
     * 
     */
    delete<T extends ExamCentreDeleteArgs>(args: SelectSubset<T, ExamCentreDeleteArgs<ExtArgs>>): Prisma__ExamCentreClient<$Result.GetResult<Prisma.$ExamCentrePayload<ExtArgs>, T, "delete", ClientOptions>, never, ExtArgs, ClientOptions>

    /**
     * Update one ExamCentre.
     * @param {ExamCentreUpdateArgs} args - Arguments to update one ExamCentre.
     * @example
     * // Update one ExamCentre
     * const examCentre = await prisma.examCentre.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends ExamCentreUpdateArgs>(args: SelectSubset<T, ExamCentreUpdateArgs<ExtArgs>>): Prisma__ExamCentreClient<$Result.GetResult<Prisma.$ExamCentrePayload<ExtArgs>, T, "update", ClientOptions>, never, ExtArgs, ClientOptions>

    /**
     * Delete zero or more ExamCentres.
     * @param {ExamCentreDeleteManyArgs} args - Arguments to filter ExamCentres to delete.
     * @example
     * // Delete a few ExamCentres
     * const { count } = await prisma.examCentre.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends ExamCentreDeleteManyArgs>(args?: SelectSubset<T, ExamCentreDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more ExamCentres.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ExamCentreUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many ExamCentres
     * const examCentre = await prisma.examCentre.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends ExamCentreUpdateManyArgs>(args: SelectSubset<T, ExamCentreUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more ExamCentres and returns the data updated in the database.
     * @param {ExamCentreUpdateManyAndReturnArgs} args - Arguments to update many ExamCentres.
     * @example
     * // Update many ExamCentres
     * const examCentre = await prisma.examCentre.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more ExamCentres and only return the `id`
     * const examCentreWithIdOnly = await prisma.examCentre.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends ExamCentreUpdateManyAndReturnArgs>(args: SelectSubset<T, ExamCentreUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ExamCentrePayload<ExtArgs>, T, "updateManyAndReturn", ClientOptions>>

    /**
     * Create or update one ExamCentre.
     * @param {ExamCentreUpsertArgs} args - Arguments to update or create a ExamCentre.
     * @example
     * // Update or create a ExamCentre
     * const examCentre = await prisma.examCentre.upsert({
     *   create: {
     *     // ... data to create a ExamCentre
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the ExamCentre we want to update
     *   }
     * })
     */
    upsert<T extends ExamCentreUpsertArgs>(args: SelectSubset<T, ExamCentreUpsertArgs<ExtArgs>>): Prisma__ExamCentreClient<$Result.GetResult<Prisma.$ExamCentrePayload<ExtArgs>, T, "upsert", ClientOptions>, never, ExtArgs, ClientOptions>


    /**
     * Count the number of ExamCentres.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ExamCentreCountArgs} args - Arguments to filter ExamCentres to count.
     * @example
     * // Count the number of ExamCentres
     * const count = await prisma.examCentre.count({
     *   where: {
     *     // ... the filter for the ExamCentres we want to count
     *   }
     * })
    **/
    count<T extends ExamCentreCountArgs>(
      args?: Subset<T, ExamCentreCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], ExamCentreCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a ExamCentre.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ExamCentreAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends ExamCentreAggregateArgs>(args: Subset<T, ExamCentreAggregateArgs>): Prisma.PrismaPromise<GetExamCentreAggregateType<T>>

    /**
     * Group by ExamCentre.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ExamCentreGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends ExamCentreGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: ExamCentreGroupByArgs['orderBy'] }
        : { orderBy?: ExamCentreGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, ExamCentreGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetExamCentreGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the ExamCentre model
   */
  readonly fields: ExamCentreFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for ExamCentre.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__ExamCentreClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, ClientOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    exam<T extends ExamDefaultArgs<ExtArgs> = {}>(args?: Subset<T, ExamDefaultArgs<ExtArgs>>): Prisma__ExamClient<$Result.GetResult<Prisma.$ExamPayload<ExtArgs>, T, "findUniqueOrThrow", ClientOptions> | Null, Null, ExtArgs, ClientOptions>
    seatAllocations<T extends ExamCentre$seatAllocationsArgs<ExtArgs> = {}>(args?: Subset<T, ExamCentre$seatAllocationsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$SeatAllocationPayload<ExtArgs>, T, "findMany", ClientOptions> | Null>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the ExamCentre model
   */ 
  interface ExamCentreFieldRefs {
    readonly id: FieldRef<"ExamCentre", 'String'>
    readonly examId: FieldRef<"ExamCentre", 'String'>
    readonly name: FieldRef<"ExamCentre", 'String'>
    readonly capacity: FieldRef<"ExamCentre", 'Int'>
    readonly allocatedCount: FieldRef<"ExamCentre", 'Int'>
  }
    

  // Custom InputTypes
  /**
   * ExamCentre findUnique
   */
  export type ExamCentreFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ExamCentre
     */
    select?: ExamCentreSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ExamCentre
     */
    omit?: ExamCentreOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ExamCentreInclude<ExtArgs> | null
    /**
     * Filter, which ExamCentre to fetch.
     */
    where: ExamCentreWhereUniqueInput
  }

  /**
   * ExamCentre findUniqueOrThrow
   */
  export type ExamCentreFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ExamCentre
     */
    select?: ExamCentreSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ExamCentre
     */
    omit?: ExamCentreOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ExamCentreInclude<ExtArgs> | null
    /**
     * Filter, which ExamCentre to fetch.
     */
    where: ExamCentreWhereUniqueInput
  }

  /**
   * ExamCentre findFirst
   */
  export type ExamCentreFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ExamCentre
     */
    select?: ExamCentreSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ExamCentre
     */
    omit?: ExamCentreOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ExamCentreInclude<ExtArgs> | null
    /**
     * Filter, which ExamCentre to fetch.
     */
    where?: ExamCentreWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ExamCentres to fetch.
     */
    orderBy?: ExamCentreOrderByWithRelationInput | ExamCentreOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for ExamCentres.
     */
    cursor?: ExamCentreWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ExamCentres from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ExamCentres.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of ExamCentres.
     */
    distinct?: ExamCentreScalarFieldEnum | ExamCentreScalarFieldEnum[]
  }

  /**
   * ExamCentre findFirstOrThrow
   */
  export type ExamCentreFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ExamCentre
     */
    select?: ExamCentreSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ExamCentre
     */
    omit?: ExamCentreOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ExamCentreInclude<ExtArgs> | null
    /**
     * Filter, which ExamCentre to fetch.
     */
    where?: ExamCentreWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ExamCentres to fetch.
     */
    orderBy?: ExamCentreOrderByWithRelationInput | ExamCentreOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for ExamCentres.
     */
    cursor?: ExamCentreWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ExamCentres from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ExamCentres.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of ExamCentres.
     */
    distinct?: ExamCentreScalarFieldEnum | ExamCentreScalarFieldEnum[]
  }

  /**
   * ExamCentre findMany
   */
  export type ExamCentreFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ExamCentre
     */
    select?: ExamCentreSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ExamCentre
     */
    omit?: ExamCentreOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ExamCentreInclude<ExtArgs> | null
    /**
     * Filter, which ExamCentres to fetch.
     */
    where?: ExamCentreWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ExamCentres to fetch.
     */
    orderBy?: ExamCentreOrderByWithRelationInput | ExamCentreOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing ExamCentres.
     */
    cursor?: ExamCentreWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ExamCentres from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ExamCentres.
     */
    skip?: number
    distinct?: ExamCentreScalarFieldEnum | ExamCentreScalarFieldEnum[]
  }

  /**
   * ExamCentre create
   */
  export type ExamCentreCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ExamCentre
     */
    select?: ExamCentreSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ExamCentre
     */
    omit?: ExamCentreOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ExamCentreInclude<ExtArgs> | null
    /**
     * The data needed to create a ExamCentre.
     */
    data: XOR<ExamCentreCreateInput, ExamCentreUncheckedCreateInput>
  }

  /**
   * ExamCentre createMany
   */
  export type ExamCentreCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many ExamCentres.
     */
    data: ExamCentreCreateManyInput | ExamCentreCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * ExamCentre createManyAndReturn
   */
  export type ExamCentreCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ExamCentre
     */
    select?: ExamCentreSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the ExamCentre
     */
    omit?: ExamCentreOmit<ExtArgs> | null
    /**
     * The data used to create many ExamCentres.
     */
    data: ExamCentreCreateManyInput | ExamCentreCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ExamCentreIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * ExamCentre update
   */
  export type ExamCentreUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ExamCentre
     */
    select?: ExamCentreSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ExamCentre
     */
    omit?: ExamCentreOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ExamCentreInclude<ExtArgs> | null
    /**
     * The data needed to update a ExamCentre.
     */
    data: XOR<ExamCentreUpdateInput, ExamCentreUncheckedUpdateInput>
    /**
     * Choose, which ExamCentre to update.
     */
    where: ExamCentreWhereUniqueInput
  }

  /**
   * ExamCentre updateMany
   */
  export type ExamCentreUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update ExamCentres.
     */
    data: XOR<ExamCentreUpdateManyMutationInput, ExamCentreUncheckedUpdateManyInput>
    /**
     * Filter which ExamCentres to update
     */
    where?: ExamCentreWhereInput
    /**
     * Limit how many ExamCentres to update.
     */
    limit?: number
  }

  /**
   * ExamCentre updateManyAndReturn
   */
  export type ExamCentreUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ExamCentre
     */
    select?: ExamCentreSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the ExamCentre
     */
    omit?: ExamCentreOmit<ExtArgs> | null
    /**
     * The data used to update ExamCentres.
     */
    data: XOR<ExamCentreUpdateManyMutationInput, ExamCentreUncheckedUpdateManyInput>
    /**
     * Filter which ExamCentres to update
     */
    where?: ExamCentreWhereInput
    /**
     * Limit how many ExamCentres to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ExamCentreIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * ExamCentre upsert
   */
  export type ExamCentreUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ExamCentre
     */
    select?: ExamCentreSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ExamCentre
     */
    omit?: ExamCentreOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ExamCentreInclude<ExtArgs> | null
    /**
     * The filter to search for the ExamCentre to update in case it exists.
     */
    where: ExamCentreWhereUniqueInput
    /**
     * In case the ExamCentre found by the `where` argument doesn't exist, create a new ExamCentre with this data.
     */
    create: XOR<ExamCentreCreateInput, ExamCentreUncheckedCreateInput>
    /**
     * In case the ExamCentre was found with the provided `where` argument, update it with this data.
     */
    update: XOR<ExamCentreUpdateInput, ExamCentreUncheckedUpdateInput>
  }

  /**
   * ExamCentre delete
   */
  export type ExamCentreDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ExamCentre
     */
    select?: ExamCentreSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ExamCentre
     */
    omit?: ExamCentreOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ExamCentreInclude<ExtArgs> | null
    /**
     * Filter which ExamCentre to delete.
     */
    where: ExamCentreWhereUniqueInput
  }

  /**
   * ExamCentre deleteMany
   */
  export type ExamCentreDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which ExamCentres to delete
     */
    where?: ExamCentreWhereInput
    /**
     * Limit how many ExamCentres to delete.
     */
    limit?: number
  }

  /**
   * ExamCentre.seatAllocations
   */
  export type ExamCentre$seatAllocationsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SeatAllocation
     */
    select?: SeatAllocationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the SeatAllocation
     */
    omit?: SeatAllocationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SeatAllocationInclude<ExtArgs> | null
    where?: SeatAllocationWhereInput
    orderBy?: SeatAllocationOrderByWithRelationInput | SeatAllocationOrderByWithRelationInput[]
    cursor?: SeatAllocationWhereUniqueInput
    take?: number
    skip?: number
    distinct?: SeatAllocationScalarFieldEnum | SeatAllocationScalarFieldEnum[]
  }

  /**
   * ExamCentre without action
   */
  export type ExamCentreDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ExamCentre
     */
    select?: ExamCentreSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ExamCentre
     */
    omit?: ExamCentreOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ExamCentreInclude<ExtArgs> | null
  }


  /**
   * Model SeatAllocation
   */

  export type AggregateSeatAllocation = {
    _count: SeatAllocationCountAggregateOutputType | null
    _min: SeatAllocationMinAggregateOutputType | null
    _max: SeatAllocationMaxAggregateOutputType | null
  }

  export type SeatAllocationMinAggregateOutputType = {
    id: string | null
    examId: string | null
    centreId: string | null
    applicationId: string | null
    rollNumber: string | null
    seatNumber: string | null
    status: $Enums.SeatAllocationStatus | null
    createdAt: Date | null
  }

  export type SeatAllocationMaxAggregateOutputType = {
    id: string | null
    examId: string | null
    centreId: string | null
    applicationId: string | null
    rollNumber: string | null
    seatNumber: string | null
    status: $Enums.SeatAllocationStatus | null
    createdAt: Date | null
  }

  export type SeatAllocationCountAggregateOutputType = {
    id: number
    examId: number
    centreId: number
    applicationId: number
    rollNumber: number
    seatNumber: number
    status: number
    createdAt: number
    _all: number
  }


  export type SeatAllocationMinAggregateInputType = {
    id?: true
    examId?: true
    centreId?: true
    applicationId?: true
    rollNumber?: true
    seatNumber?: true
    status?: true
    createdAt?: true
  }

  export type SeatAllocationMaxAggregateInputType = {
    id?: true
    examId?: true
    centreId?: true
    applicationId?: true
    rollNumber?: true
    seatNumber?: true
    status?: true
    createdAt?: true
  }

  export type SeatAllocationCountAggregateInputType = {
    id?: true
    examId?: true
    centreId?: true
    applicationId?: true
    rollNumber?: true
    seatNumber?: true
    status?: true
    createdAt?: true
    _all?: true
  }

  export type SeatAllocationAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which SeatAllocation to aggregate.
     */
    where?: SeatAllocationWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of SeatAllocations to fetch.
     */
    orderBy?: SeatAllocationOrderByWithRelationInput | SeatAllocationOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: SeatAllocationWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` SeatAllocations from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` SeatAllocations.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned SeatAllocations
    **/
    _count?: true | SeatAllocationCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: SeatAllocationMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: SeatAllocationMaxAggregateInputType
  }

  export type GetSeatAllocationAggregateType<T extends SeatAllocationAggregateArgs> = {
        [P in keyof T & keyof AggregateSeatAllocation]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateSeatAllocation[P]>
      : GetScalarType<T[P], AggregateSeatAllocation[P]>
  }




  export type SeatAllocationGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: SeatAllocationWhereInput
    orderBy?: SeatAllocationOrderByWithAggregationInput | SeatAllocationOrderByWithAggregationInput[]
    by: SeatAllocationScalarFieldEnum[] | SeatAllocationScalarFieldEnum
    having?: SeatAllocationScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: SeatAllocationCountAggregateInputType | true
    _min?: SeatAllocationMinAggregateInputType
    _max?: SeatAllocationMaxAggregateInputType
  }

  export type SeatAllocationGroupByOutputType = {
    id: string
    examId: string
    centreId: string
    applicationId: string
    rollNumber: string
    seatNumber: string
    status: $Enums.SeatAllocationStatus
    createdAt: Date
    _count: SeatAllocationCountAggregateOutputType | null
    _min: SeatAllocationMinAggregateOutputType | null
    _max: SeatAllocationMaxAggregateOutputType | null
  }

  type GetSeatAllocationGroupByPayload<T extends SeatAllocationGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<SeatAllocationGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof SeatAllocationGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], SeatAllocationGroupByOutputType[P]>
            : GetScalarType<T[P], SeatAllocationGroupByOutputType[P]>
        }
      >
    >


  export type SeatAllocationSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    examId?: boolean
    centreId?: boolean
    applicationId?: boolean
    rollNumber?: boolean
    seatNumber?: boolean
    status?: boolean
    createdAt?: boolean
    exam?: boolean | ExamDefaultArgs<ExtArgs>
    centre?: boolean | ExamCentreDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["seatAllocation"]>

  export type SeatAllocationSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    examId?: boolean
    centreId?: boolean
    applicationId?: boolean
    rollNumber?: boolean
    seatNumber?: boolean
    status?: boolean
    createdAt?: boolean
    exam?: boolean | ExamDefaultArgs<ExtArgs>
    centre?: boolean | ExamCentreDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["seatAllocation"]>

  export type SeatAllocationSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    examId?: boolean
    centreId?: boolean
    applicationId?: boolean
    rollNumber?: boolean
    seatNumber?: boolean
    status?: boolean
    createdAt?: boolean
    exam?: boolean | ExamDefaultArgs<ExtArgs>
    centre?: boolean | ExamCentreDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["seatAllocation"]>

  export type SeatAllocationSelectScalar = {
    id?: boolean
    examId?: boolean
    centreId?: boolean
    applicationId?: boolean
    rollNumber?: boolean
    seatNumber?: boolean
    status?: boolean
    createdAt?: boolean
  }

  export type SeatAllocationOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "examId" | "centreId" | "applicationId" | "rollNumber" | "seatNumber" | "status" | "createdAt", ExtArgs["result"]["seatAllocation"]>
  export type SeatAllocationInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    exam?: boolean | ExamDefaultArgs<ExtArgs>
    centre?: boolean | ExamCentreDefaultArgs<ExtArgs>
  }
  export type SeatAllocationIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    exam?: boolean | ExamDefaultArgs<ExtArgs>
    centre?: boolean | ExamCentreDefaultArgs<ExtArgs>
  }
  export type SeatAllocationIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    exam?: boolean | ExamDefaultArgs<ExtArgs>
    centre?: boolean | ExamCentreDefaultArgs<ExtArgs>
  }

  export type $SeatAllocationPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "SeatAllocation"
    objects: {
      exam: Prisma.$ExamPayload<ExtArgs>
      centre: Prisma.$ExamCentrePayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      examId: string
      centreId: string
      applicationId: string
      rollNumber: string
      seatNumber: string
      status: $Enums.SeatAllocationStatus
      createdAt: Date
    }, ExtArgs["result"]["seatAllocation"]>
    composites: {}
  }

  type SeatAllocationGetPayload<S extends boolean | null | undefined | SeatAllocationDefaultArgs> = $Result.GetResult<Prisma.$SeatAllocationPayload, S>

  type SeatAllocationCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<SeatAllocationFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: SeatAllocationCountAggregateInputType | true
    }

  export interface SeatAllocationDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, ClientOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['SeatAllocation'], meta: { name: 'SeatAllocation' } }
    /**
     * Find zero or one SeatAllocation that matches the filter.
     * @param {SeatAllocationFindUniqueArgs} args - Arguments to find a SeatAllocation
     * @example
     * // Get one SeatAllocation
     * const seatAllocation = await prisma.seatAllocation.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends SeatAllocationFindUniqueArgs>(args: SelectSubset<T, SeatAllocationFindUniqueArgs<ExtArgs>>): Prisma__SeatAllocationClient<$Result.GetResult<Prisma.$SeatAllocationPayload<ExtArgs>, T, "findUnique", ClientOptions> | null, null, ExtArgs, ClientOptions>

    /**
     * Find one SeatAllocation that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {SeatAllocationFindUniqueOrThrowArgs} args - Arguments to find a SeatAllocation
     * @example
     * // Get one SeatAllocation
     * const seatAllocation = await prisma.seatAllocation.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends SeatAllocationFindUniqueOrThrowArgs>(args: SelectSubset<T, SeatAllocationFindUniqueOrThrowArgs<ExtArgs>>): Prisma__SeatAllocationClient<$Result.GetResult<Prisma.$SeatAllocationPayload<ExtArgs>, T, "findUniqueOrThrow", ClientOptions>, never, ExtArgs, ClientOptions>

    /**
     * Find the first SeatAllocation that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SeatAllocationFindFirstArgs} args - Arguments to find a SeatAllocation
     * @example
     * // Get one SeatAllocation
     * const seatAllocation = await prisma.seatAllocation.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends SeatAllocationFindFirstArgs>(args?: SelectSubset<T, SeatAllocationFindFirstArgs<ExtArgs>>): Prisma__SeatAllocationClient<$Result.GetResult<Prisma.$SeatAllocationPayload<ExtArgs>, T, "findFirst", ClientOptions> | null, null, ExtArgs, ClientOptions>

    /**
     * Find the first SeatAllocation that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SeatAllocationFindFirstOrThrowArgs} args - Arguments to find a SeatAllocation
     * @example
     * // Get one SeatAllocation
     * const seatAllocation = await prisma.seatAllocation.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends SeatAllocationFindFirstOrThrowArgs>(args?: SelectSubset<T, SeatAllocationFindFirstOrThrowArgs<ExtArgs>>): Prisma__SeatAllocationClient<$Result.GetResult<Prisma.$SeatAllocationPayload<ExtArgs>, T, "findFirstOrThrow", ClientOptions>, never, ExtArgs, ClientOptions>

    /**
     * Find zero or more SeatAllocations that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SeatAllocationFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all SeatAllocations
     * const seatAllocations = await prisma.seatAllocation.findMany()
     * 
     * // Get first 10 SeatAllocations
     * const seatAllocations = await prisma.seatAllocation.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const seatAllocationWithIdOnly = await prisma.seatAllocation.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends SeatAllocationFindManyArgs>(args?: SelectSubset<T, SeatAllocationFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$SeatAllocationPayload<ExtArgs>, T, "findMany", ClientOptions>>

    /**
     * Create a SeatAllocation.
     * @param {SeatAllocationCreateArgs} args - Arguments to create a SeatAllocation.
     * @example
     * // Create one SeatAllocation
     * const SeatAllocation = await prisma.seatAllocation.create({
     *   data: {
     *     // ... data to create a SeatAllocation
     *   }
     * })
     * 
     */
    create<T extends SeatAllocationCreateArgs>(args: SelectSubset<T, SeatAllocationCreateArgs<ExtArgs>>): Prisma__SeatAllocationClient<$Result.GetResult<Prisma.$SeatAllocationPayload<ExtArgs>, T, "create", ClientOptions>, never, ExtArgs, ClientOptions>

    /**
     * Create many SeatAllocations.
     * @param {SeatAllocationCreateManyArgs} args - Arguments to create many SeatAllocations.
     * @example
     * // Create many SeatAllocations
     * const seatAllocation = await prisma.seatAllocation.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends SeatAllocationCreateManyArgs>(args?: SelectSubset<T, SeatAllocationCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many SeatAllocations and returns the data saved in the database.
     * @param {SeatAllocationCreateManyAndReturnArgs} args - Arguments to create many SeatAllocations.
     * @example
     * // Create many SeatAllocations
     * const seatAllocation = await prisma.seatAllocation.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many SeatAllocations and only return the `id`
     * const seatAllocationWithIdOnly = await prisma.seatAllocation.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends SeatAllocationCreateManyAndReturnArgs>(args?: SelectSubset<T, SeatAllocationCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$SeatAllocationPayload<ExtArgs>, T, "createManyAndReturn", ClientOptions>>

    /**
     * Delete a SeatAllocation.
     * @param {SeatAllocationDeleteArgs} args - Arguments to delete one SeatAllocation.
     * @example
     * // Delete one SeatAllocation
     * const SeatAllocation = await prisma.seatAllocation.delete({
     *   where: {
     *     // ... filter to delete one SeatAllocation
     *   }
     * })
     * 
     */
    delete<T extends SeatAllocationDeleteArgs>(args: SelectSubset<T, SeatAllocationDeleteArgs<ExtArgs>>): Prisma__SeatAllocationClient<$Result.GetResult<Prisma.$SeatAllocationPayload<ExtArgs>, T, "delete", ClientOptions>, never, ExtArgs, ClientOptions>

    /**
     * Update one SeatAllocation.
     * @param {SeatAllocationUpdateArgs} args - Arguments to update one SeatAllocation.
     * @example
     * // Update one SeatAllocation
     * const seatAllocation = await prisma.seatAllocation.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends SeatAllocationUpdateArgs>(args: SelectSubset<T, SeatAllocationUpdateArgs<ExtArgs>>): Prisma__SeatAllocationClient<$Result.GetResult<Prisma.$SeatAllocationPayload<ExtArgs>, T, "update", ClientOptions>, never, ExtArgs, ClientOptions>

    /**
     * Delete zero or more SeatAllocations.
     * @param {SeatAllocationDeleteManyArgs} args - Arguments to filter SeatAllocations to delete.
     * @example
     * // Delete a few SeatAllocations
     * const { count } = await prisma.seatAllocation.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends SeatAllocationDeleteManyArgs>(args?: SelectSubset<T, SeatAllocationDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more SeatAllocations.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SeatAllocationUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many SeatAllocations
     * const seatAllocation = await prisma.seatAllocation.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends SeatAllocationUpdateManyArgs>(args: SelectSubset<T, SeatAllocationUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more SeatAllocations and returns the data updated in the database.
     * @param {SeatAllocationUpdateManyAndReturnArgs} args - Arguments to update many SeatAllocations.
     * @example
     * // Update many SeatAllocations
     * const seatAllocation = await prisma.seatAllocation.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more SeatAllocations and only return the `id`
     * const seatAllocationWithIdOnly = await prisma.seatAllocation.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends SeatAllocationUpdateManyAndReturnArgs>(args: SelectSubset<T, SeatAllocationUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$SeatAllocationPayload<ExtArgs>, T, "updateManyAndReturn", ClientOptions>>

    /**
     * Create or update one SeatAllocation.
     * @param {SeatAllocationUpsertArgs} args - Arguments to update or create a SeatAllocation.
     * @example
     * // Update or create a SeatAllocation
     * const seatAllocation = await prisma.seatAllocation.upsert({
     *   create: {
     *     // ... data to create a SeatAllocation
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the SeatAllocation we want to update
     *   }
     * })
     */
    upsert<T extends SeatAllocationUpsertArgs>(args: SelectSubset<T, SeatAllocationUpsertArgs<ExtArgs>>): Prisma__SeatAllocationClient<$Result.GetResult<Prisma.$SeatAllocationPayload<ExtArgs>, T, "upsert", ClientOptions>, never, ExtArgs, ClientOptions>


    /**
     * Count the number of SeatAllocations.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SeatAllocationCountArgs} args - Arguments to filter SeatAllocations to count.
     * @example
     * // Count the number of SeatAllocations
     * const count = await prisma.seatAllocation.count({
     *   where: {
     *     // ... the filter for the SeatAllocations we want to count
     *   }
     * })
    **/
    count<T extends SeatAllocationCountArgs>(
      args?: Subset<T, SeatAllocationCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], SeatAllocationCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a SeatAllocation.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SeatAllocationAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends SeatAllocationAggregateArgs>(args: Subset<T, SeatAllocationAggregateArgs>): Prisma.PrismaPromise<GetSeatAllocationAggregateType<T>>

    /**
     * Group by SeatAllocation.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SeatAllocationGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends SeatAllocationGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: SeatAllocationGroupByArgs['orderBy'] }
        : { orderBy?: SeatAllocationGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, SeatAllocationGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetSeatAllocationGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the SeatAllocation model
   */
  readonly fields: SeatAllocationFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for SeatAllocation.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__SeatAllocationClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, ClientOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    exam<T extends ExamDefaultArgs<ExtArgs> = {}>(args?: Subset<T, ExamDefaultArgs<ExtArgs>>): Prisma__ExamClient<$Result.GetResult<Prisma.$ExamPayload<ExtArgs>, T, "findUniqueOrThrow", ClientOptions> | Null, Null, ExtArgs, ClientOptions>
    centre<T extends ExamCentreDefaultArgs<ExtArgs> = {}>(args?: Subset<T, ExamCentreDefaultArgs<ExtArgs>>): Prisma__ExamCentreClient<$Result.GetResult<Prisma.$ExamCentrePayload<ExtArgs>, T, "findUniqueOrThrow", ClientOptions> | Null, Null, ExtArgs, ClientOptions>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the SeatAllocation model
   */ 
  interface SeatAllocationFieldRefs {
    readonly id: FieldRef<"SeatAllocation", 'String'>
    readonly examId: FieldRef<"SeatAllocation", 'String'>
    readonly centreId: FieldRef<"SeatAllocation", 'String'>
    readonly applicationId: FieldRef<"SeatAllocation", 'String'>
    readonly rollNumber: FieldRef<"SeatAllocation", 'String'>
    readonly seatNumber: FieldRef<"SeatAllocation", 'String'>
    readonly status: FieldRef<"SeatAllocation", 'SeatAllocationStatus'>
    readonly createdAt: FieldRef<"SeatAllocation", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * SeatAllocation findUnique
   */
  export type SeatAllocationFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SeatAllocation
     */
    select?: SeatAllocationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the SeatAllocation
     */
    omit?: SeatAllocationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SeatAllocationInclude<ExtArgs> | null
    /**
     * Filter, which SeatAllocation to fetch.
     */
    where: SeatAllocationWhereUniqueInput
  }

  /**
   * SeatAllocation findUniqueOrThrow
   */
  export type SeatAllocationFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SeatAllocation
     */
    select?: SeatAllocationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the SeatAllocation
     */
    omit?: SeatAllocationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SeatAllocationInclude<ExtArgs> | null
    /**
     * Filter, which SeatAllocation to fetch.
     */
    where: SeatAllocationWhereUniqueInput
  }

  /**
   * SeatAllocation findFirst
   */
  export type SeatAllocationFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SeatAllocation
     */
    select?: SeatAllocationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the SeatAllocation
     */
    omit?: SeatAllocationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SeatAllocationInclude<ExtArgs> | null
    /**
     * Filter, which SeatAllocation to fetch.
     */
    where?: SeatAllocationWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of SeatAllocations to fetch.
     */
    orderBy?: SeatAllocationOrderByWithRelationInput | SeatAllocationOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for SeatAllocations.
     */
    cursor?: SeatAllocationWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` SeatAllocations from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` SeatAllocations.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of SeatAllocations.
     */
    distinct?: SeatAllocationScalarFieldEnum | SeatAllocationScalarFieldEnum[]
  }

  /**
   * SeatAllocation findFirstOrThrow
   */
  export type SeatAllocationFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SeatAllocation
     */
    select?: SeatAllocationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the SeatAllocation
     */
    omit?: SeatAllocationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SeatAllocationInclude<ExtArgs> | null
    /**
     * Filter, which SeatAllocation to fetch.
     */
    where?: SeatAllocationWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of SeatAllocations to fetch.
     */
    orderBy?: SeatAllocationOrderByWithRelationInput | SeatAllocationOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for SeatAllocations.
     */
    cursor?: SeatAllocationWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` SeatAllocations from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` SeatAllocations.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of SeatAllocations.
     */
    distinct?: SeatAllocationScalarFieldEnum | SeatAllocationScalarFieldEnum[]
  }

  /**
   * SeatAllocation findMany
   */
  export type SeatAllocationFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SeatAllocation
     */
    select?: SeatAllocationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the SeatAllocation
     */
    omit?: SeatAllocationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SeatAllocationInclude<ExtArgs> | null
    /**
     * Filter, which SeatAllocations to fetch.
     */
    where?: SeatAllocationWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of SeatAllocations to fetch.
     */
    orderBy?: SeatAllocationOrderByWithRelationInput | SeatAllocationOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing SeatAllocations.
     */
    cursor?: SeatAllocationWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` SeatAllocations from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` SeatAllocations.
     */
    skip?: number
    distinct?: SeatAllocationScalarFieldEnum | SeatAllocationScalarFieldEnum[]
  }

  /**
   * SeatAllocation create
   */
  export type SeatAllocationCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SeatAllocation
     */
    select?: SeatAllocationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the SeatAllocation
     */
    omit?: SeatAllocationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SeatAllocationInclude<ExtArgs> | null
    /**
     * The data needed to create a SeatAllocation.
     */
    data: XOR<SeatAllocationCreateInput, SeatAllocationUncheckedCreateInput>
  }

  /**
   * SeatAllocation createMany
   */
  export type SeatAllocationCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many SeatAllocations.
     */
    data: SeatAllocationCreateManyInput | SeatAllocationCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * SeatAllocation createManyAndReturn
   */
  export type SeatAllocationCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SeatAllocation
     */
    select?: SeatAllocationSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the SeatAllocation
     */
    omit?: SeatAllocationOmit<ExtArgs> | null
    /**
     * The data used to create many SeatAllocations.
     */
    data: SeatAllocationCreateManyInput | SeatAllocationCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SeatAllocationIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * SeatAllocation update
   */
  export type SeatAllocationUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SeatAllocation
     */
    select?: SeatAllocationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the SeatAllocation
     */
    omit?: SeatAllocationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SeatAllocationInclude<ExtArgs> | null
    /**
     * The data needed to update a SeatAllocation.
     */
    data: XOR<SeatAllocationUpdateInput, SeatAllocationUncheckedUpdateInput>
    /**
     * Choose, which SeatAllocation to update.
     */
    where: SeatAllocationWhereUniqueInput
  }

  /**
   * SeatAllocation updateMany
   */
  export type SeatAllocationUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update SeatAllocations.
     */
    data: XOR<SeatAllocationUpdateManyMutationInput, SeatAllocationUncheckedUpdateManyInput>
    /**
     * Filter which SeatAllocations to update
     */
    where?: SeatAllocationWhereInput
    /**
     * Limit how many SeatAllocations to update.
     */
    limit?: number
  }

  /**
   * SeatAllocation updateManyAndReturn
   */
  export type SeatAllocationUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SeatAllocation
     */
    select?: SeatAllocationSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the SeatAllocation
     */
    omit?: SeatAllocationOmit<ExtArgs> | null
    /**
     * The data used to update SeatAllocations.
     */
    data: XOR<SeatAllocationUpdateManyMutationInput, SeatAllocationUncheckedUpdateManyInput>
    /**
     * Filter which SeatAllocations to update
     */
    where?: SeatAllocationWhereInput
    /**
     * Limit how many SeatAllocations to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SeatAllocationIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * SeatAllocation upsert
   */
  export type SeatAllocationUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SeatAllocation
     */
    select?: SeatAllocationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the SeatAllocation
     */
    omit?: SeatAllocationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SeatAllocationInclude<ExtArgs> | null
    /**
     * The filter to search for the SeatAllocation to update in case it exists.
     */
    where: SeatAllocationWhereUniqueInput
    /**
     * In case the SeatAllocation found by the `where` argument doesn't exist, create a new SeatAllocation with this data.
     */
    create: XOR<SeatAllocationCreateInput, SeatAllocationUncheckedCreateInput>
    /**
     * In case the SeatAllocation was found with the provided `where` argument, update it with this data.
     */
    update: XOR<SeatAllocationUpdateInput, SeatAllocationUncheckedUpdateInput>
  }

  /**
   * SeatAllocation delete
   */
  export type SeatAllocationDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SeatAllocation
     */
    select?: SeatAllocationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the SeatAllocation
     */
    omit?: SeatAllocationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SeatAllocationInclude<ExtArgs> | null
    /**
     * Filter which SeatAllocation to delete.
     */
    where: SeatAllocationWhereUniqueInput
  }

  /**
   * SeatAllocation deleteMany
   */
  export type SeatAllocationDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which SeatAllocations to delete
     */
    where?: SeatAllocationWhereInput
    /**
     * Limit how many SeatAllocations to delete.
     */
    limit?: number
  }

  /**
   * SeatAllocation without action
   */
  export type SeatAllocationDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SeatAllocation
     */
    select?: SeatAllocationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the SeatAllocation
     */
    omit?: SeatAllocationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SeatAllocationInclude<ExtArgs> | null
  }


  /**
   * Model AdmitCard
   */

  export type AggregateAdmitCard = {
    _count: AdmitCardCountAggregateOutputType | null
    _min: AdmitCardMinAggregateOutputType | null
    _max: AdmitCardMaxAggregateOutputType | null
  }

  export type AdmitCardMinAggregateOutputType = {
    id: string | null
    applicationId: string | null
    rollNumber: string | null
    storageKey: string | null
    qrPayload: string | null
    qrSignature: string | null
    issuedAt: Date | null
  }

  export type AdmitCardMaxAggregateOutputType = {
    id: string | null
    applicationId: string | null
    rollNumber: string | null
    storageKey: string | null
    qrPayload: string | null
    qrSignature: string | null
    issuedAt: Date | null
  }

  export type AdmitCardCountAggregateOutputType = {
    id: number
    applicationId: number
    rollNumber: number
    storageKey: number
    qrPayload: number
    qrSignature: number
    issuedAt: number
    _all: number
  }


  export type AdmitCardMinAggregateInputType = {
    id?: true
    applicationId?: true
    rollNumber?: true
    storageKey?: true
    qrPayload?: true
    qrSignature?: true
    issuedAt?: true
  }

  export type AdmitCardMaxAggregateInputType = {
    id?: true
    applicationId?: true
    rollNumber?: true
    storageKey?: true
    qrPayload?: true
    qrSignature?: true
    issuedAt?: true
  }

  export type AdmitCardCountAggregateInputType = {
    id?: true
    applicationId?: true
    rollNumber?: true
    storageKey?: true
    qrPayload?: true
    qrSignature?: true
    issuedAt?: true
    _all?: true
  }

  export type AdmitCardAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which AdmitCard to aggregate.
     */
    where?: AdmitCardWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of AdmitCards to fetch.
     */
    orderBy?: AdmitCardOrderByWithRelationInput | AdmitCardOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: AdmitCardWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` AdmitCards from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` AdmitCards.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned AdmitCards
    **/
    _count?: true | AdmitCardCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: AdmitCardMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: AdmitCardMaxAggregateInputType
  }

  export type GetAdmitCardAggregateType<T extends AdmitCardAggregateArgs> = {
        [P in keyof T & keyof AggregateAdmitCard]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateAdmitCard[P]>
      : GetScalarType<T[P], AggregateAdmitCard[P]>
  }




  export type AdmitCardGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: AdmitCardWhereInput
    orderBy?: AdmitCardOrderByWithAggregationInput | AdmitCardOrderByWithAggregationInput[]
    by: AdmitCardScalarFieldEnum[] | AdmitCardScalarFieldEnum
    having?: AdmitCardScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: AdmitCardCountAggregateInputType | true
    _min?: AdmitCardMinAggregateInputType
    _max?: AdmitCardMaxAggregateInputType
  }

  export type AdmitCardGroupByOutputType = {
    id: string
    applicationId: string
    rollNumber: string
    storageKey: string
    qrPayload: string
    qrSignature: string
    issuedAt: Date
    _count: AdmitCardCountAggregateOutputType | null
    _min: AdmitCardMinAggregateOutputType | null
    _max: AdmitCardMaxAggregateOutputType | null
  }

  type GetAdmitCardGroupByPayload<T extends AdmitCardGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<AdmitCardGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof AdmitCardGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], AdmitCardGroupByOutputType[P]>
            : GetScalarType<T[P], AdmitCardGroupByOutputType[P]>
        }
      >
    >


  export type AdmitCardSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    applicationId?: boolean
    rollNumber?: boolean
    storageKey?: boolean
    qrPayload?: boolean
    qrSignature?: boolean
    issuedAt?: boolean
  }, ExtArgs["result"]["admitCard"]>

  export type AdmitCardSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    applicationId?: boolean
    rollNumber?: boolean
    storageKey?: boolean
    qrPayload?: boolean
    qrSignature?: boolean
    issuedAt?: boolean
  }, ExtArgs["result"]["admitCard"]>

  export type AdmitCardSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    applicationId?: boolean
    rollNumber?: boolean
    storageKey?: boolean
    qrPayload?: boolean
    qrSignature?: boolean
    issuedAt?: boolean
  }, ExtArgs["result"]["admitCard"]>

  export type AdmitCardSelectScalar = {
    id?: boolean
    applicationId?: boolean
    rollNumber?: boolean
    storageKey?: boolean
    qrPayload?: boolean
    qrSignature?: boolean
    issuedAt?: boolean
  }

  export type AdmitCardOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "applicationId" | "rollNumber" | "storageKey" | "qrPayload" | "qrSignature" | "issuedAt", ExtArgs["result"]["admitCard"]>

  export type $AdmitCardPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "AdmitCard"
    objects: {}
    scalars: $Extensions.GetPayloadResult<{
      id: string
      applicationId: string
      rollNumber: string
      storageKey: string
      qrPayload: string
      qrSignature: string
      issuedAt: Date
    }, ExtArgs["result"]["admitCard"]>
    composites: {}
  }

  type AdmitCardGetPayload<S extends boolean | null | undefined | AdmitCardDefaultArgs> = $Result.GetResult<Prisma.$AdmitCardPayload, S>

  type AdmitCardCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<AdmitCardFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: AdmitCardCountAggregateInputType | true
    }

  export interface AdmitCardDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, ClientOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['AdmitCard'], meta: { name: 'AdmitCard' } }
    /**
     * Find zero or one AdmitCard that matches the filter.
     * @param {AdmitCardFindUniqueArgs} args - Arguments to find a AdmitCard
     * @example
     * // Get one AdmitCard
     * const admitCard = await prisma.admitCard.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends AdmitCardFindUniqueArgs>(args: SelectSubset<T, AdmitCardFindUniqueArgs<ExtArgs>>): Prisma__AdmitCardClient<$Result.GetResult<Prisma.$AdmitCardPayload<ExtArgs>, T, "findUnique", ClientOptions> | null, null, ExtArgs, ClientOptions>

    /**
     * Find one AdmitCard that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {AdmitCardFindUniqueOrThrowArgs} args - Arguments to find a AdmitCard
     * @example
     * // Get one AdmitCard
     * const admitCard = await prisma.admitCard.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends AdmitCardFindUniqueOrThrowArgs>(args: SelectSubset<T, AdmitCardFindUniqueOrThrowArgs<ExtArgs>>): Prisma__AdmitCardClient<$Result.GetResult<Prisma.$AdmitCardPayload<ExtArgs>, T, "findUniqueOrThrow", ClientOptions>, never, ExtArgs, ClientOptions>

    /**
     * Find the first AdmitCard that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AdmitCardFindFirstArgs} args - Arguments to find a AdmitCard
     * @example
     * // Get one AdmitCard
     * const admitCard = await prisma.admitCard.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends AdmitCardFindFirstArgs>(args?: SelectSubset<T, AdmitCardFindFirstArgs<ExtArgs>>): Prisma__AdmitCardClient<$Result.GetResult<Prisma.$AdmitCardPayload<ExtArgs>, T, "findFirst", ClientOptions> | null, null, ExtArgs, ClientOptions>

    /**
     * Find the first AdmitCard that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AdmitCardFindFirstOrThrowArgs} args - Arguments to find a AdmitCard
     * @example
     * // Get one AdmitCard
     * const admitCard = await prisma.admitCard.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends AdmitCardFindFirstOrThrowArgs>(args?: SelectSubset<T, AdmitCardFindFirstOrThrowArgs<ExtArgs>>): Prisma__AdmitCardClient<$Result.GetResult<Prisma.$AdmitCardPayload<ExtArgs>, T, "findFirstOrThrow", ClientOptions>, never, ExtArgs, ClientOptions>

    /**
     * Find zero or more AdmitCards that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AdmitCardFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all AdmitCards
     * const admitCards = await prisma.admitCard.findMany()
     * 
     * // Get first 10 AdmitCards
     * const admitCards = await prisma.admitCard.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const admitCardWithIdOnly = await prisma.admitCard.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends AdmitCardFindManyArgs>(args?: SelectSubset<T, AdmitCardFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$AdmitCardPayload<ExtArgs>, T, "findMany", ClientOptions>>

    /**
     * Create a AdmitCard.
     * @param {AdmitCardCreateArgs} args - Arguments to create a AdmitCard.
     * @example
     * // Create one AdmitCard
     * const AdmitCard = await prisma.admitCard.create({
     *   data: {
     *     // ... data to create a AdmitCard
     *   }
     * })
     * 
     */
    create<T extends AdmitCardCreateArgs>(args: SelectSubset<T, AdmitCardCreateArgs<ExtArgs>>): Prisma__AdmitCardClient<$Result.GetResult<Prisma.$AdmitCardPayload<ExtArgs>, T, "create", ClientOptions>, never, ExtArgs, ClientOptions>

    /**
     * Create many AdmitCards.
     * @param {AdmitCardCreateManyArgs} args - Arguments to create many AdmitCards.
     * @example
     * // Create many AdmitCards
     * const admitCard = await prisma.admitCard.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends AdmitCardCreateManyArgs>(args?: SelectSubset<T, AdmitCardCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many AdmitCards and returns the data saved in the database.
     * @param {AdmitCardCreateManyAndReturnArgs} args - Arguments to create many AdmitCards.
     * @example
     * // Create many AdmitCards
     * const admitCard = await prisma.admitCard.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many AdmitCards and only return the `id`
     * const admitCardWithIdOnly = await prisma.admitCard.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends AdmitCardCreateManyAndReturnArgs>(args?: SelectSubset<T, AdmitCardCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$AdmitCardPayload<ExtArgs>, T, "createManyAndReturn", ClientOptions>>

    /**
     * Delete a AdmitCard.
     * @param {AdmitCardDeleteArgs} args - Arguments to delete one AdmitCard.
     * @example
     * // Delete one AdmitCard
     * const AdmitCard = await prisma.admitCard.delete({
     *   where: {
     *     // ... filter to delete one AdmitCard
     *   }
     * })
     * 
     */
    delete<T extends AdmitCardDeleteArgs>(args: SelectSubset<T, AdmitCardDeleteArgs<ExtArgs>>): Prisma__AdmitCardClient<$Result.GetResult<Prisma.$AdmitCardPayload<ExtArgs>, T, "delete", ClientOptions>, never, ExtArgs, ClientOptions>

    /**
     * Update one AdmitCard.
     * @param {AdmitCardUpdateArgs} args - Arguments to update one AdmitCard.
     * @example
     * // Update one AdmitCard
     * const admitCard = await prisma.admitCard.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends AdmitCardUpdateArgs>(args: SelectSubset<T, AdmitCardUpdateArgs<ExtArgs>>): Prisma__AdmitCardClient<$Result.GetResult<Prisma.$AdmitCardPayload<ExtArgs>, T, "update", ClientOptions>, never, ExtArgs, ClientOptions>

    /**
     * Delete zero or more AdmitCards.
     * @param {AdmitCardDeleteManyArgs} args - Arguments to filter AdmitCards to delete.
     * @example
     * // Delete a few AdmitCards
     * const { count } = await prisma.admitCard.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends AdmitCardDeleteManyArgs>(args?: SelectSubset<T, AdmitCardDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more AdmitCards.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AdmitCardUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many AdmitCards
     * const admitCard = await prisma.admitCard.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends AdmitCardUpdateManyArgs>(args: SelectSubset<T, AdmitCardUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more AdmitCards and returns the data updated in the database.
     * @param {AdmitCardUpdateManyAndReturnArgs} args - Arguments to update many AdmitCards.
     * @example
     * // Update many AdmitCards
     * const admitCard = await prisma.admitCard.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more AdmitCards and only return the `id`
     * const admitCardWithIdOnly = await prisma.admitCard.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends AdmitCardUpdateManyAndReturnArgs>(args: SelectSubset<T, AdmitCardUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$AdmitCardPayload<ExtArgs>, T, "updateManyAndReturn", ClientOptions>>

    /**
     * Create or update one AdmitCard.
     * @param {AdmitCardUpsertArgs} args - Arguments to update or create a AdmitCard.
     * @example
     * // Update or create a AdmitCard
     * const admitCard = await prisma.admitCard.upsert({
     *   create: {
     *     // ... data to create a AdmitCard
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the AdmitCard we want to update
     *   }
     * })
     */
    upsert<T extends AdmitCardUpsertArgs>(args: SelectSubset<T, AdmitCardUpsertArgs<ExtArgs>>): Prisma__AdmitCardClient<$Result.GetResult<Prisma.$AdmitCardPayload<ExtArgs>, T, "upsert", ClientOptions>, never, ExtArgs, ClientOptions>


    /**
     * Count the number of AdmitCards.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AdmitCardCountArgs} args - Arguments to filter AdmitCards to count.
     * @example
     * // Count the number of AdmitCards
     * const count = await prisma.admitCard.count({
     *   where: {
     *     // ... the filter for the AdmitCards we want to count
     *   }
     * })
    **/
    count<T extends AdmitCardCountArgs>(
      args?: Subset<T, AdmitCardCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], AdmitCardCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a AdmitCard.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AdmitCardAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends AdmitCardAggregateArgs>(args: Subset<T, AdmitCardAggregateArgs>): Prisma.PrismaPromise<GetAdmitCardAggregateType<T>>

    /**
     * Group by AdmitCard.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AdmitCardGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends AdmitCardGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: AdmitCardGroupByArgs['orderBy'] }
        : { orderBy?: AdmitCardGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, AdmitCardGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetAdmitCardGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the AdmitCard model
   */
  readonly fields: AdmitCardFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for AdmitCard.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__AdmitCardClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, ClientOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the AdmitCard model
   */ 
  interface AdmitCardFieldRefs {
    readonly id: FieldRef<"AdmitCard", 'String'>
    readonly applicationId: FieldRef<"AdmitCard", 'String'>
    readonly rollNumber: FieldRef<"AdmitCard", 'String'>
    readonly storageKey: FieldRef<"AdmitCard", 'String'>
    readonly qrPayload: FieldRef<"AdmitCard", 'String'>
    readonly qrSignature: FieldRef<"AdmitCard", 'String'>
    readonly issuedAt: FieldRef<"AdmitCard", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * AdmitCard findUnique
   */
  export type AdmitCardFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AdmitCard
     */
    select?: AdmitCardSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AdmitCard
     */
    omit?: AdmitCardOmit<ExtArgs> | null
    /**
     * Filter, which AdmitCard to fetch.
     */
    where: AdmitCardWhereUniqueInput
  }

  /**
   * AdmitCard findUniqueOrThrow
   */
  export type AdmitCardFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AdmitCard
     */
    select?: AdmitCardSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AdmitCard
     */
    omit?: AdmitCardOmit<ExtArgs> | null
    /**
     * Filter, which AdmitCard to fetch.
     */
    where: AdmitCardWhereUniqueInput
  }

  /**
   * AdmitCard findFirst
   */
  export type AdmitCardFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AdmitCard
     */
    select?: AdmitCardSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AdmitCard
     */
    omit?: AdmitCardOmit<ExtArgs> | null
    /**
     * Filter, which AdmitCard to fetch.
     */
    where?: AdmitCardWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of AdmitCards to fetch.
     */
    orderBy?: AdmitCardOrderByWithRelationInput | AdmitCardOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for AdmitCards.
     */
    cursor?: AdmitCardWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` AdmitCards from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` AdmitCards.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of AdmitCards.
     */
    distinct?: AdmitCardScalarFieldEnum | AdmitCardScalarFieldEnum[]
  }

  /**
   * AdmitCard findFirstOrThrow
   */
  export type AdmitCardFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AdmitCard
     */
    select?: AdmitCardSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AdmitCard
     */
    omit?: AdmitCardOmit<ExtArgs> | null
    /**
     * Filter, which AdmitCard to fetch.
     */
    where?: AdmitCardWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of AdmitCards to fetch.
     */
    orderBy?: AdmitCardOrderByWithRelationInput | AdmitCardOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for AdmitCards.
     */
    cursor?: AdmitCardWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` AdmitCards from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` AdmitCards.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of AdmitCards.
     */
    distinct?: AdmitCardScalarFieldEnum | AdmitCardScalarFieldEnum[]
  }

  /**
   * AdmitCard findMany
   */
  export type AdmitCardFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AdmitCard
     */
    select?: AdmitCardSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AdmitCard
     */
    omit?: AdmitCardOmit<ExtArgs> | null
    /**
     * Filter, which AdmitCards to fetch.
     */
    where?: AdmitCardWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of AdmitCards to fetch.
     */
    orderBy?: AdmitCardOrderByWithRelationInput | AdmitCardOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing AdmitCards.
     */
    cursor?: AdmitCardWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` AdmitCards from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` AdmitCards.
     */
    skip?: number
    distinct?: AdmitCardScalarFieldEnum | AdmitCardScalarFieldEnum[]
  }

  /**
   * AdmitCard create
   */
  export type AdmitCardCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AdmitCard
     */
    select?: AdmitCardSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AdmitCard
     */
    omit?: AdmitCardOmit<ExtArgs> | null
    /**
     * The data needed to create a AdmitCard.
     */
    data: XOR<AdmitCardCreateInput, AdmitCardUncheckedCreateInput>
  }

  /**
   * AdmitCard createMany
   */
  export type AdmitCardCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many AdmitCards.
     */
    data: AdmitCardCreateManyInput | AdmitCardCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * AdmitCard createManyAndReturn
   */
  export type AdmitCardCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AdmitCard
     */
    select?: AdmitCardSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the AdmitCard
     */
    omit?: AdmitCardOmit<ExtArgs> | null
    /**
     * The data used to create many AdmitCards.
     */
    data: AdmitCardCreateManyInput | AdmitCardCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * AdmitCard update
   */
  export type AdmitCardUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AdmitCard
     */
    select?: AdmitCardSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AdmitCard
     */
    omit?: AdmitCardOmit<ExtArgs> | null
    /**
     * The data needed to update a AdmitCard.
     */
    data: XOR<AdmitCardUpdateInput, AdmitCardUncheckedUpdateInput>
    /**
     * Choose, which AdmitCard to update.
     */
    where: AdmitCardWhereUniqueInput
  }

  /**
   * AdmitCard updateMany
   */
  export type AdmitCardUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update AdmitCards.
     */
    data: XOR<AdmitCardUpdateManyMutationInput, AdmitCardUncheckedUpdateManyInput>
    /**
     * Filter which AdmitCards to update
     */
    where?: AdmitCardWhereInput
    /**
     * Limit how many AdmitCards to update.
     */
    limit?: number
  }

  /**
   * AdmitCard updateManyAndReturn
   */
  export type AdmitCardUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AdmitCard
     */
    select?: AdmitCardSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the AdmitCard
     */
    omit?: AdmitCardOmit<ExtArgs> | null
    /**
     * The data used to update AdmitCards.
     */
    data: XOR<AdmitCardUpdateManyMutationInput, AdmitCardUncheckedUpdateManyInput>
    /**
     * Filter which AdmitCards to update
     */
    where?: AdmitCardWhereInput
    /**
     * Limit how many AdmitCards to update.
     */
    limit?: number
  }

  /**
   * AdmitCard upsert
   */
  export type AdmitCardUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AdmitCard
     */
    select?: AdmitCardSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AdmitCard
     */
    omit?: AdmitCardOmit<ExtArgs> | null
    /**
     * The filter to search for the AdmitCard to update in case it exists.
     */
    where: AdmitCardWhereUniqueInput
    /**
     * In case the AdmitCard found by the `where` argument doesn't exist, create a new AdmitCard with this data.
     */
    create: XOR<AdmitCardCreateInput, AdmitCardUncheckedCreateInput>
    /**
     * In case the AdmitCard was found with the provided `where` argument, update it with this data.
     */
    update: XOR<AdmitCardUpdateInput, AdmitCardUncheckedUpdateInput>
  }

  /**
   * AdmitCard delete
   */
  export type AdmitCardDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AdmitCard
     */
    select?: AdmitCardSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AdmitCard
     */
    omit?: AdmitCardOmit<ExtArgs> | null
    /**
     * Filter which AdmitCard to delete.
     */
    where: AdmitCardWhereUniqueInput
  }

  /**
   * AdmitCard deleteMany
   */
  export type AdmitCardDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which AdmitCards to delete
     */
    where?: AdmitCardWhereInput
    /**
     * Limit how many AdmitCards to delete.
     */
    limit?: number
  }

  /**
   * AdmitCard without action
   */
  export type AdmitCardDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AdmitCard
     */
    select?: AdmitCardSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AdmitCard
     */
    omit?: AdmitCardOmit<ExtArgs> | null
  }


  /**
   * Model AnswerSheet
   */

  export type AggregateAnswerSheet = {
    _count: AnswerSheetCountAggregateOutputType | null
    _min: AnswerSheetMinAggregateOutputType | null
    _max: AnswerSheetMaxAggregateOutputType | null
  }

  export type AnswerSheetMinAggregateOutputType = {
    id: string | null
    examId: string | null
    applicationId: string | null
    rollNumber: string | null
    storageKey: string | null
    status: $Enums.AnswerSheetStatus | null
    uploadedAt: Date | null
  }

  export type AnswerSheetMaxAggregateOutputType = {
    id: string | null
    examId: string | null
    applicationId: string | null
    rollNumber: string | null
    storageKey: string | null
    status: $Enums.AnswerSheetStatus | null
    uploadedAt: Date | null
  }

  export type AnswerSheetCountAggregateOutputType = {
    id: number
    examId: number
    applicationId: number
    rollNumber: number
    storageKey: number
    status: number
    uploadedAt: number
    _all: number
  }


  export type AnswerSheetMinAggregateInputType = {
    id?: true
    examId?: true
    applicationId?: true
    rollNumber?: true
    storageKey?: true
    status?: true
    uploadedAt?: true
  }

  export type AnswerSheetMaxAggregateInputType = {
    id?: true
    examId?: true
    applicationId?: true
    rollNumber?: true
    storageKey?: true
    status?: true
    uploadedAt?: true
  }

  export type AnswerSheetCountAggregateInputType = {
    id?: true
    examId?: true
    applicationId?: true
    rollNumber?: true
    storageKey?: true
    status?: true
    uploadedAt?: true
    _all?: true
  }

  export type AnswerSheetAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which AnswerSheet to aggregate.
     */
    where?: AnswerSheetWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of AnswerSheets to fetch.
     */
    orderBy?: AnswerSheetOrderByWithRelationInput | AnswerSheetOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: AnswerSheetWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` AnswerSheets from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` AnswerSheets.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned AnswerSheets
    **/
    _count?: true | AnswerSheetCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: AnswerSheetMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: AnswerSheetMaxAggregateInputType
  }

  export type GetAnswerSheetAggregateType<T extends AnswerSheetAggregateArgs> = {
        [P in keyof T & keyof AggregateAnswerSheet]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateAnswerSheet[P]>
      : GetScalarType<T[P], AggregateAnswerSheet[P]>
  }




  export type AnswerSheetGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: AnswerSheetWhereInput
    orderBy?: AnswerSheetOrderByWithAggregationInput | AnswerSheetOrderByWithAggregationInput[]
    by: AnswerSheetScalarFieldEnum[] | AnswerSheetScalarFieldEnum
    having?: AnswerSheetScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: AnswerSheetCountAggregateInputType | true
    _min?: AnswerSheetMinAggregateInputType
    _max?: AnswerSheetMaxAggregateInputType
  }

  export type AnswerSheetGroupByOutputType = {
    id: string
    examId: string
    applicationId: string
    rollNumber: string
    storageKey: string
    status: $Enums.AnswerSheetStatus
    uploadedAt: Date
    _count: AnswerSheetCountAggregateOutputType | null
    _min: AnswerSheetMinAggregateOutputType | null
    _max: AnswerSheetMaxAggregateOutputType | null
  }

  type GetAnswerSheetGroupByPayload<T extends AnswerSheetGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<AnswerSheetGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof AnswerSheetGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], AnswerSheetGroupByOutputType[P]>
            : GetScalarType<T[P], AnswerSheetGroupByOutputType[P]>
        }
      >
    >


  export type AnswerSheetSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    examId?: boolean
    applicationId?: boolean
    rollNumber?: boolean
    storageKey?: boolean
    status?: boolean
    uploadedAt?: boolean
    exam?: boolean | ExamDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["answerSheet"]>

  export type AnswerSheetSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    examId?: boolean
    applicationId?: boolean
    rollNumber?: boolean
    storageKey?: boolean
    status?: boolean
    uploadedAt?: boolean
    exam?: boolean | ExamDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["answerSheet"]>

  export type AnswerSheetSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    examId?: boolean
    applicationId?: boolean
    rollNumber?: boolean
    storageKey?: boolean
    status?: boolean
    uploadedAt?: boolean
    exam?: boolean | ExamDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["answerSheet"]>

  export type AnswerSheetSelectScalar = {
    id?: boolean
    examId?: boolean
    applicationId?: boolean
    rollNumber?: boolean
    storageKey?: boolean
    status?: boolean
    uploadedAt?: boolean
  }

  export type AnswerSheetOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "examId" | "applicationId" | "rollNumber" | "storageKey" | "status" | "uploadedAt", ExtArgs["result"]["answerSheet"]>
  export type AnswerSheetInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    exam?: boolean | ExamDefaultArgs<ExtArgs>
  }
  export type AnswerSheetIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    exam?: boolean | ExamDefaultArgs<ExtArgs>
  }
  export type AnswerSheetIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    exam?: boolean | ExamDefaultArgs<ExtArgs>
  }

  export type $AnswerSheetPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "AnswerSheet"
    objects: {
      exam: Prisma.$ExamPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      examId: string
      applicationId: string
      rollNumber: string
      storageKey: string
      status: $Enums.AnswerSheetStatus
      uploadedAt: Date
    }, ExtArgs["result"]["answerSheet"]>
    composites: {}
  }

  type AnswerSheetGetPayload<S extends boolean | null | undefined | AnswerSheetDefaultArgs> = $Result.GetResult<Prisma.$AnswerSheetPayload, S>

  type AnswerSheetCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<AnswerSheetFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: AnswerSheetCountAggregateInputType | true
    }

  export interface AnswerSheetDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, ClientOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['AnswerSheet'], meta: { name: 'AnswerSheet' } }
    /**
     * Find zero or one AnswerSheet that matches the filter.
     * @param {AnswerSheetFindUniqueArgs} args - Arguments to find a AnswerSheet
     * @example
     * // Get one AnswerSheet
     * const answerSheet = await prisma.answerSheet.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends AnswerSheetFindUniqueArgs>(args: SelectSubset<T, AnswerSheetFindUniqueArgs<ExtArgs>>): Prisma__AnswerSheetClient<$Result.GetResult<Prisma.$AnswerSheetPayload<ExtArgs>, T, "findUnique", ClientOptions> | null, null, ExtArgs, ClientOptions>

    /**
     * Find one AnswerSheet that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {AnswerSheetFindUniqueOrThrowArgs} args - Arguments to find a AnswerSheet
     * @example
     * // Get one AnswerSheet
     * const answerSheet = await prisma.answerSheet.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends AnswerSheetFindUniqueOrThrowArgs>(args: SelectSubset<T, AnswerSheetFindUniqueOrThrowArgs<ExtArgs>>): Prisma__AnswerSheetClient<$Result.GetResult<Prisma.$AnswerSheetPayload<ExtArgs>, T, "findUniqueOrThrow", ClientOptions>, never, ExtArgs, ClientOptions>

    /**
     * Find the first AnswerSheet that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AnswerSheetFindFirstArgs} args - Arguments to find a AnswerSheet
     * @example
     * // Get one AnswerSheet
     * const answerSheet = await prisma.answerSheet.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends AnswerSheetFindFirstArgs>(args?: SelectSubset<T, AnswerSheetFindFirstArgs<ExtArgs>>): Prisma__AnswerSheetClient<$Result.GetResult<Prisma.$AnswerSheetPayload<ExtArgs>, T, "findFirst", ClientOptions> | null, null, ExtArgs, ClientOptions>

    /**
     * Find the first AnswerSheet that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AnswerSheetFindFirstOrThrowArgs} args - Arguments to find a AnswerSheet
     * @example
     * // Get one AnswerSheet
     * const answerSheet = await prisma.answerSheet.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends AnswerSheetFindFirstOrThrowArgs>(args?: SelectSubset<T, AnswerSheetFindFirstOrThrowArgs<ExtArgs>>): Prisma__AnswerSheetClient<$Result.GetResult<Prisma.$AnswerSheetPayload<ExtArgs>, T, "findFirstOrThrow", ClientOptions>, never, ExtArgs, ClientOptions>

    /**
     * Find zero or more AnswerSheets that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AnswerSheetFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all AnswerSheets
     * const answerSheets = await prisma.answerSheet.findMany()
     * 
     * // Get first 10 AnswerSheets
     * const answerSheets = await prisma.answerSheet.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const answerSheetWithIdOnly = await prisma.answerSheet.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends AnswerSheetFindManyArgs>(args?: SelectSubset<T, AnswerSheetFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$AnswerSheetPayload<ExtArgs>, T, "findMany", ClientOptions>>

    /**
     * Create a AnswerSheet.
     * @param {AnswerSheetCreateArgs} args - Arguments to create a AnswerSheet.
     * @example
     * // Create one AnswerSheet
     * const AnswerSheet = await prisma.answerSheet.create({
     *   data: {
     *     // ... data to create a AnswerSheet
     *   }
     * })
     * 
     */
    create<T extends AnswerSheetCreateArgs>(args: SelectSubset<T, AnswerSheetCreateArgs<ExtArgs>>): Prisma__AnswerSheetClient<$Result.GetResult<Prisma.$AnswerSheetPayload<ExtArgs>, T, "create", ClientOptions>, never, ExtArgs, ClientOptions>

    /**
     * Create many AnswerSheets.
     * @param {AnswerSheetCreateManyArgs} args - Arguments to create many AnswerSheets.
     * @example
     * // Create many AnswerSheets
     * const answerSheet = await prisma.answerSheet.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends AnswerSheetCreateManyArgs>(args?: SelectSubset<T, AnswerSheetCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many AnswerSheets and returns the data saved in the database.
     * @param {AnswerSheetCreateManyAndReturnArgs} args - Arguments to create many AnswerSheets.
     * @example
     * // Create many AnswerSheets
     * const answerSheet = await prisma.answerSheet.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many AnswerSheets and only return the `id`
     * const answerSheetWithIdOnly = await prisma.answerSheet.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends AnswerSheetCreateManyAndReturnArgs>(args?: SelectSubset<T, AnswerSheetCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$AnswerSheetPayload<ExtArgs>, T, "createManyAndReturn", ClientOptions>>

    /**
     * Delete a AnswerSheet.
     * @param {AnswerSheetDeleteArgs} args - Arguments to delete one AnswerSheet.
     * @example
     * // Delete one AnswerSheet
     * const AnswerSheet = await prisma.answerSheet.delete({
     *   where: {
     *     // ... filter to delete one AnswerSheet
     *   }
     * })
     * 
     */
    delete<T extends AnswerSheetDeleteArgs>(args: SelectSubset<T, AnswerSheetDeleteArgs<ExtArgs>>): Prisma__AnswerSheetClient<$Result.GetResult<Prisma.$AnswerSheetPayload<ExtArgs>, T, "delete", ClientOptions>, never, ExtArgs, ClientOptions>

    /**
     * Update one AnswerSheet.
     * @param {AnswerSheetUpdateArgs} args - Arguments to update one AnswerSheet.
     * @example
     * // Update one AnswerSheet
     * const answerSheet = await prisma.answerSheet.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends AnswerSheetUpdateArgs>(args: SelectSubset<T, AnswerSheetUpdateArgs<ExtArgs>>): Prisma__AnswerSheetClient<$Result.GetResult<Prisma.$AnswerSheetPayload<ExtArgs>, T, "update", ClientOptions>, never, ExtArgs, ClientOptions>

    /**
     * Delete zero or more AnswerSheets.
     * @param {AnswerSheetDeleteManyArgs} args - Arguments to filter AnswerSheets to delete.
     * @example
     * // Delete a few AnswerSheets
     * const { count } = await prisma.answerSheet.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends AnswerSheetDeleteManyArgs>(args?: SelectSubset<T, AnswerSheetDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more AnswerSheets.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AnswerSheetUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many AnswerSheets
     * const answerSheet = await prisma.answerSheet.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends AnswerSheetUpdateManyArgs>(args: SelectSubset<T, AnswerSheetUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more AnswerSheets and returns the data updated in the database.
     * @param {AnswerSheetUpdateManyAndReturnArgs} args - Arguments to update many AnswerSheets.
     * @example
     * // Update many AnswerSheets
     * const answerSheet = await prisma.answerSheet.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more AnswerSheets and only return the `id`
     * const answerSheetWithIdOnly = await prisma.answerSheet.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends AnswerSheetUpdateManyAndReturnArgs>(args: SelectSubset<T, AnswerSheetUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$AnswerSheetPayload<ExtArgs>, T, "updateManyAndReturn", ClientOptions>>

    /**
     * Create or update one AnswerSheet.
     * @param {AnswerSheetUpsertArgs} args - Arguments to update or create a AnswerSheet.
     * @example
     * // Update or create a AnswerSheet
     * const answerSheet = await prisma.answerSheet.upsert({
     *   create: {
     *     // ... data to create a AnswerSheet
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the AnswerSheet we want to update
     *   }
     * })
     */
    upsert<T extends AnswerSheetUpsertArgs>(args: SelectSubset<T, AnswerSheetUpsertArgs<ExtArgs>>): Prisma__AnswerSheetClient<$Result.GetResult<Prisma.$AnswerSheetPayload<ExtArgs>, T, "upsert", ClientOptions>, never, ExtArgs, ClientOptions>


    /**
     * Count the number of AnswerSheets.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AnswerSheetCountArgs} args - Arguments to filter AnswerSheets to count.
     * @example
     * // Count the number of AnswerSheets
     * const count = await prisma.answerSheet.count({
     *   where: {
     *     // ... the filter for the AnswerSheets we want to count
     *   }
     * })
    **/
    count<T extends AnswerSheetCountArgs>(
      args?: Subset<T, AnswerSheetCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], AnswerSheetCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a AnswerSheet.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AnswerSheetAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends AnswerSheetAggregateArgs>(args: Subset<T, AnswerSheetAggregateArgs>): Prisma.PrismaPromise<GetAnswerSheetAggregateType<T>>

    /**
     * Group by AnswerSheet.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AnswerSheetGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends AnswerSheetGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: AnswerSheetGroupByArgs['orderBy'] }
        : { orderBy?: AnswerSheetGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, AnswerSheetGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetAnswerSheetGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the AnswerSheet model
   */
  readonly fields: AnswerSheetFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for AnswerSheet.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__AnswerSheetClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, ClientOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    exam<T extends ExamDefaultArgs<ExtArgs> = {}>(args?: Subset<T, ExamDefaultArgs<ExtArgs>>): Prisma__ExamClient<$Result.GetResult<Prisma.$ExamPayload<ExtArgs>, T, "findUniqueOrThrow", ClientOptions> | Null, Null, ExtArgs, ClientOptions>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the AnswerSheet model
   */ 
  interface AnswerSheetFieldRefs {
    readonly id: FieldRef<"AnswerSheet", 'String'>
    readonly examId: FieldRef<"AnswerSheet", 'String'>
    readonly applicationId: FieldRef<"AnswerSheet", 'String'>
    readonly rollNumber: FieldRef<"AnswerSheet", 'String'>
    readonly storageKey: FieldRef<"AnswerSheet", 'String'>
    readonly status: FieldRef<"AnswerSheet", 'AnswerSheetStatus'>
    readonly uploadedAt: FieldRef<"AnswerSheet", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * AnswerSheet findUnique
   */
  export type AnswerSheetFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AnswerSheet
     */
    select?: AnswerSheetSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AnswerSheet
     */
    omit?: AnswerSheetOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AnswerSheetInclude<ExtArgs> | null
    /**
     * Filter, which AnswerSheet to fetch.
     */
    where: AnswerSheetWhereUniqueInput
  }

  /**
   * AnswerSheet findUniqueOrThrow
   */
  export type AnswerSheetFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AnswerSheet
     */
    select?: AnswerSheetSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AnswerSheet
     */
    omit?: AnswerSheetOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AnswerSheetInclude<ExtArgs> | null
    /**
     * Filter, which AnswerSheet to fetch.
     */
    where: AnswerSheetWhereUniqueInput
  }

  /**
   * AnswerSheet findFirst
   */
  export type AnswerSheetFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AnswerSheet
     */
    select?: AnswerSheetSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AnswerSheet
     */
    omit?: AnswerSheetOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AnswerSheetInclude<ExtArgs> | null
    /**
     * Filter, which AnswerSheet to fetch.
     */
    where?: AnswerSheetWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of AnswerSheets to fetch.
     */
    orderBy?: AnswerSheetOrderByWithRelationInput | AnswerSheetOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for AnswerSheets.
     */
    cursor?: AnswerSheetWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` AnswerSheets from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` AnswerSheets.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of AnswerSheets.
     */
    distinct?: AnswerSheetScalarFieldEnum | AnswerSheetScalarFieldEnum[]
  }

  /**
   * AnswerSheet findFirstOrThrow
   */
  export type AnswerSheetFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AnswerSheet
     */
    select?: AnswerSheetSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AnswerSheet
     */
    omit?: AnswerSheetOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AnswerSheetInclude<ExtArgs> | null
    /**
     * Filter, which AnswerSheet to fetch.
     */
    where?: AnswerSheetWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of AnswerSheets to fetch.
     */
    orderBy?: AnswerSheetOrderByWithRelationInput | AnswerSheetOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for AnswerSheets.
     */
    cursor?: AnswerSheetWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` AnswerSheets from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` AnswerSheets.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of AnswerSheets.
     */
    distinct?: AnswerSheetScalarFieldEnum | AnswerSheetScalarFieldEnum[]
  }

  /**
   * AnswerSheet findMany
   */
  export type AnswerSheetFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AnswerSheet
     */
    select?: AnswerSheetSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AnswerSheet
     */
    omit?: AnswerSheetOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AnswerSheetInclude<ExtArgs> | null
    /**
     * Filter, which AnswerSheets to fetch.
     */
    where?: AnswerSheetWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of AnswerSheets to fetch.
     */
    orderBy?: AnswerSheetOrderByWithRelationInput | AnswerSheetOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing AnswerSheets.
     */
    cursor?: AnswerSheetWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` AnswerSheets from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` AnswerSheets.
     */
    skip?: number
    distinct?: AnswerSheetScalarFieldEnum | AnswerSheetScalarFieldEnum[]
  }

  /**
   * AnswerSheet create
   */
  export type AnswerSheetCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AnswerSheet
     */
    select?: AnswerSheetSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AnswerSheet
     */
    omit?: AnswerSheetOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AnswerSheetInclude<ExtArgs> | null
    /**
     * The data needed to create a AnswerSheet.
     */
    data: XOR<AnswerSheetCreateInput, AnswerSheetUncheckedCreateInput>
  }

  /**
   * AnswerSheet createMany
   */
  export type AnswerSheetCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many AnswerSheets.
     */
    data: AnswerSheetCreateManyInput | AnswerSheetCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * AnswerSheet createManyAndReturn
   */
  export type AnswerSheetCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AnswerSheet
     */
    select?: AnswerSheetSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the AnswerSheet
     */
    omit?: AnswerSheetOmit<ExtArgs> | null
    /**
     * The data used to create many AnswerSheets.
     */
    data: AnswerSheetCreateManyInput | AnswerSheetCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AnswerSheetIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * AnswerSheet update
   */
  export type AnswerSheetUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AnswerSheet
     */
    select?: AnswerSheetSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AnswerSheet
     */
    omit?: AnswerSheetOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AnswerSheetInclude<ExtArgs> | null
    /**
     * The data needed to update a AnswerSheet.
     */
    data: XOR<AnswerSheetUpdateInput, AnswerSheetUncheckedUpdateInput>
    /**
     * Choose, which AnswerSheet to update.
     */
    where: AnswerSheetWhereUniqueInput
  }

  /**
   * AnswerSheet updateMany
   */
  export type AnswerSheetUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update AnswerSheets.
     */
    data: XOR<AnswerSheetUpdateManyMutationInput, AnswerSheetUncheckedUpdateManyInput>
    /**
     * Filter which AnswerSheets to update
     */
    where?: AnswerSheetWhereInput
    /**
     * Limit how many AnswerSheets to update.
     */
    limit?: number
  }

  /**
   * AnswerSheet updateManyAndReturn
   */
  export type AnswerSheetUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AnswerSheet
     */
    select?: AnswerSheetSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the AnswerSheet
     */
    omit?: AnswerSheetOmit<ExtArgs> | null
    /**
     * The data used to update AnswerSheets.
     */
    data: XOR<AnswerSheetUpdateManyMutationInput, AnswerSheetUncheckedUpdateManyInput>
    /**
     * Filter which AnswerSheets to update
     */
    where?: AnswerSheetWhereInput
    /**
     * Limit how many AnswerSheets to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AnswerSheetIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * AnswerSheet upsert
   */
  export type AnswerSheetUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AnswerSheet
     */
    select?: AnswerSheetSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AnswerSheet
     */
    omit?: AnswerSheetOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AnswerSheetInclude<ExtArgs> | null
    /**
     * The filter to search for the AnswerSheet to update in case it exists.
     */
    where: AnswerSheetWhereUniqueInput
    /**
     * In case the AnswerSheet found by the `where` argument doesn't exist, create a new AnswerSheet with this data.
     */
    create: XOR<AnswerSheetCreateInput, AnswerSheetUncheckedCreateInput>
    /**
     * In case the AnswerSheet was found with the provided `where` argument, update it with this data.
     */
    update: XOR<AnswerSheetUpdateInput, AnswerSheetUncheckedUpdateInput>
  }

  /**
   * AnswerSheet delete
   */
  export type AnswerSheetDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AnswerSheet
     */
    select?: AnswerSheetSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AnswerSheet
     */
    omit?: AnswerSheetOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AnswerSheetInclude<ExtArgs> | null
    /**
     * Filter which AnswerSheet to delete.
     */
    where: AnswerSheetWhereUniqueInput
  }

  /**
   * AnswerSheet deleteMany
   */
  export type AnswerSheetDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which AnswerSheets to delete
     */
    where?: AnswerSheetWhereInput
    /**
     * Limit how many AnswerSheets to delete.
     */
    limit?: number
  }

  /**
   * AnswerSheet without action
   */
  export type AnswerSheetDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AnswerSheet
     */
    select?: AnswerSheetSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AnswerSheet
     */
    omit?: AnswerSheetOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AnswerSheetInclude<ExtArgs> | null
  }


  /**
   * Model OutboxEvent
   */

  export type AggregateOutboxEvent = {
    _count: OutboxEventCountAggregateOutputType | null
    _avg: OutboxEventAvgAggregateOutputType | null
    _sum: OutboxEventSumAggregateOutputType | null
    _min: OutboxEventMinAggregateOutputType | null
    _max: OutboxEventMaxAggregateOutputType | null
  }

  export type OutboxEventAvgAggregateOutputType = {
    attempts: number | null
  }

  export type OutboxEventSumAggregateOutputType = {
    attempts: number | null
  }

  export type OutboxEventMinAggregateOutputType = {
    id: string | null
    aggregateType: string | null
    aggregateId: string | null
    eventType: string | null
    correlationId: string | null
    status: $Enums.OutboxStatus | null
    attempts: number | null
    lastError: string | null
    createdAt: Date | null
    processedAt: Date | null
  }

  export type OutboxEventMaxAggregateOutputType = {
    id: string | null
    aggregateType: string | null
    aggregateId: string | null
    eventType: string | null
    correlationId: string | null
    status: $Enums.OutboxStatus | null
    attempts: number | null
    lastError: string | null
    createdAt: Date | null
    processedAt: Date | null
  }

  export type OutboxEventCountAggregateOutputType = {
    id: number
    aggregateType: number
    aggregateId: number
    eventType: number
    payload: number
    correlationId: number
    status: number
    attempts: number
    lastError: number
    createdAt: number
    processedAt: number
    _all: number
  }


  export type OutboxEventAvgAggregateInputType = {
    attempts?: true
  }

  export type OutboxEventSumAggregateInputType = {
    attempts?: true
  }

  export type OutboxEventMinAggregateInputType = {
    id?: true
    aggregateType?: true
    aggregateId?: true
    eventType?: true
    correlationId?: true
    status?: true
    attempts?: true
    lastError?: true
    createdAt?: true
    processedAt?: true
  }

  export type OutboxEventMaxAggregateInputType = {
    id?: true
    aggregateType?: true
    aggregateId?: true
    eventType?: true
    correlationId?: true
    status?: true
    attempts?: true
    lastError?: true
    createdAt?: true
    processedAt?: true
  }

  export type OutboxEventCountAggregateInputType = {
    id?: true
    aggregateType?: true
    aggregateId?: true
    eventType?: true
    payload?: true
    correlationId?: true
    status?: true
    attempts?: true
    lastError?: true
    createdAt?: true
    processedAt?: true
    _all?: true
  }

  export type OutboxEventAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which OutboxEvent to aggregate.
     */
    where?: OutboxEventWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of OutboxEvents to fetch.
     */
    orderBy?: OutboxEventOrderByWithRelationInput | OutboxEventOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: OutboxEventWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` OutboxEvents from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` OutboxEvents.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned OutboxEvents
    **/
    _count?: true | OutboxEventCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: OutboxEventAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: OutboxEventSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: OutboxEventMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: OutboxEventMaxAggregateInputType
  }

  export type GetOutboxEventAggregateType<T extends OutboxEventAggregateArgs> = {
        [P in keyof T & keyof AggregateOutboxEvent]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateOutboxEvent[P]>
      : GetScalarType<T[P], AggregateOutboxEvent[P]>
  }




  export type OutboxEventGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: OutboxEventWhereInput
    orderBy?: OutboxEventOrderByWithAggregationInput | OutboxEventOrderByWithAggregationInput[]
    by: OutboxEventScalarFieldEnum[] | OutboxEventScalarFieldEnum
    having?: OutboxEventScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: OutboxEventCountAggregateInputType | true
    _avg?: OutboxEventAvgAggregateInputType
    _sum?: OutboxEventSumAggregateInputType
    _min?: OutboxEventMinAggregateInputType
    _max?: OutboxEventMaxAggregateInputType
  }

  export type OutboxEventGroupByOutputType = {
    id: string
    aggregateType: string
    aggregateId: string
    eventType: string
    payload: JsonValue
    correlationId: string
    status: $Enums.OutboxStatus
    attempts: number
    lastError: string | null
    createdAt: Date
    processedAt: Date | null
    _count: OutboxEventCountAggregateOutputType | null
    _avg: OutboxEventAvgAggregateOutputType | null
    _sum: OutboxEventSumAggregateOutputType | null
    _min: OutboxEventMinAggregateOutputType | null
    _max: OutboxEventMaxAggregateOutputType | null
  }

  type GetOutboxEventGroupByPayload<T extends OutboxEventGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<OutboxEventGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof OutboxEventGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], OutboxEventGroupByOutputType[P]>
            : GetScalarType<T[P], OutboxEventGroupByOutputType[P]>
        }
      >
    >


  export type OutboxEventSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    aggregateType?: boolean
    aggregateId?: boolean
    eventType?: boolean
    payload?: boolean
    correlationId?: boolean
    status?: boolean
    attempts?: boolean
    lastError?: boolean
    createdAt?: boolean
    processedAt?: boolean
  }, ExtArgs["result"]["outboxEvent"]>

  export type OutboxEventSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    aggregateType?: boolean
    aggregateId?: boolean
    eventType?: boolean
    payload?: boolean
    correlationId?: boolean
    status?: boolean
    attempts?: boolean
    lastError?: boolean
    createdAt?: boolean
    processedAt?: boolean
  }, ExtArgs["result"]["outboxEvent"]>

  export type OutboxEventSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    aggregateType?: boolean
    aggregateId?: boolean
    eventType?: boolean
    payload?: boolean
    correlationId?: boolean
    status?: boolean
    attempts?: boolean
    lastError?: boolean
    createdAt?: boolean
    processedAt?: boolean
  }, ExtArgs["result"]["outboxEvent"]>

  export type OutboxEventSelectScalar = {
    id?: boolean
    aggregateType?: boolean
    aggregateId?: boolean
    eventType?: boolean
    payload?: boolean
    correlationId?: boolean
    status?: boolean
    attempts?: boolean
    lastError?: boolean
    createdAt?: boolean
    processedAt?: boolean
  }

  export type OutboxEventOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "aggregateType" | "aggregateId" | "eventType" | "payload" | "correlationId" | "status" | "attempts" | "lastError" | "createdAt" | "processedAt", ExtArgs["result"]["outboxEvent"]>

  export type $OutboxEventPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "OutboxEvent"
    objects: {}
    scalars: $Extensions.GetPayloadResult<{
      id: string
      aggregateType: string
      aggregateId: string
      eventType: string
      payload: Prisma.JsonValue
      correlationId: string
      status: $Enums.OutboxStatus
      attempts: number
      lastError: string | null
      createdAt: Date
      processedAt: Date | null
    }, ExtArgs["result"]["outboxEvent"]>
    composites: {}
  }

  type OutboxEventGetPayload<S extends boolean | null | undefined | OutboxEventDefaultArgs> = $Result.GetResult<Prisma.$OutboxEventPayload, S>

  type OutboxEventCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<OutboxEventFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: OutboxEventCountAggregateInputType | true
    }

  export interface OutboxEventDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, ClientOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['OutboxEvent'], meta: { name: 'OutboxEvent' } }
    /**
     * Find zero or one OutboxEvent that matches the filter.
     * @param {OutboxEventFindUniqueArgs} args - Arguments to find a OutboxEvent
     * @example
     * // Get one OutboxEvent
     * const outboxEvent = await prisma.outboxEvent.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends OutboxEventFindUniqueArgs>(args: SelectSubset<T, OutboxEventFindUniqueArgs<ExtArgs>>): Prisma__OutboxEventClient<$Result.GetResult<Prisma.$OutboxEventPayload<ExtArgs>, T, "findUnique", ClientOptions> | null, null, ExtArgs, ClientOptions>

    /**
     * Find one OutboxEvent that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {OutboxEventFindUniqueOrThrowArgs} args - Arguments to find a OutboxEvent
     * @example
     * // Get one OutboxEvent
     * const outboxEvent = await prisma.outboxEvent.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends OutboxEventFindUniqueOrThrowArgs>(args: SelectSubset<T, OutboxEventFindUniqueOrThrowArgs<ExtArgs>>): Prisma__OutboxEventClient<$Result.GetResult<Prisma.$OutboxEventPayload<ExtArgs>, T, "findUniqueOrThrow", ClientOptions>, never, ExtArgs, ClientOptions>

    /**
     * Find the first OutboxEvent that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {OutboxEventFindFirstArgs} args - Arguments to find a OutboxEvent
     * @example
     * // Get one OutboxEvent
     * const outboxEvent = await prisma.outboxEvent.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends OutboxEventFindFirstArgs>(args?: SelectSubset<T, OutboxEventFindFirstArgs<ExtArgs>>): Prisma__OutboxEventClient<$Result.GetResult<Prisma.$OutboxEventPayload<ExtArgs>, T, "findFirst", ClientOptions> | null, null, ExtArgs, ClientOptions>

    /**
     * Find the first OutboxEvent that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {OutboxEventFindFirstOrThrowArgs} args - Arguments to find a OutboxEvent
     * @example
     * // Get one OutboxEvent
     * const outboxEvent = await prisma.outboxEvent.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends OutboxEventFindFirstOrThrowArgs>(args?: SelectSubset<T, OutboxEventFindFirstOrThrowArgs<ExtArgs>>): Prisma__OutboxEventClient<$Result.GetResult<Prisma.$OutboxEventPayload<ExtArgs>, T, "findFirstOrThrow", ClientOptions>, never, ExtArgs, ClientOptions>

    /**
     * Find zero or more OutboxEvents that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {OutboxEventFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all OutboxEvents
     * const outboxEvents = await prisma.outboxEvent.findMany()
     * 
     * // Get first 10 OutboxEvents
     * const outboxEvents = await prisma.outboxEvent.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const outboxEventWithIdOnly = await prisma.outboxEvent.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends OutboxEventFindManyArgs>(args?: SelectSubset<T, OutboxEventFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$OutboxEventPayload<ExtArgs>, T, "findMany", ClientOptions>>

    /**
     * Create a OutboxEvent.
     * @param {OutboxEventCreateArgs} args - Arguments to create a OutboxEvent.
     * @example
     * // Create one OutboxEvent
     * const OutboxEvent = await prisma.outboxEvent.create({
     *   data: {
     *     // ... data to create a OutboxEvent
     *   }
     * })
     * 
     */
    create<T extends OutboxEventCreateArgs>(args: SelectSubset<T, OutboxEventCreateArgs<ExtArgs>>): Prisma__OutboxEventClient<$Result.GetResult<Prisma.$OutboxEventPayload<ExtArgs>, T, "create", ClientOptions>, never, ExtArgs, ClientOptions>

    /**
     * Create many OutboxEvents.
     * @param {OutboxEventCreateManyArgs} args - Arguments to create many OutboxEvents.
     * @example
     * // Create many OutboxEvents
     * const outboxEvent = await prisma.outboxEvent.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends OutboxEventCreateManyArgs>(args?: SelectSubset<T, OutboxEventCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many OutboxEvents and returns the data saved in the database.
     * @param {OutboxEventCreateManyAndReturnArgs} args - Arguments to create many OutboxEvents.
     * @example
     * // Create many OutboxEvents
     * const outboxEvent = await prisma.outboxEvent.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many OutboxEvents and only return the `id`
     * const outboxEventWithIdOnly = await prisma.outboxEvent.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends OutboxEventCreateManyAndReturnArgs>(args?: SelectSubset<T, OutboxEventCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$OutboxEventPayload<ExtArgs>, T, "createManyAndReturn", ClientOptions>>

    /**
     * Delete a OutboxEvent.
     * @param {OutboxEventDeleteArgs} args - Arguments to delete one OutboxEvent.
     * @example
     * // Delete one OutboxEvent
     * const OutboxEvent = await prisma.outboxEvent.delete({
     *   where: {
     *     // ... filter to delete one OutboxEvent
     *   }
     * })
     * 
     */
    delete<T extends OutboxEventDeleteArgs>(args: SelectSubset<T, OutboxEventDeleteArgs<ExtArgs>>): Prisma__OutboxEventClient<$Result.GetResult<Prisma.$OutboxEventPayload<ExtArgs>, T, "delete", ClientOptions>, never, ExtArgs, ClientOptions>

    /**
     * Update one OutboxEvent.
     * @param {OutboxEventUpdateArgs} args - Arguments to update one OutboxEvent.
     * @example
     * // Update one OutboxEvent
     * const outboxEvent = await prisma.outboxEvent.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends OutboxEventUpdateArgs>(args: SelectSubset<T, OutboxEventUpdateArgs<ExtArgs>>): Prisma__OutboxEventClient<$Result.GetResult<Prisma.$OutboxEventPayload<ExtArgs>, T, "update", ClientOptions>, never, ExtArgs, ClientOptions>

    /**
     * Delete zero or more OutboxEvents.
     * @param {OutboxEventDeleteManyArgs} args - Arguments to filter OutboxEvents to delete.
     * @example
     * // Delete a few OutboxEvents
     * const { count } = await prisma.outboxEvent.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends OutboxEventDeleteManyArgs>(args?: SelectSubset<T, OutboxEventDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more OutboxEvents.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {OutboxEventUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many OutboxEvents
     * const outboxEvent = await prisma.outboxEvent.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends OutboxEventUpdateManyArgs>(args: SelectSubset<T, OutboxEventUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more OutboxEvents and returns the data updated in the database.
     * @param {OutboxEventUpdateManyAndReturnArgs} args - Arguments to update many OutboxEvents.
     * @example
     * // Update many OutboxEvents
     * const outboxEvent = await prisma.outboxEvent.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more OutboxEvents and only return the `id`
     * const outboxEventWithIdOnly = await prisma.outboxEvent.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends OutboxEventUpdateManyAndReturnArgs>(args: SelectSubset<T, OutboxEventUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$OutboxEventPayload<ExtArgs>, T, "updateManyAndReturn", ClientOptions>>

    /**
     * Create or update one OutboxEvent.
     * @param {OutboxEventUpsertArgs} args - Arguments to update or create a OutboxEvent.
     * @example
     * // Update or create a OutboxEvent
     * const outboxEvent = await prisma.outboxEvent.upsert({
     *   create: {
     *     // ... data to create a OutboxEvent
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the OutboxEvent we want to update
     *   }
     * })
     */
    upsert<T extends OutboxEventUpsertArgs>(args: SelectSubset<T, OutboxEventUpsertArgs<ExtArgs>>): Prisma__OutboxEventClient<$Result.GetResult<Prisma.$OutboxEventPayload<ExtArgs>, T, "upsert", ClientOptions>, never, ExtArgs, ClientOptions>


    /**
     * Count the number of OutboxEvents.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {OutboxEventCountArgs} args - Arguments to filter OutboxEvents to count.
     * @example
     * // Count the number of OutboxEvents
     * const count = await prisma.outboxEvent.count({
     *   where: {
     *     // ... the filter for the OutboxEvents we want to count
     *   }
     * })
    **/
    count<T extends OutboxEventCountArgs>(
      args?: Subset<T, OutboxEventCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], OutboxEventCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a OutboxEvent.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {OutboxEventAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends OutboxEventAggregateArgs>(args: Subset<T, OutboxEventAggregateArgs>): Prisma.PrismaPromise<GetOutboxEventAggregateType<T>>

    /**
     * Group by OutboxEvent.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {OutboxEventGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends OutboxEventGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: OutboxEventGroupByArgs['orderBy'] }
        : { orderBy?: OutboxEventGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, OutboxEventGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetOutboxEventGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the OutboxEvent model
   */
  readonly fields: OutboxEventFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for OutboxEvent.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__OutboxEventClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, ClientOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the OutboxEvent model
   */ 
  interface OutboxEventFieldRefs {
    readonly id: FieldRef<"OutboxEvent", 'String'>
    readonly aggregateType: FieldRef<"OutboxEvent", 'String'>
    readonly aggregateId: FieldRef<"OutboxEvent", 'String'>
    readonly eventType: FieldRef<"OutboxEvent", 'String'>
    readonly payload: FieldRef<"OutboxEvent", 'Json'>
    readonly correlationId: FieldRef<"OutboxEvent", 'String'>
    readonly status: FieldRef<"OutboxEvent", 'OutboxStatus'>
    readonly attempts: FieldRef<"OutboxEvent", 'Int'>
    readonly lastError: FieldRef<"OutboxEvent", 'String'>
    readonly createdAt: FieldRef<"OutboxEvent", 'DateTime'>
    readonly processedAt: FieldRef<"OutboxEvent", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * OutboxEvent findUnique
   */
  export type OutboxEventFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the OutboxEvent
     */
    select?: OutboxEventSelect<ExtArgs> | null
    /**
     * Omit specific fields from the OutboxEvent
     */
    omit?: OutboxEventOmit<ExtArgs> | null
    /**
     * Filter, which OutboxEvent to fetch.
     */
    where: OutboxEventWhereUniqueInput
  }

  /**
   * OutboxEvent findUniqueOrThrow
   */
  export type OutboxEventFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the OutboxEvent
     */
    select?: OutboxEventSelect<ExtArgs> | null
    /**
     * Omit specific fields from the OutboxEvent
     */
    omit?: OutboxEventOmit<ExtArgs> | null
    /**
     * Filter, which OutboxEvent to fetch.
     */
    where: OutboxEventWhereUniqueInput
  }

  /**
   * OutboxEvent findFirst
   */
  export type OutboxEventFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the OutboxEvent
     */
    select?: OutboxEventSelect<ExtArgs> | null
    /**
     * Omit specific fields from the OutboxEvent
     */
    omit?: OutboxEventOmit<ExtArgs> | null
    /**
     * Filter, which OutboxEvent to fetch.
     */
    where?: OutboxEventWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of OutboxEvents to fetch.
     */
    orderBy?: OutboxEventOrderByWithRelationInput | OutboxEventOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for OutboxEvents.
     */
    cursor?: OutboxEventWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` OutboxEvents from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` OutboxEvents.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of OutboxEvents.
     */
    distinct?: OutboxEventScalarFieldEnum | OutboxEventScalarFieldEnum[]
  }

  /**
   * OutboxEvent findFirstOrThrow
   */
  export type OutboxEventFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the OutboxEvent
     */
    select?: OutboxEventSelect<ExtArgs> | null
    /**
     * Omit specific fields from the OutboxEvent
     */
    omit?: OutboxEventOmit<ExtArgs> | null
    /**
     * Filter, which OutboxEvent to fetch.
     */
    where?: OutboxEventWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of OutboxEvents to fetch.
     */
    orderBy?: OutboxEventOrderByWithRelationInput | OutboxEventOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for OutboxEvents.
     */
    cursor?: OutboxEventWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` OutboxEvents from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` OutboxEvents.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of OutboxEvents.
     */
    distinct?: OutboxEventScalarFieldEnum | OutboxEventScalarFieldEnum[]
  }

  /**
   * OutboxEvent findMany
   */
  export type OutboxEventFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the OutboxEvent
     */
    select?: OutboxEventSelect<ExtArgs> | null
    /**
     * Omit specific fields from the OutboxEvent
     */
    omit?: OutboxEventOmit<ExtArgs> | null
    /**
     * Filter, which OutboxEvents to fetch.
     */
    where?: OutboxEventWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of OutboxEvents to fetch.
     */
    orderBy?: OutboxEventOrderByWithRelationInput | OutboxEventOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing OutboxEvents.
     */
    cursor?: OutboxEventWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` OutboxEvents from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` OutboxEvents.
     */
    skip?: number
    distinct?: OutboxEventScalarFieldEnum | OutboxEventScalarFieldEnum[]
  }

  /**
   * OutboxEvent create
   */
  export type OutboxEventCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the OutboxEvent
     */
    select?: OutboxEventSelect<ExtArgs> | null
    /**
     * Omit specific fields from the OutboxEvent
     */
    omit?: OutboxEventOmit<ExtArgs> | null
    /**
     * The data needed to create a OutboxEvent.
     */
    data: XOR<OutboxEventCreateInput, OutboxEventUncheckedCreateInput>
  }

  /**
   * OutboxEvent createMany
   */
  export type OutboxEventCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many OutboxEvents.
     */
    data: OutboxEventCreateManyInput | OutboxEventCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * OutboxEvent createManyAndReturn
   */
  export type OutboxEventCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the OutboxEvent
     */
    select?: OutboxEventSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the OutboxEvent
     */
    omit?: OutboxEventOmit<ExtArgs> | null
    /**
     * The data used to create many OutboxEvents.
     */
    data: OutboxEventCreateManyInput | OutboxEventCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * OutboxEvent update
   */
  export type OutboxEventUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the OutboxEvent
     */
    select?: OutboxEventSelect<ExtArgs> | null
    /**
     * Omit specific fields from the OutboxEvent
     */
    omit?: OutboxEventOmit<ExtArgs> | null
    /**
     * The data needed to update a OutboxEvent.
     */
    data: XOR<OutboxEventUpdateInput, OutboxEventUncheckedUpdateInput>
    /**
     * Choose, which OutboxEvent to update.
     */
    where: OutboxEventWhereUniqueInput
  }

  /**
   * OutboxEvent updateMany
   */
  export type OutboxEventUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update OutboxEvents.
     */
    data: XOR<OutboxEventUpdateManyMutationInput, OutboxEventUncheckedUpdateManyInput>
    /**
     * Filter which OutboxEvents to update
     */
    where?: OutboxEventWhereInput
    /**
     * Limit how many OutboxEvents to update.
     */
    limit?: number
  }

  /**
   * OutboxEvent updateManyAndReturn
   */
  export type OutboxEventUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the OutboxEvent
     */
    select?: OutboxEventSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the OutboxEvent
     */
    omit?: OutboxEventOmit<ExtArgs> | null
    /**
     * The data used to update OutboxEvents.
     */
    data: XOR<OutboxEventUpdateManyMutationInput, OutboxEventUncheckedUpdateManyInput>
    /**
     * Filter which OutboxEvents to update
     */
    where?: OutboxEventWhereInput
    /**
     * Limit how many OutboxEvents to update.
     */
    limit?: number
  }

  /**
   * OutboxEvent upsert
   */
  export type OutboxEventUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the OutboxEvent
     */
    select?: OutboxEventSelect<ExtArgs> | null
    /**
     * Omit specific fields from the OutboxEvent
     */
    omit?: OutboxEventOmit<ExtArgs> | null
    /**
     * The filter to search for the OutboxEvent to update in case it exists.
     */
    where: OutboxEventWhereUniqueInput
    /**
     * In case the OutboxEvent found by the `where` argument doesn't exist, create a new OutboxEvent with this data.
     */
    create: XOR<OutboxEventCreateInput, OutboxEventUncheckedCreateInput>
    /**
     * In case the OutboxEvent was found with the provided `where` argument, update it with this data.
     */
    update: XOR<OutboxEventUpdateInput, OutboxEventUncheckedUpdateInput>
  }

  /**
   * OutboxEvent delete
   */
  export type OutboxEventDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the OutboxEvent
     */
    select?: OutboxEventSelect<ExtArgs> | null
    /**
     * Omit specific fields from the OutboxEvent
     */
    omit?: OutboxEventOmit<ExtArgs> | null
    /**
     * Filter which OutboxEvent to delete.
     */
    where: OutboxEventWhereUniqueInput
  }

  /**
   * OutboxEvent deleteMany
   */
  export type OutboxEventDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which OutboxEvents to delete
     */
    where?: OutboxEventWhereInput
    /**
     * Limit how many OutboxEvents to delete.
     */
    limit?: number
  }

  /**
   * OutboxEvent without action
   */
  export type OutboxEventDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the OutboxEvent
     */
    select?: OutboxEventSelect<ExtArgs> | null
    /**
     * Omit specific fields from the OutboxEvent
     */
    omit?: OutboxEventOmit<ExtArgs> | null
  }


  /**
   * Enums
   */

  export const TransactionIsolationLevel: {
    ReadUncommitted: 'ReadUncommitted',
    ReadCommitted: 'ReadCommitted',
    RepeatableRead: 'RepeatableRead',
    Serializable: 'Serializable'
  };

  export type TransactionIsolationLevel = (typeof TransactionIsolationLevel)[keyof typeof TransactionIsolationLevel]


  export const ExamScalarFieldEnum: {
    id: 'id',
    code: 'code',
    name: 'name',
    totalSeats: 'totalSeats',
    registrationOpenAt: 'registrationOpenAt',
    registrationCloseAt: 'registrationCloseAt',
    resultPublishAt: 'resultPublishAt',
    createdAt: 'createdAt'
  };

  export type ExamScalarFieldEnum = (typeof ExamScalarFieldEnum)[keyof typeof ExamScalarFieldEnum]


  export const ExamCentreScalarFieldEnum: {
    id: 'id',
    examId: 'examId',
    name: 'name',
    capacity: 'capacity',
    allocatedCount: 'allocatedCount'
  };

  export type ExamCentreScalarFieldEnum = (typeof ExamCentreScalarFieldEnum)[keyof typeof ExamCentreScalarFieldEnum]


  export const SeatAllocationScalarFieldEnum: {
    id: 'id',
    examId: 'examId',
    centreId: 'centreId',
    applicationId: 'applicationId',
    rollNumber: 'rollNumber',
    seatNumber: 'seatNumber',
    status: 'status',
    createdAt: 'createdAt'
  };

  export type SeatAllocationScalarFieldEnum = (typeof SeatAllocationScalarFieldEnum)[keyof typeof SeatAllocationScalarFieldEnum]


  export const AdmitCardScalarFieldEnum: {
    id: 'id',
    applicationId: 'applicationId',
    rollNumber: 'rollNumber',
    storageKey: 'storageKey',
    qrPayload: 'qrPayload',
    qrSignature: 'qrSignature',
    issuedAt: 'issuedAt'
  };

  export type AdmitCardScalarFieldEnum = (typeof AdmitCardScalarFieldEnum)[keyof typeof AdmitCardScalarFieldEnum]


  export const AnswerSheetScalarFieldEnum: {
    id: 'id',
    examId: 'examId',
    applicationId: 'applicationId',
    rollNumber: 'rollNumber',
    storageKey: 'storageKey',
    status: 'status',
    uploadedAt: 'uploadedAt'
  };

  export type AnswerSheetScalarFieldEnum = (typeof AnswerSheetScalarFieldEnum)[keyof typeof AnswerSheetScalarFieldEnum]


  export const OutboxEventScalarFieldEnum: {
    id: 'id',
    aggregateType: 'aggregateType',
    aggregateId: 'aggregateId',
    eventType: 'eventType',
    payload: 'payload',
    correlationId: 'correlationId',
    status: 'status',
    attempts: 'attempts',
    lastError: 'lastError',
    createdAt: 'createdAt',
    processedAt: 'processedAt'
  };

  export type OutboxEventScalarFieldEnum = (typeof OutboxEventScalarFieldEnum)[keyof typeof OutboxEventScalarFieldEnum]


  export const SortOrder: {
    asc: 'asc',
    desc: 'desc'
  };

  export type SortOrder = (typeof SortOrder)[keyof typeof SortOrder]


  export const JsonNullValueInput: {
    JsonNull: typeof JsonNull
  };

  export type JsonNullValueInput = (typeof JsonNullValueInput)[keyof typeof JsonNullValueInput]


  export const QueryMode: {
    default: 'default',
    insensitive: 'insensitive'
  };

  export type QueryMode = (typeof QueryMode)[keyof typeof QueryMode]


  export const JsonNullValueFilter: {
    DbNull: typeof DbNull,
    JsonNull: typeof JsonNull,
    AnyNull: typeof AnyNull
  };

  export type JsonNullValueFilter = (typeof JsonNullValueFilter)[keyof typeof JsonNullValueFilter]


  export const NullsOrder: {
    first: 'first',
    last: 'last'
  };

  export type NullsOrder = (typeof NullsOrder)[keyof typeof NullsOrder]


  /**
   * Field references 
   */


  /**
   * Reference to a field of type 'String'
   */
  export type StringFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'String'>
    


  /**
   * Reference to a field of type 'String[]'
   */
  export type ListStringFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'String[]'>
    


  /**
   * Reference to a field of type 'Int'
   */
  export type IntFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Int'>
    


  /**
   * Reference to a field of type 'Int[]'
   */
  export type ListIntFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Int[]'>
    


  /**
   * Reference to a field of type 'DateTime'
   */
  export type DateTimeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'DateTime'>
    


  /**
   * Reference to a field of type 'DateTime[]'
   */
  export type ListDateTimeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'DateTime[]'>
    


  /**
   * Reference to a field of type 'SeatAllocationStatus'
   */
  export type EnumSeatAllocationStatusFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'SeatAllocationStatus'>
    


  /**
   * Reference to a field of type 'SeatAllocationStatus[]'
   */
  export type ListEnumSeatAllocationStatusFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'SeatAllocationStatus[]'>
    


  /**
   * Reference to a field of type 'AnswerSheetStatus'
   */
  export type EnumAnswerSheetStatusFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'AnswerSheetStatus'>
    


  /**
   * Reference to a field of type 'AnswerSheetStatus[]'
   */
  export type ListEnumAnswerSheetStatusFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'AnswerSheetStatus[]'>
    


  /**
   * Reference to a field of type 'Json'
   */
  export type JsonFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Json'>
    


  /**
   * Reference to a field of type 'QueryMode'
   */
  export type EnumQueryModeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'QueryMode'>
    


  /**
   * Reference to a field of type 'OutboxStatus'
   */
  export type EnumOutboxStatusFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'OutboxStatus'>
    


  /**
   * Reference to a field of type 'OutboxStatus[]'
   */
  export type ListEnumOutboxStatusFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'OutboxStatus[]'>
    


  /**
   * Reference to a field of type 'Float'
   */
  export type FloatFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Float'>
    


  /**
   * Reference to a field of type 'Float[]'
   */
  export type ListFloatFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Float[]'>
    
  /**
   * Deep Input Types
   */


  export type ExamWhereInput = {
    AND?: ExamWhereInput | ExamWhereInput[]
    OR?: ExamWhereInput[]
    NOT?: ExamWhereInput | ExamWhereInput[]
    id?: StringFilter<"Exam"> | string
    code?: StringFilter<"Exam"> | string
    name?: StringFilter<"Exam"> | string
    totalSeats?: IntFilter<"Exam"> | number
    registrationOpenAt?: DateTimeFilter<"Exam"> | Date | string
    registrationCloseAt?: DateTimeFilter<"Exam"> | Date | string
    resultPublishAt?: DateTimeFilter<"Exam"> | Date | string
    createdAt?: DateTimeFilter<"Exam"> | Date | string
    centres?: ExamCentreListRelationFilter
    seatAllocations?: SeatAllocationListRelationFilter
    answerSheets?: AnswerSheetListRelationFilter
  }

  export type ExamOrderByWithRelationInput = {
    id?: SortOrder
    code?: SortOrder
    name?: SortOrder
    totalSeats?: SortOrder
    registrationOpenAt?: SortOrder
    registrationCloseAt?: SortOrder
    resultPublishAt?: SortOrder
    createdAt?: SortOrder
    centres?: ExamCentreOrderByRelationAggregateInput
    seatAllocations?: SeatAllocationOrderByRelationAggregateInput
    answerSheets?: AnswerSheetOrderByRelationAggregateInput
  }

  export type ExamWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    code?: string
    AND?: ExamWhereInput | ExamWhereInput[]
    OR?: ExamWhereInput[]
    NOT?: ExamWhereInput | ExamWhereInput[]
    name?: StringFilter<"Exam"> | string
    totalSeats?: IntFilter<"Exam"> | number
    registrationOpenAt?: DateTimeFilter<"Exam"> | Date | string
    registrationCloseAt?: DateTimeFilter<"Exam"> | Date | string
    resultPublishAt?: DateTimeFilter<"Exam"> | Date | string
    createdAt?: DateTimeFilter<"Exam"> | Date | string
    centres?: ExamCentreListRelationFilter
    seatAllocations?: SeatAllocationListRelationFilter
    answerSheets?: AnswerSheetListRelationFilter
  }, "id" | "code">

  export type ExamOrderByWithAggregationInput = {
    id?: SortOrder
    code?: SortOrder
    name?: SortOrder
    totalSeats?: SortOrder
    registrationOpenAt?: SortOrder
    registrationCloseAt?: SortOrder
    resultPublishAt?: SortOrder
    createdAt?: SortOrder
    _count?: ExamCountOrderByAggregateInput
    _avg?: ExamAvgOrderByAggregateInput
    _max?: ExamMaxOrderByAggregateInput
    _min?: ExamMinOrderByAggregateInput
    _sum?: ExamSumOrderByAggregateInput
  }

  export type ExamScalarWhereWithAggregatesInput = {
    AND?: ExamScalarWhereWithAggregatesInput | ExamScalarWhereWithAggregatesInput[]
    OR?: ExamScalarWhereWithAggregatesInput[]
    NOT?: ExamScalarWhereWithAggregatesInput | ExamScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"Exam"> | string
    code?: StringWithAggregatesFilter<"Exam"> | string
    name?: StringWithAggregatesFilter<"Exam"> | string
    totalSeats?: IntWithAggregatesFilter<"Exam"> | number
    registrationOpenAt?: DateTimeWithAggregatesFilter<"Exam"> | Date | string
    registrationCloseAt?: DateTimeWithAggregatesFilter<"Exam"> | Date | string
    resultPublishAt?: DateTimeWithAggregatesFilter<"Exam"> | Date | string
    createdAt?: DateTimeWithAggregatesFilter<"Exam"> | Date | string
  }

  export type ExamCentreWhereInput = {
    AND?: ExamCentreWhereInput | ExamCentreWhereInput[]
    OR?: ExamCentreWhereInput[]
    NOT?: ExamCentreWhereInput | ExamCentreWhereInput[]
    id?: StringFilter<"ExamCentre"> | string
    examId?: StringFilter<"ExamCentre"> | string
    name?: StringFilter<"ExamCentre"> | string
    capacity?: IntFilter<"ExamCentre"> | number
    allocatedCount?: IntFilter<"ExamCentre"> | number
    exam?: XOR<ExamScalarRelationFilter, ExamWhereInput>
    seatAllocations?: SeatAllocationListRelationFilter
  }

  export type ExamCentreOrderByWithRelationInput = {
    id?: SortOrder
    examId?: SortOrder
    name?: SortOrder
    capacity?: SortOrder
    allocatedCount?: SortOrder
    exam?: ExamOrderByWithRelationInput
    seatAllocations?: SeatAllocationOrderByRelationAggregateInput
  }

  export type ExamCentreWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: ExamCentreWhereInput | ExamCentreWhereInput[]
    OR?: ExamCentreWhereInput[]
    NOT?: ExamCentreWhereInput | ExamCentreWhereInput[]
    examId?: StringFilter<"ExamCentre"> | string
    name?: StringFilter<"ExamCentre"> | string
    capacity?: IntFilter<"ExamCentre"> | number
    allocatedCount?: IntFilter<"ExamCentre"> | number
    exam?: XOR<ExamScalarRelationFilter, ExamWhereInput>
    seatAllocations?: SeatAllocationListRelationFilter
  }, "id">

  export type ExamCentreOrderByWithAggregationInput = {
    id?: SortOrder
    examId?: SortOrder
    name?: SortOrder
    capacity?: SortOrder
    allocatedCount?: SortOrder
    _count?: ExamCentreCountOrderByAggregateInput
    _avg?: ExamCentreAvgOrderByAggregateInput
    _max?: ExamCentreMaxOrderByAggregateInput
    _min?: ExamCentreMinOrderByAggregateInput
    _sum?: ExamCentreSumOrderByAggregateInput
  }

  export type ExamCentreScalarWhereWithAggregatesInput = {
    AND?: ExamCentreScalarWhereWithAggregatesInput | ExamCentreScalarWhereWithAggregatesInput[]
    OR?: ExamCentreScalarWhereWithAggregatesInput[]
    NOT?: ExamCentreScalarWhereWithAggregatesInput | ExamCentreScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"ExamCentre"> | string
    examId?: StringWithAggregatesFilter<"ExamCentre"> | string
    name?: StringWithAggregatesFilter<"ExamCentre"> | string
    capacity?: IntWithAggregatesFilter<"ExamCentre"> | number
    allocatedCount?: IntWithAggregatesFilter<"ExamCentre"> | number
  }

  export type SeatAllocationWhereInput = {
    AND?: SeatAllocationWhereInput | SeatAllocationWhereInput[]
    OR?: SeatAllocationWhereInput[]
    NOT?: SeatAllocationWhereInput | SeatAllocationWhereInput[]
    id?: StringFilter<"SeatAllocation"> | string
    examId?: StringFilter<"SeatAllocation"> | string
    centreId?: StringFilter<"SeatAllocation"> | string
    applicationId?: StringFilter<"SeatAllocation"> | string
    rollNumber?: StringFilter<"SeatAllocation"> | string
    seatNumber?: StringFilter<"SeatAllocation"> | string
    status?: EnumSeatAllocationStatusFilter<"SeatAllocation"> | $Enums.SeatAllocationStatus
    createdAt?: DateTimeFilter<"SeatAllocation"> | Date | string
    exam?: XOR<ExamScalarRelationFilter, ExamWhereInput>
    centre?: XOR<ExamCentreScalarRelationFilter, ExamCentreWhereInput>
  }

  export type SeatAllocationOrderByWithRelationInput = {
    id?: SortOrder
    examId?: SortOrder
    centreId?: SortOrder
    applicationId?: SortOrder
    rollNumber?: SortOrder
    seatNumber?: SortOrder
    status?: SortOrder
    createdAt?: SortOrder
    exam?: ExamOrderByWithRelationInput
    centre?: ExamCentreOrderByWithRelationInput
  }

  export type SeatAllocationWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    applicationId?: string
    rollNumber?: string
    AND?: SeatAllocationWhereInput | SeatAllocationWhereInput[]
    OR?: SeatAllocationWhereInput[]
    NOT?: SeatAllocationWhereInput | SeatAllocationWhereInput[]
    examId?: StringFilter<"SeatAllocation"> | string
    centreId?: StringFilter<"SeatAllocation"> | string
    seatNumber?: StringFilter<"SeatAllocation"> | string
    status?: EnumSeatAllocationStatusFilter<"SeatAllocation"> | $Enums.SeatAllocationStatus
    createdAt?: DateTimeFilter<"SeatAllocation"> | Date | string
    exam?: XOR<ExamScalarRelationFilter, ExamWhereInput>
    centre?: XOR<ExamCentreScalarRelationFilter, ExamCentreWhereInput>
  }, "id" | "applicationId" | "rollNumber">

  export type SeatAllocationOrderByWithAggregationInput = {
    id?: SortOrder
    examId?: SortOrder
    centreId?: SortOrder
    applicationId?: SortOrder
    rollNumber?: SortOrder
    seatNumber?: SortOrder
    status?: SortOrder
    createdAt?: SortOrder
    _count?: SeatAllocationCountOrderByAggregateInput
    _max?: SeatAllocationMaxOrderByAggregateInput
    _min?: SeatAllocationMinOrderByAggregateInput
  }

  export type SeatAllocationScalarWhereWithAggregatesInput = {
    AND?: SeatAllocationScalarWhereWithAggregatesInput | SeatAllocationScalarWhereWithAggregatesInput[]
    OR?: SeatAllocationScalarWhereWithAggregatesInput[]
    NOT?: SeatAllocationScalarWhereWithAggregatesInput | SeatAllocationScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"SeatAllocation"> | string
    examId?: StringWithAggregatesFilter<"SeatAllocation"> | string
    centreId?: StringWithAggregatesFilter<"SeatAllocation"> | string
    applicationId?: StringWithAggregatesFilter<"SeatAllocation"> | string
    rollNumber?: StringWithAggregatesFilter<"SeatAllocation"> | string
    seatNumber?: StringWithAggregatesFilter<"SeatAllocation"> | string
    status?: EnumSeatAllocationStatusWithAggregatesFilter<"SeatAllocation"> | $Enums.SeatAllocationStatus
    createdAt?: DateTimeWithAggregatesFilter<"SeatAllocation"> | Date | string
  }

  export type AdmitCardWhereInput = {
    AND?: AdmitCardWhereInput | AdmitCardWhereInput[]
    OR?: AdmitCardWhereInput[]
    NOT?: AdmitCardWhereInput | AdmitCardWhereInput[]
    id?: StringFilter<"AdmitCard"> | string
    applicationId?: StringFilter<"AdmitCard"> | string
    rollNumber?: StringFilter<"AdmitCard"> | string
    storageKey?: StringFilter<"AdmitCard"> | string
    qrPayload?: StringFilter<"AdmitCard"> | string
    qrSignature?: StringFilter<"AdmitCard"> | string
    issuedAt?: DateTimeFilter<"AdmitCard"> | Date | string
  }

  export type AdmitCardOrderByWithRelationInput = {
    id?: SortOrder
    applicationId?: SortOrder
    rollNumber?: SortOrder
    storageKey?: SortOrder
    qrPayload?: SortOrder
    qrSignature?: SortOrder
    issuedAt?: SortOrder
  }

  export type AdmitCardWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    applicationId?: string
    rollNumber?: string
    AND?: AdmitCardWhereInput | AdmitCardWhereInput[]
    OR?: AdmitCardWhereInput[]
    NOT?: AdmitCardWhereInput | AdmitCardWhereInput[]
    storageKey?: StringFilter<"AdmitCard"> | string
    qrPayload?: StringFilter<"AdmitCard"> | string
    qrSignature?: StringFilter<"AdmitCard"> | string
    issuedAt?: DateTimeFilter<"AdmitCard"> | Date | string
  }, "id" | "applicationId" | "rollNumber">

  export type AdmitCardOrderByWithAggregationInput = {
    id?: SortOrder
    applicationId?: SortOrder
    rollNumber?: SortOrder
    storageKey?: SortOrder
    qrPayload?: SortOrder
    qrSignature?: SortOrder
    issuedAt?: SortOrder
    _count?: AdmitCardCountOrderByAggregateInput
    _max?: AdmitCardMaxOrderByAggregateInput
    _min?: AdmitCardMinOrderByAggregateInput
  }

  export type AdmitCardScalarWhereWithAggregatesInput = {
    AND?: AdmitCardScalarWhereWithAggregatesInput | AdmitCardScalarWhereWithAggregatesInput[]
    OR?: AdmitCardScalarWhereWithAggregatesInput[]
    NOT?: AdmitCardScalarWhereWithAggregatesInput | AdmitCardScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"AdmitCard"> | string
    applicationId?: StringWithAggregatesFilter<"AdmitCard"> | string
    rollNumber?: StringWithAggregatesFilter<"AdmitCard"> | string
    storageKey?: StringWithAggregatesFilter<"AdmitCard"> | string
    qrPayload?: StringWithAggregatesFilter<"AdmitCard"> | string
    qrSignature?: StringWithAggregatesFilter<"AdmitCard"> | string
    issuedAt?: DateTimeWithAggregatesFilter<"AdmitCard"> | Date | string
  }

  export type AnswerSheetWhereInput = {
    AND?: AnswerSheetWhereInput | AnswerSheetWhereInput[]
    OR?: AnswerSheetWhereInput[]
    NOT?: AnswerSheetWhereInput | AnswerSheetWhereInput[]
    id?: StringFilter<"AnswerSheet"> | string
    examId?: StringFilter<"AnswerSheet"> | string
    applicationId?: StringFilter<"AnswerSheet"> | string
    rollNumber?: StringFilter<"AnswerSheet"> | string
    storageKey?: StringFilter<"AnswerSheet"> | string
    status?: EnumAnswerSheetStatusFilter<"AnswerSheet"> | $Enums.AnswerSheetStatus
    uploadedAt?: DateTimeFilter<"AnswerSheet"> | Date | string
    exam?: XOR<ExamScalarRelationFilter, ExamWhereInput>
  }

  export type AnswerSheetOrderByWithRelationInput = {
    id?: SortOrder
    examId?: SortOrder
    applicationId?: SortOrder
    rollNumber?: SortOrder
    storageKey?: SortOrder
    status?: SortOrder
    uploadedAt?: SortOrder
    exam?: ExamOrderByWithRelationInput
  }

  export type AnswerSheetWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    applicationId?: string
    AND?: AnswerSheetWhereInput | AnswerSheetWhereInput[]
    OR?: AnswerSheetWhereInput[]
    NOT?: AnswerSheetWhereInput | AnswerSheetWhereInput[]
    examId?: StringFilter<"AnswerSheet"> | string
    rollNumber?: StringFilter<"AnswerSheet"> | string
    storageKey?: StringFilter<"AnswerSheet"> | string
    status?: EnumAnswerSheetStatusFilter<"AnswerSheet"> | $Enums.AnswerSheetStatus
    uploadedAt?: DateTimeFilter<"AnswerSheet"> | Date | string
    exam?: XOR<ExamScalarRelationFilter, ExamWhereInput>
  }, "id" | "applicationId">

  export type AnswerSheetOrderByWithAggregationInput = {
    id?: SortOrder
    examId?: SortOrder
    applicationId?: SortOrder
    rollNumber?: SortOrder
    storageKey?: SortOrder
    status?: SortOrder
    uploadedAt?: SortOrder
    _count?: AnswerSheetCountOrderByAggregateInput
    _max?: AnswerSheetMaxOrderByAggregateInput
    _min?: AnswerSheetMinOrderByAggregateInput
  }

  export type AnswerSheetScalarWhereWithAggregatesInput = {
    AND?: AnswerSheetScalarWhereWithAggregatesInput | AnswerSheetScalarWhereWithAggregatesInput[]
    OR?: AnswerSheetScalarWhereWithAggregatesInput[]
    NOT?: AnswerSheetScalarWhereWithAggregatesInput | AnswerSheetScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"AnswerSheet"> | string
    examId?: StringWithAggregatesFilter<"AnswerSheet"> | string
    applicationId?: StringWithAggregatesFilter<"AnswerSheet"> | string
    rollNumber?: StringWithAggregatesFilter<"AnswerSheet"> | string
    storageKey?: StringWithAggregatesFilter<"AnswerSheet"> | string
    status?: EnumAnswerSheetStatusWithAggregatesFilter<"AnswerSheet"> | $Enums.AnswerSheetStatus
    uploadedAt?: DateTimeWithAggregatesFilter<"AnswerSheet"> | Date | string
  }

  export type OutboxEventWhereInput = {
    AND?: OutboxEventWhereInput | OutboxEventWhereInput[]
    OR?: OutboxEventWhereInput[]
    NOT?: OutboxEventWhereInput | OutboxEventWhereInput[]
    id?: StringFilter<"OutboxEvent"> | string
    aggregateType?: StringFilter<"OutboxEvent"> | string
    aggregateId?: StringFilter<"OutboxEvent"> | string
    eventType?: StringFilter<"OutboxEvent"> | string
    payload?: JsonFilter<"OutboxEvent">
    correlationId?: StringFilter<"OutboxEvent"> | string
    status?: EnumOutboxStatusFilter<"OutboxEvent"> | $Enums.OutboxStatus
    attempts?: IntFilter<"OutboxEvent"> | number
    lastError?: StringNullableFilter<"OutboxEvent"> | string | null
    createdAt?: DateTimeFilter<"OutboxEvent"> | Date | string
    processedAt?: DateTimeNullableFilter<"OutboxEvent"> | Date | string | null
  }

  export type OutboxEventOrderByWithRelationInput = {
    id?: SortOrder
    aggregateType?: SortOrder
    aggregateId?: SortOrder
    eventType?: SortOrder
    payload?: SortOrder
    correlationId?: SortOrder
    status?: SortOrder
    attempts?: SortOrder
    lastError?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    processedAt?: SortOrderInput | SortOrder
  }

  export type OutboxEventWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: OutboxEventWhereInput | OutboxEventWhereInput[]
    OR?: OutboxEventWhereInput[]
    NOT?: OutboxEventWhereInput | OutboxEventWhereInput[]
    aggregateType?: StringFilter<"OutboxEvent"> | string
    aggregateId?: StringFilter<"OutboxEvent"> | string
    eventType?: StringFilter<"OutboxEvent"> | string
    payload?: JsonFilter<"OutboxEvent">
    correlationId?: StringFilter<"OutboxEvent"> | string
    status?: EnumOutboxStatusFilter<"OutboxEvent"> | $Enums.OutboxStatus
    attempts?: IntFilter<"OutboxEvent"> | number
    lastError?: StringNullableFilter<"OutboxEvent"> | string | null
    createdAt?: DateTimeFilter<"OutboxEvent"> | Date | string
    processedAt?: DateTimeNullableFilter<"OutboxEvent"> | Date | string | null
  }, "id">

  export type OutboxEventOrderByWithAggregationInput = {
    id?: SortOrder
    aggregateType?: SortOrder
    aggregateId?: SortOrder
    eventType?: SortOrder
    payload?: SortOrder
    correlationId?: SortOrder
    status?: SortOrder
    attempts?: SortOrder
    lastError?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    processedAt?: SortOrderInput | SortOrder
    _count?: OutboxEventCountOrderByAggregateInput
    _avg?: OutboxEventAvgOrderByAggregateInput
    _max?: OutboxEventMaxOrderByAggregateInput
    _min?: OutboxEventMinOrderByAggregateInput
    _sum?: OutboxEventSumOrderByAggregateInput
  }

  export type OutboxEventScalarWhereWithAggregatesInput = {
    AND?: OutboxEventScalarWhereWithAggregatesInput | OutboxEventScalarWhereWithAggregatesInput[]
    OR?: OutboxEventScalarWhereWithAggregatesInput[]
    NOT?: OutboxEventScalarWhereWithAggregatesInput | OutboxEventScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"OutboxEvent"> | string
    aggregateType?: StringWithAggregatesFilter<"OutboxEvent"> | string
    aggregateId?: StringWithAggregatesFilter<"OutboxEvent"> | string
    eventType?: StringWithAggregatesFilter<"OutboxEvent"> | string
    payload?: JsonWithAggregatesFilter<"OutboxEvent">
    correlationId?: StringWithAggregatesFilter<"OutboxEvent"> | string
    status?: EnumOutboxStatusWithAggregatesFilter<"OutboxEvent"> | $Enums.OutboxStatus
    attempts?: IntWithAggregatesFilter<"OutboxEvent"> | number
    lastError?: StringNullableWithAggregatesFilter<"OutboxEvent"> | string | null
    createdAt?: DateTimeWithAggregatesFilter<"OutboxEvent"> | Date | string
    processedAt?: DateTimeNullableWithAggregatesFilter<"OutboxEvent"> | Date | string | null
  }

  export type ExamCreateInput = {
    id?: string
    code: string
    name: string
    totalSeats: number
    registrationOpenAt: Date | string
    registrationCloseAt: Date | string
    resultPublishAt: Date | string
    createdAt?: Date | string
    centres?: ExamCentreCreateNestedManyWithoutExamInput
    seatAllocations?: SeatAllocationCreateNestedManyWithoutExamInput
    answerSheets?: AnswerSheetCreateNestedManyWithoutExamInput
  }

  export type ExamUncheckedCreateInput = {
    id?: string
    code: string
    name: string
    totalSeats: number
    registrationOpenAt: Date | string
    registrationCloseAt: Date | string
    resultPublishAt: Date | string
    createdAt?: Date | string
    centres?: ExamCentreUncheckedCreateNestedManyWithoutExamInput
    seatAllocations?: SeatAllocationUncheckedCreateNestedManyWithoutExamInput
    answerSheets?: AnswerSheetUncheckedCreateNestedManyWithoutExamInput
  }

  export type ExamUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    code?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    totalSeats?: IntFieldUpdateOperationsInput | number
    registrationOpenAt?: DateTimeFieldUpdateOperationsInput | Date | string
    registrationCloseAt?: DateTimeFieldUpdateOperationsInput | Date | string
    resultPublishAt?: DateTimeFieldUpdateOperationsInput | Date | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    centres?: ExamCentreUpdateManyWithoutExamNestedInput
    seatAllocations?: SeatAllocationUpdateManyWithoutExamNestedInput
    answerSheets?: AnswerSheetUpdateManyWithoutExamNestedInput
  }

  export type ExamUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    code?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    totalSeats?: IntFieldUpdateOperationsInput | number
    registrationOpenAt?: DateTimeFieldUpdateOperationsInput | Date | string
    registrationCloseAt?: DateTimeFieldUpdateOperationsInput | Date | string
    resultPublishAt?: DateTimeFieldUpdateOperationsInput | Date | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    centres?: ExamCentreUncheckedUpdateManyWithoutExamNestedInput
    seatAllocations?: SeatAllocationUncheckedUpdateManyWithoutExamNestedInput
    answerSheets?: AnswerSheetUncheckedUpdateManyWithoutExamNestedInput
  }

  export type ExamCreateManyInput = {
    id?: string
    code: string
    name: string
    totalSeats: number
    registrationOpenAt: Date | string
    registrationCloseAt: Date | string
    resultPublishAt: Date | string
    createdAt?: Date | string
  }

  export type ExamUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    code?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    totalSeats?: IntFieldUpdateOperationsInput | number
    registrationOpenAt?: DateTimeFieldUpdateOperationsInput | Date | string
    registrationCloseAt?: DateTimeFieldUpdateOperationsInput | Date | string
    resultPublishAt?: DateTimeFieldUpdateOperationsInput | Date | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ExamUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    code?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    totalSeats?: IntFieldUpdateOperationsInput | number
    registrationOpenAt?: DateTimeFieldUpdateOperationsInput | Date | string
    registrationCloseAt?: DateTimeFieldUpdateOperationsInput | Date | string
    resultPublishAt?: DateTimeFieldUpdateOperationsInput | Date | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ExamCentreCreateInput = {
    id?: string
    name: string
    capacity: number
    allocatedCount?: number
    exam: ExamCreateNestedOneWithoutCentresInput
    seatAllocations?: SeatAllocationCreateNestedManyWithoutCentreInput
  }

  export type ExamCentreUncheckedCreateInput = {
    id?: string
    examId: string
    name: string
    capacity: number
    allocatedCount?: number
    seatAllocations?: SeatAllocationUncheckedCreateNestedManyWithoutCentreInput
  }

  export type ExamCentreUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    capacity?: IntFieldUpdateOperationsInput | number
    allocatedCount?: IntFieldUpdateOperationsInput | number
    exam?: ExamUpdateOneRequiredWithoutCentresNestedInput
    seatAllocations?: SeatAllocationUpdateManyWithoutCentreNestedInput
  }

  export type ExamCentreUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    examId?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    capacity?: IntFieldUpdateOperationsInput | number
    allocatedCount?: IntFieldUpdateOperationsInput | number
    seatAllocations?: SeatAllocationUncheckedUpdateManyWithoutCentreNestedInput
  }

  export type ExamCentreCreateManyInput = {
    id?: string
    examId: string
    name: string
    capacity: number
    allocatedCount?: number
  }

  export type ExamCentreUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    capacity?: IntFieldUpdateOperationsInput | number
    allocatedCount?: IntFieldUpdateOperationsInput | number
  }

  export type ExamCentreUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    examId?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    capacity?: IntFieldUpdateOperationsInput | number
    allocatedCount?: IntFieldUpdateOperationsInput | number
  }

  export type SeatAllocationCreateInput = {
    id?: string
    applicationId: string
    rollNumber: string
    seatNumber: string
    status?: $Enums.SeatAllocationStatus
    createdAt?: Date | string
    exam: ExamCreateNestedOneWithoutSeatAllocationsInput
    centre: ExamCentreCreateNestedOneWithoutSeatAllocationsInput
  }

  export type SeatAllocationUncheckedCreateInput = {
    id?: string
    examId: string
    centreId: string
    applicationId: string
    rollNumber: string
    seatNumber: string
    status?: $Enums.SeatAllocationStatus
    createdAt?: Date | string
  }

  export type SeatAllocationUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    applicationId?: StringFieldUpdateOperationsInput | string
    rollNumber?: StringFieldUpdateOperationsInput | string
    seatNumber?: StringFieldUpdateOperationsInput | string
    status?: EnumSeatAllocationStatusFieldUpdateOperationsInput | $Enums.SeatAllocationStatus
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    exam?: ExamUpdateOneRequiredWithoutSeatAllocationsNestedInput
    centre?: ExamCentreUpdateOneRequiredWithoutSeatAllocationsNestedInput
  }

  export type SeatAllocationUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    examId?: StringFieldUpdateOperationsInput | string
    centreId?: StringFieldUpdateOperationsInput | string
    applicationId?: StringFieldUpdateOperationsInput | string
    rollNumber?: StringFieldUpdateOperationsInput | string
    seatNumber?: StringFieldUpdateOperationsInput | string
    status?: EnumSeatAllocationStatusFieldUpdateOperationsInput | $Enums.SeatAllocationStatus
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type SeatAllocationCreateManyInput = {
    id?: string
    examId: string
    centreId: string
    applicationId: string
    rollNumber: string
    seatNumber: string
    status?: $Enums.SeatAllocationStatus
    createdAt?: Date | string
  }

  export type SeatAllocationUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    applicationId?: StringFieldUpdateOperationsInput | string
    rollNumber?: StringFieldUpdateOperationsInput | string
    seatNumber?: StringFieldUpdateOperationsInput | string
    status?: EnumSeatAllocationStatusFieldUpdateOperationsInput | $Enums.SeatAllocationStatus
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type SeatAllocationUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    examId?: StringFieldUpdateOperationsInput | string
    centreId?: StringFieldUpdateOperationsInput | string
    applicationId?: StringFieldUpdateOperationsInput | string
    rollNumber?: StringFieldUpdateOperationsInput | string
    seatNumber?: StringFieldUpdateOperationsInput | string
    status?: EnumSeatAllocationStatusFieldUpdateOperationsInput | $Enums.SeatAllocationStatus
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type AdmitCardCreateInput = {
    id?: string
    applicationId: string
    rollNumber: string
    storageKey: string
    qrPayload: string
    qrSignature: string
    issuedAt?: Date | string
  }

  export type AdmitCardUncheckedCreateInput = {
    id?: string
    applicationId: string
    rollNumber: string
    storageKey: string
    qrPayload: string
    qrSignature: string
    issuedAt?: Date | string
  }

  export type AdmitCardUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    applicationId?: StringFieldUpdateOperationsInput | string
    rollNumber?: StringFieldUpdateOperationsInput | string
    storageKey?: StringFieldUpdateOperationsInput | string
    qrPayload?: StringFieldUpdateOperationsInput | string
    qrSignature?: StringFieldUpdateOperationsInput | string
    issuedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type AdmitCardUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    applicationId?: StringFieldUpdateOperationsInput | string
    rollNumber?: StringFieldUpdateOperationsInput | string
    storageKey?: StringFieldUpdateOperationsInput | string
    qrPayload?: StringFieldUpdateOperationsInput | string
    qrSignature?: StringFieldUpdateOperationsInput | string
    issuedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type AdmitCardCreateManyInput = {
    id?: string
    applicationId: string
    rollNumber: string
    storageKey: string
    qrPayload: string
    qrSignature: string
    issuedAt?: Date | string
  }

  export type AdmitCardUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    applicationId?: StringFieldUpdateOperationsInput | string
    rollNumber?: StringFieldUpdateOperationsInput | string
    storageKey?: StringFieldUpdateOperationsInput | string
    qrPayload?: StringFieldUpdateOperationsInput | string
    qrSignature?: StringFieldUpdateOperationsInput | string
    issuedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type AdmitCardUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    applicationId?: StringFieldUpdateOperationsInput | string
    rollNumber?: StringFieldUpdateOperationsInput | string
    storageKey?: StringFieldUpdateOperationsInput | string
    qrPayload?: StringFieldUpdateOperationsInput | string
    qrSignature?: StringFieldUpdateOperationsInput | string
    issuedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type AnswerSheetCreateInput = {
    id?: string
    applicationId: string
    rollNumber: string
    storageKey: string
    status?: $Enums.AnswerSheetStatus
    uploadedAt?: Date | string
    exam: ExamCreateNestedOneWithoutAnswerSheetsInput
  }

  export type AnswerSheetUncheckedCreateInput = {
    id?: string
    examId: string
    applicationId: string
    rollNumber: string
    storageKey: string
    status?: $Enums.AnswerSheetStatus
    uploadedAt?: Date | string
  }

  export type AnswerSheetUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    applicationId?: StringFieldUpdateOperationsInput | string
    rollNumber?: StringFieldUpdateOperationsInput | string
    storageKey?: StringFieldUpdateOperationsInput | string
    status?: EnumAnswerSheetStatusFieldUpdateOperationsInput | $Enums.AnswerSheetStatus
    uploadedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    exam?: ExamUpdateOneRequiredWithoutAnswerSheetsNestedInput
  }

  export type AnswerSheetUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    examId?: StringFieldUpdateOperationsInput | string
    applicationId?: StringFieldUpdateOperationsInput | string
    rollNumber?: StringFieldUpdateOperationsInput | string
    storageKey?: StringFieldUpdateOperationsInput | string
    status?: EnumAnswerSheetStatusFieldUpdateOperationsInput | $Enums.AnswerSheetStatus
    uploadedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type AnswerSheetCreateManyInput = {
    id?: string
    examId: string
    applicationId: string
    rollNumber: string
    storageKey: string
    status?: $Enums.AnswerSheetStatus
    uploadedAt?: Date | string
  }

  export type AnswerSheetUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    applicationId?: StringFieldUpdateOperationsInput | string
    rollNumber?: StringFieldUpdateOperationsInput | string
    storageKey?: StringFieldUpdateOperationsInput | string
    status?: EnumAnswerSheetStatusFieldUpdateOperationsInput | $Enums.AnswerSheetStatus
    uploadedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type AnswerSheetUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    examId?: StringFieldUpdateOperationsInput | string
    applicationId?: StringFieldUpdateOperationsInput | string
    rollNumber?: StringFieldUpdateOperationsInput | string
    storageKey?: StringFieldUpdateOperationsInput | string
    status?: EnumAnswerSheetStatusFieldUpdateOperationsInput | $Enums.AnswerSheetStatus
    uploadedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type OutboxEventCreateInput = {
    id?: string
    aggregateType: string
    aggregateId: string
    eventType: string
    payload: JsonNullValueInput | InputJsonValue
    correlationId: string
    status?: $Enums.OutboxStatus
    attempts?: number
    lastError?: string | null
    createdAt?: Date | string
    processedAt?: Date | string | null
  }

  export type OutboxEventUncheckedCreateInput = {
    id?: string
    aggregateType: string
    aggregateId: string
    eventType: string
    payload: JsonNullValueInput | InputJsonValue
    correlationId: string
    status?: $Enums.OutboxStatus
    attempts?: number
    lastError?: string | null
    createdAt?: Date | string
    processedAt?: Date | string | null
  }

  export type OutboxEventUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    aggregateType?: StringFieldUpdateOperationsInput | string
    aggregateId?: StringFieldUpdateOperationsInput | string
    eventType?: StringFieldUpdateOperationsInput | string
    payload?: JsonNullValueInput | InputJsonValue
    correlationId?: StringFieldUpdateOperationsInput | string
    status?: EnumOutboxStatusFieldUpdateOperationsInput | $Enums.OutboxStatus
    attempts?: IntFieldUpdateOperationsInput | number
    lastError?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    processedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
  }

  export type OutboxEventUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    aggregateType?: StringFieldUpdateOperationsInput | string
    aggregateId?: StringFieldUpdateOperationsInput | string
    eventType?: StringFieldUpdateOperationsInput | string
    payload?: JsonNullValueInput | InputJsonValue
    correlationId?: StringFieldUpdateOperationsInput | string
    status?: EnumOutboxStatusFieldUpdateOperationsInput | $Enums.OutboxStatus
    attempts?: IntFieldUpdateOperationsInput | number
    lastError?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    processedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
  }

  export type OutboxEventCreateManyInput = {
    id?: string
    aggregateType: string
    aggregateId: string
    eventType: string
    payload: JsonNullValueInput | InputJsonValue
    correlationId: string
    status?: $Enums.OutboxStatus
    attempts?: number
    lastError?: string | null
    createdAt?: Date | string
    processedAt?: Date | string | null
  }

  export type OutboxEventUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    aggregateType?: StringFieldUpdateOperationsInput | string
    aggregateId?: StringFieldUpdateOperationsInput | string
    eventType?: StringFieldUpdateOperationsInput | string
    payload?: JsonNullValueInput | InputJsonValue
    correlationId?: StringFieldUpdateOperationsInput | string
    status?: EnumOutboxStatusFieldUpdateOperationsInput | $Enums.OutboxStatus
    attempts?: IntFieldUpdateOperationsInput | number
    lastError?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    processedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
  }

  export type OutboxEventUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    aggregateType?: StringFieldUpdateOperationsInput | string
    aggregateId?: StringFieldUpdateOperationsInput | string
    eventType?: StringFieldUpdateOperationsInput | string
    payload?: JsonNullValueInput | InputJsonValue
    correlationId?: StringFieldUpdateOperationsInput | string
    status?: EnumOutboxStatusFieldUpdateOperationsInput | $Enums.OutboxStatus
    attempts?: IntFieldUpdateOperationsInput | number
    lastError?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    processedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
  }

  export type StringFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedStringFilter<$PrismaModel> | string
  }

  export type IntFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[] | ListIntFieldRefInput<$PrismaModel>
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel>
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntFilter<$PrismaModel> | number
  }

  export type DateTimeFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeFilter<$PrismaModel> | Date | string
  }

  export type ExamCentreListRelationFilter = {
    every?: ExamCentreWhereInput
    some?: ExamCentreWhereInput
    none?: ExamCentreWhereInput
  }

  export type SeatAllocationListRelationFilter = {
    every?: SeatAllocationWhereInput
    some?: SeatAllocationWhereInput
    none?: SeatAllocationWhereInput
  }

  export type AnswerSheetListRelationFilter = {
    every?: AnswerSheetWhereInput
    some?: AnswerSheetWhereInput
    none?: AnswerSheetWhereInput
  }

  export type ExamCentreOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type SeatAllocationOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type AnswerSheetOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type ExamCountOrderByAggregateInput = {
    id?: SortOrder
    code?: SortOrder
    name?: SortOrder
    totalSeats?: SortOrder
    registrationOpenAt?: SortOrder
    registrationCloseAt?: SortOrder
    resultPublishAt?: SortOrder
    createdAt?: SortOrder
  }

  export type ExamAvgOrderByAggregateInput = {
    totalSeats?: SortOrder
  }

  export type ExamMaxOrderByAggregateInput = {
    id?: SortOrder
    code?: SortOrder
    name?: SortOrder
    totalSeats?: SortOrder
    registrationOpenAt?: SortOrder
    registrationCloseAt?: SortOrder
    resultPublishAt?: SortOrder
    createdAt?: SortOrder
  }

  export type ExamMinOrderByAggregateInput = {
    id?: SortOrder
    code?: SortOrder
    name?: SortOrder
    totalSeats?: SortOrder
    registrationOpenAt?: SortOrder
    registrationCloseAt?: SortOrder
    resultPublishAt?: SortOrder
    createdAt?: SortOrder
  }

  export type ExamSumOrderByAggregateInput = {
    totalSeats?: SortOrder
  }

  export type StringWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedStringWithAggregatesFilter<$PrismaModel> | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedStringFilter<$PrismaModel>
    _max?: NestedStringFilter<$PrismaModel>
  }

  export type IntWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[] | ListIntFieldRefInput<$PrismaModel>
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel>
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntWithAggregatesFilter<$PrismaModel> | number
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedFloatFilter<$PrismaModel>
    _sum?: NestedIntFilter<$PrismaModel>
    _min?: NestedIntFilter<$PrismaModel>
    _max?: NestedIntFilter<$PrismaModel>
  }

  export type DateTimeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeWithAggregatesFilter<$PrismaModel> | Date | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedDateTimeFilter<$PrismaModel>
    _max?: NestedDateTimeFilter<$PrismaModel>
  }

  export type ExamScalarRelationFilter = {
    is?: ExamWhereInput
    isNot?: ExamWhereInput
  }

  export type ExamCentreCountOrderByAggregateInput = {
    id?: SortOrder
    examId?: SortOrder
    name?: SortOrder
    capacity?: SortOrder
    allocatedCount?: SortOrder
  }

  export type ExamCentreAvgOrderByAggregateInput = {
    capacity?: SortOrder
    allocatedCount?: SortOrder
  }

  export type ExamCentreMaxOrderByAggregateInput = {
    id?: SortOrder
    examId?: SortOrder
    name?: SortOrder
    capacity?: SortOrder
    allocatedCount?: SortOrder
  }

  export type ExamCentreMinOrderByAggregateInput = {
    id?: SortOrder
    examId?: SortOrder
    name?: SortOrder
    capacity?: SortOrder
    allocatedCount?: SortOrder
  }

  export type ExamCentreSumOrderByAggregateInput = {
    capacity?: SortOrder
    allocatedCount?: SortOrder
  }

  export type EnumSeatAllocationStatusFilter<$PrismaModel = never> = {
    equals?: $Enums.SeatAllocationStatus | EnumSeatAllocationStatusFieldRefInput<$PrismaModel>
    in?: $Enums.SeatAllocationStatus[] | ListEnumSeatAllocationStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.SeatAllocationStatus[] | ListEnumSeatAllocationStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumSeatAllocationStatusFilter<$PrismaModel> | $Enums.SeatAllocationStatus
  }

  export type ExamCentreScalarRelationFilter = {
    is?: ExamCentreWhereInput
    isNot?: ExamCentreWhereInput
  }

  export type SeatAllocationCountOrderByAggregateInput = {
    id?: SortOrder
    examId?: SortOrder
    centreId?: SortOrder
    applicationId?: SortOrder
    rollNumber?: SortOrder
    seatNumber?: SortOrder
    status?: SortOrder
    createdAt?: SortOrder
  }

  export type SeatAllocationMaxOrderByAggregateInput = {
    id?: SortOrder
    examId?: SortOrder
    centreId?: SortOrder
    applicationId?: SortOrder
    rollNumber?: SortOrder
    seatNumber?: SortOrder
    status?: SortOrder
    createdAt?: SortOrder
  }

  export type SeatAllocationMinOrderByAggregateInput = {
    id?: SortOrder
    examId?: SortOrder
    centreId?: SortOrder
    applicationId?: SortOrder
    rollNumber?: SortOrder
    seatNumber?: SortOrder
    status?: SortOrder
    createdAt?: SortOrder
  }

  export type EnumSeatAllocationStatusWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.SeatAllocationStatus | EnumSeatAllocationStatusFieldRefInput<$PrismaModel>
    in?: $Enums.SeatAllocationStatus[] | ListEnumSeatAllocationStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.SeatAllocationStatus[] | ListEnumSeatAllocationStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumSeatAllocationStatusWithAggregatesFilter<$PrismaModel> | $Enums.SeatAllocationStatus
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumSeatAllocationStatusFilter<$PrismaModel>
    _max?: NestedEnumSeatAllocationStatusFilter<$PrismaModel>
  }

  export type AdmitCardCountOrderByAggregateInput = {
    id?: SortOrder
    applicationId?: SortOrder
    rollNumber?: SortOrder
    storageKey?: SortOrder
    qrPayload?: SortOrder
    qrSignature?: SortOrder
    issuedAt?: SortOrder
  }

  export type AdmitCardMaxOrderByAggregateInput = {
    id?: SortOrder
    applicationId?: SortOrder
    rollNumber?: SortOrder
    storageKey?: SortOrder
    qrPayload?: SortOrder
    qrSignature?: SortOrder
    issuedAt?: SortOrder
  }

  export type AdmitCardMinOrderByAggregateInput = {
    id?: SortOrder
    applicationId?: SortOrder
    rollNumber?: SortOrder
    storageKey?: SortOrder
    qrPayload?: SortOrder
    qrSignature?: SortOrder
    issuedAt?: SortOrder
  }

  export type EnumAnswerSheetStatusFilter<$PrismaModel = never> = {
    equals?: $Enums.AnswerSheetStatus | EnumAnswerSheetStatusFieldRefInput<$PrismaModel>
    in?: $Enums.AnswerSheetStatus[] | ListEnumAnswerSheetStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.AnswerSheetStatus[] | ListEnumAnswerSheetStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumAnswerSheetStatusFilter<$PrismaModel> | $Enums.AnswerSheetStatus
  }

  export type AnswerSheetCountOrderByAggregateInput = {
    id?: SortOrder
    examId?: SortOrder
    applicationId?: SortOrder
    rollNumber?: SortOrder
    storageKey?: SortOrder
    status?: SortOrder
    uploadedAt?: SortOrder
  }

  export type AnswerSheetMaxOrderByAggregateInput = {
    id?: SortOrder
    examId?: SortOrder
    applicationId?: SortOrder
    rollNumber?: SortOrder
    storageKey?: SortOrder
    status?: SortOrder
    uploadedAt?: SortOrder
  }

  export type AnswerSheetMinOrderByAggregateInput = {
    id?: SortOrder
    examId?: SortOrder
    applicationId?: SortOrder
    rollNumber?: SortOrder
    storageKey?: SortOrder
    status?: SortOrder
    uploadedAt?: SortOrder
  }

  export type EnumAnswerSheetStatusWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.AnswerSheetStatus | EnumAnswerSheetStatusFieldRefInput<$PrismaModel>
    in?: $Enums.AnswerSheetStatus[] | ListEnumAnswerSheetStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.AnswerSheetStatus[] | ListEnumAnswerSheetStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumAnswerSheetStatusWithAggregatesFilter<$PrismaModel> | $Enums.AnswerSheetStatus
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumAnswerSheetStatusFilter<$PrismaModel>
    _max?: NestedEnumAnswerSheetStatusFilter<$PrismaModel>
  }
  export type JsonFilter<$PrismaModel = never> = 
    | PatchUndefined<
        Either<Required<JsonFilterBase<$PrismaModel>>, Exclude<keyof Required<JsonFilterBase<$PrismaModel>>, 'path'>>,
        Required<JsonFilterBase<$PrismaModel>>
      >
    | OptionalFlat<Omit<Required<JsonFilterBase<$PrismaModel>>, 'path'>>

  export type JsonFilterBase<$PrismaModel = never> = {
    equals?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | JsonNullValueFilter
    path?: string[]
    mode?: QueryMode | EnumQueryModeFieldRefInput<$PrismaModel>
    string_contains?: string | StringFieldRefInput<$PrismaModel>
    string_starts_with?: string | StringFieldRefInput<$PrismaModel>
    string_ends_with?: string | StringFieldRefInput<$PrismaModel>
    array_starts_with?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    array_ends_with?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    array_contains?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    lt?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    lte?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    gt?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    gte?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    not?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | JsonNullValueFilter
  }

  export type EnumOutboxStatusFilter<$PrismaModel = never> = {
    equals?: $Enums.OutboxStatus | EnumOutboxStatusFieldRefInput<$PrismaModel>
    in?: $Enums.OutboxStatus[] | ListEnumOutboxStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.OutboxStatus[] | ListEnumOutboxStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumOutboxStatusFilter<$PrismaModel> | $Enums.OutboxStatus
  }

  export type StringNullableFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedStringNullableFilter<$PrismaModel> | string | null
  }

  export type DateTimeNullableFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel> | null
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeNullableFilter<$PrismaModel> | Date | string | null
  }

  export type SortOrderInput = {
    sort: SortOrder
    nulls?: NullsOrder
  }

  export type OutboxEventCountOrderByAggregateInput = {
    id?: SortOrder
    aggregateType?: SortOrder
    aggregateId?: SortOrder
    eventType?: SortOrder
    payload?: SortOrder
    correlationId?: SortOrder
    status?: SortOrder
    attempts?: SortOrder
    lastError?: SortOrder
    createdAt?: SortOrder
    processedAt?: SortOrder
  }

  export type OutboxEventAvgOrderByAggregateInput = {
    attempts?: SortOrder
  }

  export type OutboxEventMaxOrderByAggregateInput = {
    id?: SortOrder
    aggregateType?: SortOrder
    aggregateId?: SortOrder
    eventType?: SortOrder
    correlationId?: SortOrder
    status?: SortOrder
    attempts?: SortOrder
    lastError?: SortOrder
    createdAt?: SortOrder
    processedAt?: SortOrder
  }

  export type OutboxEventMinOrderByAggregateInput = {
    id?: SortOrder
    aggregateType?: SortOrder
    aggregateId?: SortOrder
    eventType?: SortOrder
    correlationId?: SortOrder
    status?: SortOrder
    attempts?: SortOrder
    lastError?: SortOrder
    createdAt?: SortOrder
    processedAt?: SortOrder
  }

  export type OutboxEventSumOrderByAggregateInput = {
    attempts?: SortOrder
  }
  export type JsonWithAggregatesFilter<$PrismaModel = never> = 
    | PatchUndefined<
        Either<Required<JsonWithAggregatesFilterBase<$PrismaModel>>, Exclude<keyof Required<JsonWithAggregatesFilterBase<$PrismaModel>>, 'path'>>,
        Required<JsonWithAggregatesFilterBase<$PrismaModel>>
      >
    | OptionalFlat<Omit<Required<JsonWithAggregatesFilterBase<$PrismaModel>>, 'path'>>

  export type JsonWithAggregatesFilterBase<$PrismaModel = never> = {
    equals?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | JsonNullValueFilter
    path?: string[]
    mode?: QueryMode | EnumQueryModeFieldRefInput<$PrismaModel>
    string_contains?: string | StringFieldRefInput<$PrismaModel>
    string_starts_with?: string | StringFieldRefInput<$PrismaModel>
    string_ends_with?: string | StringFieldRefInput<$PrismaModel>
    array_starts_with?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    array_ends_with?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    array_contains?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    lt?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    lte?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    gt?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    gte?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    not?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | JsonNullValueFilter
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedJsonFilter<$PrismaModel>
    _max?: NestedJsonFilter<$PrismaModel>
  }

  export type EnumOutboxStatusWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.OutboxStatus | EnumOutboxStatusFieldRefInput<$PrismaModel>
    in?: $Enums.OutboxStatus[] | ListEnumOutboxStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.OutboxStatus[] | ListEnumOutboxStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumOutboxStatusWithAggregatesFilter<$PrismaModel> | $Enums.OutboxStatus
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumOutboxStatusFilter<$PrismaModel>
    _max?: NestedEnumOutboxStatusFilter<$PrismaModel>
  }

  export type StringNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedStringNullableWithAggregatesFilter<$PrismaModel> | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedStringNullableFilter<$PrismaModel>
    _max?: NestedStringNullableFilter<$PrismaModel>
  }

  export type DateTimeNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel> | null
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeNullableWithAggregatesFilter<$PrismaModel> | Date | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedDateTimeNullableFilter<$PrismaModel>
    _max?: NestedDateTimeNullableFilter<$PrismaModel>
  }

  export type ExamCentreCreateNestedManyWithoutExamInput = {
    create?: XOR<ExamCentreCreateWithoutExamInput, ExamCentreUncheckedCreateWithoutExamInput> | ExamCentreCreateWithoutExamInput[] | ExamCentreUncheckedCreateWithoutExamInput[]
    connectOrCreate?: ExamCentreCreateOrConnectWithoutExamInput | ExamCentreCreateOrConnectWithoutExamInput[]
    createMany?: ExamCentreCreateManyExamInputEnvelope
    connect?: ExamCentreWhereUniqueInput | ExamCentreWhereUniqueInput[]
  }

  export type SeatAllocationCreateNestedManyWithoutExamInput = {
    create?: XOR<SeatAllocationCreateWithoutExamInput, SeatAllocationUncheckedCreateWithoutExamInput> | SeatAllocationCreateWithoutExamInput[] | SeatAllocationUncheckedCreateWithoutExamInput[]
    connectOrCreate?: SeatAllocationCreateOrConnectWithoutExamInput | SeatAllocationCreateOrConnectWithoutExamInput[]
    createMany?: SeatAllocationCreateManyExamInputEnvelope
    connect?: SeatAllocationWhereUniqueInput | SeatAllocationWhereUniqueInput[]
  }

  export type AnswerSheetCreateNestedManyWithoutExamInput = {
    create?: XOR<AnswerSheetCreateWithoutExamInput, AnswerSheetUncheckedCreateWithoutExamInput> | AnswerSheetCreateWithoutExamInput[] | AnswerSheetUncheckedCreateWithoutExamInput[]
    connectOrCreate?: AnswerSheetCreateOrConnectWithoutExamInput | AnswerSheetCreateOrConnectWithoutExamInput[]
    createMany?: AnswerSheetCreateManyExamInputEnvelope
    connect?: AnswerSheetWhereUniqueInput | AnswerSheetWhereUniqueInput[]
  }

  export type ExamCentreUncheckedCreateNestedManyWithoutExamInput = {
    create?: XOR<ExamCentreCreateWithoutExamInput, ExamCentreUncheckedCreateWithoutExamInput> | ExamCentreCreateWithoutExamInput[] | ExamCentreUncheckedCreateWithoutExamInput[]
    connectOrCreate?: ExamCentreCreateOrConnectWithoutExamInput | ExamCentreCreateOrConnectWithoutExamInput[]
    createMany?: ExamCentreCreateManyExamInputEnvelope
    connect?: ExamCentreWhereUniqueInput | ExamCentreWhereUniqueInput[]
  }

  export type SeatAllocationUncheckedCreateNestedManyWithoutExamInput = {
    create?: XOR<SeatAllocationCreateWithoutExamInput, SeatAllocationUncheckedCreateWithoutExamInput> | SeatAllocationCreateWithoutExamInput[] | SeatAllocationUncheckedCreateWithoutExamInput[]
    connectOrCreate?: SeatAllocationCreateOrConnectWithoutExamInput | SeatAllocationCreateOrConnectWithoutExamInput[]
    createMany?: SeatAllocationCreateManyExamInputEnvelope
    connect?: SeatAllocationWhereUniqueInput | SeatAllocationWhereUniqueInput[]
  }

  export type AnswerSheetUncheckedCreateNestedManyWithoutExamInput = {
    create?: XOR<AnswerSheetCreateWithoutExamInput, AnswerSheetUncheckedCreateWithoutExamInput> | AnswerSheetCreateWithoutExamInput[] | AnswerSheetUncheckedCreateWithoutExamInput[]
    connectOrCreate?: AnswerSheetCreateOrConnectWithoutExamInput | AnswerSheetCreateOrConnectWithoutExamInput[]
    createMany?: AnswerSheetCreateManyExamInputEnvelope
    connect?: AnswerSheetWhereUniqueInput | AnswerSheetWhereUniqueInput[]
  }

  export type StringFieldUpdateOperationsInput = {
    set?: string
  }

  export type IntFieldUpdateOperationsInput = {
    set?: number
    increment?: number
    decrement?: number
    multiply?: number
    divide?: number
  }

  export type DateTimeFieldUpdateOperationsInput = {
    set?: Date | string
  }

  export type ExamCentreUpdateManyWithoutExamNestedInput = {
    create?: XOR<ExamCentreCreateWithoutExamInput, ExamCentreUncheckedCreateWithoutExamInput> | ExamCentreCreateWithoutExamInput[] | ExamCentreUncheckedCreateWithoutExamInput[]
    connectOrCreate?: ExamCentreCreateOrConnectWithoutExamInput | ExamCentreCreateOrConnectWithoutExamInput[]
    upsert?: ExamCentreUpsertWithWhereUniqueWithoutExamInput | ExamCentreUpsertWithWhereUniqueWithoutExamInput[]
    createMany?: ExamCentreCreateManyExamInputEnvelope
    set?: ExamCentreWhereUniqueInput | ExamCentreWhereUniqueInput[]
    disconnect?: ExamCentreWhereUniqueInput | ExamCentreWhereUniqueInput[]
    delete?: ExamCentreWhereUniqueInput | ExamCentreWhereUniqueInput[]
    connect?: ExamCentreWhereUniqueInput | ExamCentreWhereUniqueInput[]
    update?: ExamCentreUpdateWithWhereUniqueWithoutExamInput | ExamCentreUpdateWithWhereUniqueWithoutExamInput[]
    updateMany?: ExamCentreUpdateManyWithWhereWithoutExamInput | ExamCentreUpdateManyWithWhereWithoutExamInput[]
    deleteMany?: ExamCentreScalarWhereInput | ExamCentreScalarWhereInput[]
  }

  export type SeatAllocationUpdateManyWithoutExamNestedInput = {
    create?: XOR<SeatAllocationCreateWithoutExamInput, SeatAllocationUncheckedCreateWithoutExamInput> | SeatAllocationCreateWithoutExamInput[] | SeatAllocationUncheckedCreateWithoutExamInput[]
    connectOrCreate?: SeatAllocationCreateOrConnectWithoutExamInput | SeatAllocationCreateOrConnectWithoutExamInput[]
    upsert?: SeatAllocationUpsertWithWhereUniqueWithoutExamInput | SeatAllocationUpsertWithWhereUniqueWithoutExamInput[]
    createMany?: SeatAllocationCreateManyExamInputEnvelope
    set?: SeatAllocationWhereUniqueInput | SeatAllocationWhereUniqueInput[]
    disconnect?: SeatAllocationWhereUniqueInput | SeatAllocationWhereUniqueInput[]
    delete?: SeatAllocationWhereUniqueInput | SeatAllocationWhereUniqueInput[]
    connect?: SeatAllocationWhereUniqueInput | SeatAllocationWhereUniqueInput[]
    update?: SeatAllocationUpdateWithWhereUniqueWithoutExamInput | SeatAllocationUpdateWithWhereUniqueWithoutExamInput[]
    updateMany?: SeatAllocationUpdateManyWithWhereWithoutExamInput | SeatAllocationUpdateManyWithWhereWithoutExamInput[]
    deleteMany?: SeatAllocationScalarWhereInput | SeatAllocationScalarWhereInput[]
  }

  export type AnswerSheetUpdateManyWithoutExamNestedInput = {
    create?: XOR<AnswerSheetCreateWithoutExamInput, AnswerSheetUncheckedCreateWithoutExamInput> | AnswerSheetCreateWithoutExamInput[] | AnswerSheetUncheckedCreateWithoutExamInput[]
    connectOrCreate?: AnswerSheetCreateOrConnectWithoutExamInput | AnswerSheetCreateOrConnectWithoutExamInput[]
    upsert?: AnswerSheetUpsertWithWhereUniqueWithoutExamInput | AnswerSheetUpsertWithWhereUniqueWithoutExamInput[]
    createMany?: AnswerSheetCreateManyExamInputEnvelope
    set?: AnswerSheetWhereUniqueInput | AnswerSheetWhereUniqueInput[]
    disconnect?: AnswerSheetWhereUniqueInput | AnswerSheetWhereUniqueInput[]
    delete?: AnswerSheetWhereUniqueInput | AnswerSheetWhereUniqueInput[]
    connect?: AnswerSheetWhereUniqueInput | AnswerSheetWhereUniqueInput[]
    update?: AnswerSheetUpdateWithWhereUniqueWithoutExamInput | AnswerSheetUpdateWithWhereUniqueWithoutExamInput[]
    updateMany?: AnswerSheetUpdateManyWithWhereWithoutExamInput | AnswerSheetUpdateManyWithWhereWithoutExamInput[]
    deleteMany?: AnswerSheetScalarWhereInput | AnswerSheetScalarWhereInput[]
  }

  export type ExamCentreUncheckedUpdateManyWithoutExamNestedInput = {
    create?: XOR<ExamCentreCreateWithoutExamInput, ExamCentreUncheckedCreateWithoutExamInput> | ExamCentreCreateWithoutExamInput[] | ExamCentreUncheckedCreateWithoutExamInput[]
    connectOrCreate?: ExamCentreCreateOrConnectWithoutExamInput | ExamCentreCreateOrConnectWithoutExamInput[]
    upsert?: ExamCentreUpsertWithWhereUniqueWithoutExamInput | ExamCentreUpsertWithWhereUniqueWithoutExamInput[]
    createMany?: ExamCentreCreateManyExamInputEnvelope
    set?: ExamCentreWhereUniqueInput | ExamCentreWhereUniqueInput[]
    disconnect?: ExamCentreWhereUniqueInput | ExamCentreWhereUniqueInput[]
    delete?: ExamCentreWhereUniqueInput | ExamCentreWhereUniqueInput[]
    connect?: ExamCentreWhereUniqueInput | ExamCentreWhereUniqueInput[]
    update?: ExamCentreUpdateWithWhereUniqueWithoutExamInput | ExamCentreUpdateWithWhereUniqueWithoutExamInput[]
    updateMany?: ExamCentreUpdateManyWithWhereWithoutExamInput | ExamCentreUpdateManyWithWhereWithoutExamInput[]
    deleteMany?: ExamCentreScalarWhereInput | ExamCentreScalarWhereInput[]
  }

  export type SeatAllocationUncheckedUpdateManyWithoutExamNestedInput = {
    create?: XOR<SeatAllocationCreateWithoutExamInput, SeatAllocationUncheckedCreateWithoutExamInput> | SeatAllocationCreateWithoutExamInput[] | SeatAllocationUncheckedCreateWithoutExamInput[]
    connectOrCreate?: SeatAllocationCreateOrConnectWithoutExamInput | SeatAllocationCreateOrConnectWithoutExamInput[]
    upsert?: SeatAllocationUpsertWithWhereUniqueWithoutExamInput | SeatAllocationUpsertWithWhereUniqueWithoutExamInput[]
    createMany?: SeatAllocationCreateManyExamInputEnvelope
    set?: SeatAllocationWhereUniqueInput | SeatAllocationWhereUniqueInput[]
    disconnect?: SeatAllocationWhereUniqueInput | SeatAllocationWhereUniqueInput[]
    delete?: SeatAllocationWhereUniqueInput | SeatAllocationWhereUniqueInput[]
    connect?: SeatAllocationWhereUniqueInput | SeatAllocationWhereUniqueInput[]
    update?: SeatAllocationUpdateWithWhereUniqueWithoutExamInput | SeatAllocationUpdateWithWhereUniqueWithoutExamInput[]
    updateMany?: SeatAllocationUpdateManyWithWhereWithoutExamInput | SeatAllocationUpdateManyWithWhereWithoutExamInput[]
    deleteMany?: SeatAllocationScalarWhereInput | SeatAllocationScalarWhereInput[]
  }

  export type AnswerSheetUncheckedUpdateManyWithoutExamNestedInput = {
    create?: XOR<AnswerSheetCreateWithoutExamInput, AnswerSheetUncheckedCreateWithoutExamInput> | AnswerSheetCreateWithoutExamInput[] | AnswerSheetUncheckedCreateWithoutExamInput[]
    connectOrCreate?: AnswerSheetCreateOrConnectWithoutExamInput | AnswerSheetCreateOrConnectWithoutExamInput[]
    upsert?: AnswerSheetUpsertWithWhereUniqueWithoutExamInput | AnswerSheetUpsertWithWhereUniqueWithoutExamInput[]
    createMany?: AnswerSheetCreateManyExamInputEnvelope
    set?: AnswerSheetWhereUniqueInput | AnswerSheetWhereUniqueInput[]
    disconnect?: AnswerSheetWhereUniqueInput | AnswerSheetWhereUniqueInput[]
    delete?: AnswerSheetWhereUniqueInput | AnswerSheetWhereUniqueInput[]
    connect?: AnswerSheetWhereUniqueInput | AnswerSheetWhereUniqueInput[]
    update?: AnswerSheetUpdateWithWhereUniqueWithoutExamInput | AnswerSheetUpdateWithWhereUniqueWithoutExamInput[]
    updateMany?: AnswerSheetUpdateManyWithWhereWithoutExamInput | AnswerSheetUpdateManyWithWhereWithoutExamInput[]
    deleteMany?: AnswerSheetScalarWhereInput | AnswerSheetScalarWhereInput[]
  }

  export type ExamCreateNestedOneWithoutCentresInput = {
    create?: XOR<ExamCreateWithoutCentresInput, ExamUncheckedCreateWithoutCentresInput>
    connectOrCreate?: ExamCreateOrConnectWithoutCentresInput
    connect?: ExamWhereUniqueInput
  }

  export type SeatAllocationCreateNestedManyWithoutCentreInput = {
    create?: XOR<SeatAllocationCreateWithoutCentreInput, SeatAllocationUncheckedCreateWithoutCentreInput> | SeatAllocationCreateWithoutCentreInput[] | SeatAllocationUncheckedCreateWithoutCentreInput[]
    connectOrCreate?: SeatAllocationCreateOrConnectWithoutCentreInput | SeatAllocationCreateOrConnectWithoutCentreInput[]
    createMany?: SeatAllocationCreateManyCentreInputEnvelope
    connect?: SeatAllocationWhereUniqueInput | SeatAllocationWhereUniqueInput[]
  }

  export type SeatAllocationUncheckedCreateNestedManyWithoutCentreInput = {
    create?: XOR<SeatAllocationCreateWithoutCentreInput, SeatAllocationUncheckedCreateWithoutCentreInput> | SeatAllocationCreateWithoutCentreInput[] | SeatAllocationUncheckedCreateWithoutCentreInput[]
    connectOrCreate?: SeatAllocationCreateOrConnectWithoutCentreInput | SeatAllocationCreateOrConnectWithoutCentreInput[]
    createMany?: SeatAllocationCreateManyCentreInputEnvelope
    connect?: SeatAllocationWhereUniqueInput | SeatAllocationWhereUniqueInput[]
  }

  export type ExamUpdateOneRequiredWithoutCentresNestedInput = {
    create?: XOR<ExamCreateWithoutCentresInput, ExamUncheckedCreateWithoutCentresInput>
    connectOrCreate?: ExamCreateOrConnectWithoutCentresInput
    upsert?: ExamUpsertWithoutCentresInput
    connect?: ExamWhereUniqueInput
    update?: XOR<XOR<ExamUpdateToOneWithWhereWithoutCentresInput, ExamUpdateWithoutCentresInput>, ExamUncheckedUpdateWithoutCentresInput>
  }

  export type SeatAllocationUpdateManyWithoutCentreNestedInput = {
    create?: XOR<SeatAllocationCreateWithoutCentreInput, SeatAllocationUncheckedCreateWithoutCentreInput> | SeatAllocationCreateWithoutCentreInput[] | SeatAllocationUncheckedCreateWithoutCentreInput[]
    connectOrCreate?: SeatAllocationCreateOrConnectWithoutCentreInput | SeatAllocationCreateOrConnectWithoutCentreInput[]
    upsert?: SeatAllocationUpsertWithWhereUniqueWithoutCentreInput | SeatAllocationUpsertWithWhereUniqueWithoutCentreInput[]
    createMany?: SeatAllocationCreateManyCentreInputEnvelope
    set?: SeatAllocationWhereUniqueInput | SeatAllocationWhereUniqueInput[]
    disconnect?: SeatAllocationWhereUniqueInput | SeatAllocationWhereUniqueInput[]
    delete?: SeatAllocationWhereUniqueInput | SeatAllocationWhereUniqueInput[]
    connect?: SeatAllocationWhereUniqueInput | SeatAllocationWhereUniqueInput[]
    update?: SeatAllocationUpdateWithWhereUniqueWithoutCentreInput | SeatAllocationUpdateWithWhereUniqueWithoutCentreInput[]
    updateMany?: SeatAllocationUpdateManyWithWhereWithoutCentreInput | SeatAllocationUpdateManyWithWhereWithoutCentreInput[]
    deleteMany?: SeatAllocationScalarWhereInput | SeatAllocationScalarWhereInput[]
  }

  export type SeatAllocationUncheckedUpdateManyWithoutCentreNestedInput = {
    create?: XOR<SeatAllocationCreateWithoutCentreInput, SeatAllocationUncheckedCreateWithoutCentreInput> | SeatAllocationCreateWithoutCentreInput[] | SeatAllocationUncheckedCreateWithoutCentreInput[]
    connectOrCreate?: SeatAllocationCreateOrConnectWithoutCentreInput | SeatAllocationCreateOrConnectWithoutCentreInput[]
    upsert?: SeatAllocationUpsertWithWhereUniqueWithoutCentreInput | SeatAllocationUpsertWithWhereUniqueWithoutCentreInput[]
    createMany?: SeatAllocationCreateManyCentreInputEnvelope
    set?: SeatAllocationWhereUniqueInput | SeatAllocationWhereUniqueInput[]
    disconnect?: SeatAllocationWhereUniqueInput | SeatAllocationWhereUniqueInput[]
    delete?: SeatAllocationWhereUniqueInput | SeatAllocationWhereUniqueInput[]
    connect?: SeatAllocationWhereUniqueInput | SeatAllocationWhereUniqueInput[]
    update?: SeatAllocationUpdateWithWhereUniqueWithoutCentreInput | SeatAllocationUpdateWithWhereUniqueWithoutCentreInput[]
    updateMany?: SeatAllocationUpdateManyWithWhereWithoutCentreInput | SeatAllocationUpdateManyWithWhereWithoutCentreInput[]
    deleteMany?: SeatAllocationScalarWhereInput | SeatAllocationScalarWhereInput[]
  }

  export type ExamCreateNestedOneWithoutSeatAllocationsInput = {
    create?: XOR<ExamCreateWithoutSeatAllocationsInput, ExamUncheckedCreateWithoutSeatAllocationsInput>
    connectOrCreate?: ExamCreateOrConnectWithoutSeatAllocationsInput
    connect?: ExamWhereUniqueInput
  }

  export type ExamCentreCreateNestedOneWithoutSeatAllocationsInput = {
    create?: XOR<ExamCentreCreateWithoutSeatAllocationsInput, ExamCentreUncheckedCreateWithoutSeatAllocationsInput>
    connectOrCreate?: ExamCentreCreateOrConnectWithoutSeatAllocationsInput
    connect?: ExamCentreWhereUniqueInput
  }

  export type EnumSeatAllocationStatusFieldUpdateOperationsInput = {
    set?: $Enums.SeatAllocationStatus
  }

  export type ExamUpdateOneRequiredWithoutSeatAllocationsNestedInput = {
    create?: XOR<ExamCreateWithoutSeatAllocationsInput, ExamUncheckedCreateWithoutSeatAllocationsInput>
    connectOrCreate?: ExamCreateOrConnectWithoutSeatAllocationsInput
    upsert?: ExamUpsertWithoutSeatAllocationsInput
    connect?: ExamWhereUniqueInput
    update?: XOR<XOR<ExamUpdateToOneWithWhereWithoutSeatAllocationsInput, ExamUpdateWithoutSeatAllocationsInput>, ExamUncheckedUpdateWithoutSeatAllocationsInput>
  }

  export type ExamCentreUpdateOneRequiredWithoutSeatAllocationsNestedInput = {
    create?: XOR<ExamCentreCreateWithoutSeatAllocationsInput, ExamCentreUncheckedCreateWithoutSeatAllocationsInput>
    connectOrCreate?: ExamCentreCreateOrConnectWithoutSeatAllocationsInput
    upsert?: ExamCentreUpsertWithoutSeatAllocationsInput
    connect?: ExamCentreWhereUniqueInput
    update?: XOR<XOR<ExamCentreUpdateToOneWithWhereWithoutSeatAllocationsInput, ExamCentreUpdateWithoutSeatAllocationsInput>, ExamCentreUncheckedUpdateWithoutSeatAllocationsInput>
  }

  export type ExamCreateNestedOneWithoutAnswerSheetsInput = {
    create?: XOR<ExamCreateWithoutAnswerSheetsInput, ExamUncheckedCreateWithoutAnswerSheetsInput>
    connectOrCreate?: ExamCreateOrConnectWithoutAnswerSheetsInput
    connect?: ExamWhereUniqueInput
  }

  export type EnumAnswerSheetStatusFieldUpdateOperationsInput = {
    set?: $Enums.AnswerSheetStatus
  }

  export type ExamUpdateOneRequiredWithoutAnswerSheetsNestedInput = {
    create?: XOR<ExamCreateWithoutAnswerSheetsInput, ExamUncheckedCreateWithoutAnswerSheetsInput>
    connectOrCreate?: ExamCreateOrConnectWithoutAnswerSheetsInput
    upsert?: ExamUpsertWithoutAnswerSheetsInput
    connect?: ExamWhereUniqueInput
    update?: XOR<XOR<ExamUpdateToOneWithWhereWithoutAnswerSheetsInput, ExamUpdateWithoutAnswerSheetsInput>, ExamUncheckedUpdateWithoutAnswerSheetsInput>
  }

  export type EnumOutboxStatusFieldUpdateOperationsInput = {
    set?: $Enums.OutboxStatus
  }

  export type NullableStringFieldUpdateOperationsInput = {
    set?: string | null
  }

  export type NullableDateTimeFieldUpdateOperationsInput = {
    set?: Date | string | null
  }

  export type NestedStringFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringFilter<$PrismaModel> | string
  }

  export type NestedIntFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[] | ListIntFieldRefInput<$PrismaModel>
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel>
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntFilter<$PrismaModel> | number
  }

  export type NestedDateTimeFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeFilter<$PrismaModel> | Date | string
  }

  export type NestedStringWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringWithAggregatesFilter<$PrismaModel> | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedStringFilter<$PrismaModel>
    _max?: NestedStringFilter<$PrismaModel>
  }

  export type NestedIntWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[] | ListIntFieldRefInput<$PrismaModel>
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel>
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntWithAggregatesFilter<$PrismaModel> | number
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedFloatFilter<$PrismaModel>
    _sum?: NestedIntFilter<$PrismaModel>
    _min?: NestedIntFilter<$PrismaModel>
    _max?: NestedIntFilter<$PrismaModel>
  }

  export type NestedFloatFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel>
    in?: number[] | ListFloatFieldRefInput<$PrismaModel>
    notIn?: number[] | ListFloatFieldRefInput<$PrismaModel>
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatFilter<$PrismaModel> | number
  }

  export type NestedDateTimeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeWithAggregatesFilter<$PrismaModel> | Date | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedDateTimeFilter<$PrismaModel>
    _max?: NestedDateTimeFilter<$PrismaModel>
  }

  export type NestedEnumSeatAllocationStatusFilter<$PrismaModel = never> = {
    equals?: $Enums.SeatAllocationStatus | EnumSeatAllocationStatusFieldRefInput<$PrismaModel>
    in?: $Enums.SeatAllocationStatus[] | ListEnumSeatAllocationStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.SeatAllocationStatus[] | ListEnumSeatAllocationStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumSeatAllocationStatusFilter<$PrismaModel> | $Enums.SeatAllocationStatus
  }

  export type NestedEnumSeatAllocationStatusWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.SeatAllocationStatus | EnumSeatAllocationStatusFieldRefInput<$PrismaModel>
    in?: $Enums.SeatAllocationStatus[] | ListEnumSeatAllocationStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.SeatAllocationStatus[] | ListEnumSeatAllocationStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumSeatAllocationStatusWithAggregatesFilter<$PrismaModel> | $Enums.SeatAllocationStatus
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumSeatAllocationStatusFilter<$PrismaModel>
    _max?: NestedEnumSeatAllocationStatusFilter<$PrismaModel>
  }

  export type NestedEnumAnswerSheetStatusFilter<$PrismaModel = never> = {
    equals?: $Enums.AnswerSheetStatus | EnumAnswerSheetStatusFieldRefInput<$PrismaModel>
    in?: $Enums.AnswerSheetStatus[] | ListEnumAnswerSheetStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.AnswerSheetStatus[] | ListEnumAnswerSheetStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumAnswerSheetStatusFilter<$PrismaModel> | $Enums.AnswerSheetStatus
  }

  export type NestedEnumAnswerSheetStatusWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.AnswerSheetStatus | EnumAnswerSheetStatusFieldRefInput<$PrismaModel>
    in?: $Enums.AnswerSheetStatus[] | ListEnumAnswerSheetStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.AnswerSheetStatus[] | ListEnumAnswerSheetStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumAnswerSheetStatusWithAggregatesFilter<$PrismaModel> | $Enums.AnswerSheetStatus
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumAnswerSheetStatusFilter<$PrismaModel>
    _max?: NestedEnumAnswerSheetStatusFilter<$PrismaModel>
  }

  export type NestedEnumOutboxStatusFilter<$PrismaModel = never> = {
    equals?: $Enums.OutboxStatus | EnumOutboxStatusFieldRefInput<$PrismaModel>
    in?: $Enums.OutboxStatus[] | ListEnumOutboxStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.OutboxStatus[] | ListEnumOutboxStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumOutboxStatusFilter<$PrismaModel> | $Enums.OutboxStatus
  }

  export type NestedStringNullableFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringNullableFilter<$PrismaModel> | string | null
  }

  export type NestedDateTimeNullableFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel> | null
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeNullableFilter<$PrismaModel> | Date | string | null
  }
  export type NestedJsonFilter<$PrismaModel = never> = 
    | PatchUndefined<
        Either<Required<NestedJsonFilterBase<$PrismaModel>>, Exclude<keyof Required<NestedJsonFilterBase<$PrismaModel>>, 'path'>>,
        Required<NestedJsonFilterBase<$PrismaModel>>
      >
    | OptionalFlat<Omit<Required<NestedJsonFilterBase<$PrismaModel>>, 'path'>>

  export type NestedJsonFilterBase<$PrismaModel = never> = {
    equals?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | JsonNullValueFilter
    path?: string[]
    mode?: QueryMode | EnumQueryModeFieldRefInput<$PrismaModel>
    string_contains?: string | StringFieldRefInput<$PrismaModel>
    string_starts_with?: string | StringFieldRefInput<$PrismaModel>
    string_ends_with?: string | StringFieldRefInput<$PrismaModel>
    array_starts_with?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    array_ends_with?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    array_contains?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    lt?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    lte?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    gt?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    gte?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    not?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | JsonNullValueFilter
  }

  export type NestedEnumOutboxStatusWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.OutboxStatus | EnumOutboxStatusFieldRefInput<$PrismaModel>
    in?: $Enums.OutboxStatus[] | ListEnumOutboxStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.OutboxStatus[] | ListEnumOutboxStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumOutboxStatusWithAggregatesFilter<$PrismaModel> | $Enums.OutboxStatus
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumOutboxStatusFilter<$PrismaModel>
    _max?: NestedEnumOutboxStatusFilter<$PrismaModel>
  }

  export type NestedStringNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringNullableWithAggregatesFilter<$PrismaModel> | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedStringNullableFilter<$PrismaModel>
    _max?: NestedStringNullableFilter<$PrismaModel>
  }

  export type NestedIntNullableFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel> | null
    in?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntNullableFilter<$PrismaModel> | number | null
  }

  export type NestedDateTimeNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel> | null
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeNullableWithAggregatesFilter<$PrismaModel> | Date | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedDateTimeNullableFilter<$PrismaModel>
    _max?: NestedDateTimeNullableFilter<$PrismaModel>
  }

  export type ExamCentreCreateWithoutExamInput = {
    id?: string
    name: string
    capacity: number
    allocatedCount?: number
    seatAllocations?: SeatAllocationCreateNestedManyWithoutCentreInput
  }

  export type ExamCentreUncheckedCreateWithoutExamInput = {
    id?: string
    name: string
    capacity: number
    allocatedCount?: number
    seatAllocations?: SeatAllocationUncheckedCreateNestedManyWithoutCentreInput
  }

  export type ExamCentreCreateOrConnectWithoutExamInput = {
    where: ExamCentreWhereUniqueInput
    create: XOR<ExamCentreCreateWithoutExamInput, ExamCentreUncheckedCreateWithoutExamInput>
  }

  export type ExamCentreCreateManyExamInputEnvelope = {
    data: ExamCentreCreateManyExamInput | ExamCentreCreateManyExamInput[]
    skipDuplicates?: boolean
  }

  export type SeatAllocationCreateWithoutExamInput = {
    id?: string
    applicationId: string
    rollNumber: string
    seatNumber: string
    status?: $Enums.SeatAllocationStatus
    createdAt?: Date | string
    centre: ExamCentreCreateNestedOneWithoutSeatAllocationsInput
  }

  export type SeatAllocationUncheckedCreateWithoutExamInput = {
    id?: string
    centreId: string
    applicationId: string
    rollNumber: string
    seatNumber: string
    status?: $Enums.SeatAllocationStatus
    createdAt?: Date | string
  }

  export type SeatAllocationCreateOrConnectWithoutExamInput = {
    where: SeatAllocationWhereUniqueInput
    create: XOR<SeatAllocationCreateWithoutExamInput, SeatAllocationUncheckedCreateWithoutExamInput>
  }

  export type SeatAllocationCreateManyExamInputEnvelope = {
    data: SeatAllocationCreateManyExamInput | SeatAllocationCreateManyExamInput[]
    skipDuplicates?: boolean
  }

  export type AnswerSheetCreateWithoutExamInput = {
    id?: string
    applicationId: string
    rollNumber: string
    storageKey: string
    status?: $Enums.AnswerSheetStatus
    uploadedAt?: Date | string
  }

  export type AnswerSheetUncheckedCreateWithoutExamInput = {
    id?: string
    applicationId: string
    rollNumber: string
    storageKey: string
    status?: $Enums.AnswerSheetStatus
    uploadedAt?: Date | string
  }

  export type AnswerSheetCreateOrConnectWithoutExamInput = {
    where: AnswerSheetWhereUniqueInput
    create: XOR<AnswerSheetCreateWithoutExamInput, AnswerSheetUncheckedCreateWithoutExamInput>
  }

  export type AnswerSheetCreateManyExamInputEnvelope = {
    data: AnswerSheetCreateManyExamInput | AnswerSheetCreateManyExamInput[]
    skipDuplicates?: boolean
  }

  export type ExamCentreUpsertWithWhereUniqueWithoutExamInput = {
    where: ExamCentreWhereUniqueInput
    update: XOR<ExamCentreUpdateWithoutExamInput, ExamCentreUncheckedUpdateWithoutExamInput>
    create: XOR<ExamCentreCreateWithoutExamInput, ExamCentreUncheckedCreateWithoutExamInput>
  }

  export type ExamCentreUpdateWithWhereUniqueWithoutExamInput = {
    where: ExamCentreWhereUniqueInput
    data: XOR<ExamCentreUpdateWithoutExamInput, ExamCentreUncheckedUpdateWithoutExamInput>
  }

  export type ExamCentreUpdateManyWithWhereWithoutExamInput = {
    where: ExamCentreScalarWhereInput
    data: XOR<ExamCentreUpdateManyMutationInput, ExamCentreUncheckedUpdateManyWithoutExamInput>
  }

  export type ExamCentreScalarWhereInput = {
    AND?: ExamCentreScalarWhereInput | ExamCentreScalarWhereInput[]
    OR?: ExamCentreScalarWhereInput[]
    NOT?: ExamCentreScalarWhereInput | ExamCentreScalarWhereInput[]
    id?: StringFilter<"ExamCentre"> | string
    examId?: StringFilter<"ExamCentre"> | string
    name?: StringFilter<"ExamCentre"> | string
    capacity?: IntFilter<"ExamCentre"> | number
    allocatedCount?: IntFilter<"ExamCentre"> | number
  }

  export type SeatAllocationUpsertWithWhereUniqueWithoutExamInput = {
    where: SeatAllocationWhereUniqueInput
    update: XOR<SeatAllocationUpdateWithoutExamInput, SeatAllocationUncheckedUpdateWithoutExamInput>
    create: XOR<SeatAllocationCreateWithoutExamInput, SeatAllocationUncheckedCreateWithoutExamInput>
  }

  export type SeatAllocationUpdateWithWhereUniqueWithoutExamInput = {
    where: SeatAllocationWhereUniqueInput
    data: XOR<SeatAllocationUpdateWithoutExamInput, SeatAllocationUncheckedUpdateWithoutExamInput>
  }

  export type SeatAllocationUpdateManyWithWhereWithoutExamInput = {
    where: SeatAllocationScalarWhereInput
    data: XOR<SeatAllocationUpdateManyMutationInput, SeatAllocationUncheckedUpdateManyWithoutExamInput>
  }

  export type SeatAllocationScalarWhereInput = {
    AND?: SeatAllocationScalarWhereInput | SeatAllocationScalarWhereInput[]
    OR?: SeatAllocationScalarWhereInput[]
    NOT?: SeatAllocationScalarWhereInput | SeatAllocationScalarWhereInput[]
    id?: StringFilter<"SeatAllocation"> | string
    examId?: StringFilter<"SeatAllocation"> | string
    centreId?: StringFilter<"SeatAllocation"> | string
    applicationId?: StringFilter<"SeatAllocation"> | string
    rollNumber?: StringFilter<"SeatAllocation"> | string
    seatNumber?: StringFilter<"SeatAllocation"> | string
    status?: EnumSeatAllocationStatusFilter<"SeatAllocation"> | $Enums.SeatAllocationStatus
    createdAt?: DateTimeFilter<"SeatAllocation"> | Date | string
  }

  export type AnswerSheetUpsertWithWhereUniqueWithoutExamInput = {
    where: AnswerSheetWhereUniqueInput
    update: XOR<AnswerSheetUpdateWithoutExamInput, AnswerSheetUncheckedUpdateWithoutExamInput>
    create: XOR<AnswerSheetCreateWithoutExamInput, AnswerSheetUncheckedCreateWithoutExamInput>
  }

  export type AnswerSheetUpdateWithWhereUniqueWithoutExamInput = {
    where: AnswerSheetWhereUniqueInput
    data: XOR<AnswerSheetUpdateWithoutExamInput, AnswerSheetUncheckedUpdateWithoutExamInput>
  }

  export type AnswerSheetUpdateManyWithWhereWithoutExamInput = {
    where: AnswerSheetScalarWhereInput
    data: XOR<AnswerSheetUpdateManyMutationInput, AnswerSheetUncheckedUpdateManyWithoutExamInput>
  }

  export type AnswerSheetScalarWhereInput = {
    AND?: AnswerSheetScalarWhereInput | AnswerSheetScalarWhereInput[]
    OR?: AnswerSheetScalarWhereInput[]
    NOT?: AnswerSheetScalarWhereInput | AnswerSheetScalarWhereInput[]
    id?: StringFilter<"AnswerSheet"> | string
    examId?: StringFilter<"AnswerSheet"> | string
    applicationId?: StringFilter<"AnswerSheet"> | string
    rollNumber?: StringFilter<"AnswerSheet"> | string
    storageKey?: StringFilter<"AnswerSheet"> | string
    status?: EnumAnswerSheetStatusFilter<"AnswerSheet"> | $Enums.AnswerSheetStatus
    uploadedAt?: DateTimeFilter<"AnswerSheet"> | Date | string
  }

  export type ExamCreateWithoutCentresInput = {
    id?: string
    code: string
    name: string
    totalSeats: number
    registrationOpenAt: Date | string
    registrationCloseAt: Date | string
    resultPublishAt: Date | string
    createdAt?: Date | string
    seatAllocations?: SeatAllocationCreateNestedManyWithoutExamInput
    answerSheets?: AnswerSheetCreateNestedManyWithoutExamInput
  }

  export type ExamUncheckedCreateWithoutCentresInput = {
    id?: string
    code: string
    name: string
    totalSeats: number
    registrationOpenAt: Date | string
    registrationCloseAt: Date | string
    resultPublishAt: Date | string
    createdAt?: Date | string
    seatAllocations?: SeatAllocationUncheckedCreateNestedManyWithoutExamInput
    answerSheets?: AnswerSheetUncheckedCreateNestedManyWithoutExamInput
  }

  export type ExamCreateOrConnectWithoutCentresInput = {
    where: ExamWhereUniqueInput
    create: XOR<ExamCreateWithoutCentresInput, ExamUncheckedCreateWithoutCentresInput>
  }

  export type SeatAllocationCreateWithoutCentreInput = {
    id?: string
    applicationId: string
    rollNumber: string
    seatNumber: string
    status?: $Enums.SeatAllocationStatus
    createdAt?: Date | string
    exam: ExamCreateNestedOneWithoutSeatAllocationsInput
  }

  export type SeatAllocationUncheckedCreateWithoutCentreInput = {
    id?: string
    examId: string
    applicationId: string
    rollNumber: string
    seatNumber: string
    status?: $Enums.SeatAllocationStatus
    createdAt?: Date | string
  }

  export type SeatAllocationCreateOrConnectWithoutCentreInput = {
    where: SeatAllocationWhereUniqueInput
    create: XOR<SeatAllocationCreateWithoutCentreInput, SeatAllocationUncheckedCreateWithoutCentreInput>
  }

  export type SeatAllocationCreateManyCentreInputEnvelope = {
    data: SeatAllocationCreateManyCentreInput | SeatAllocationCreateManyCentreInput[]
    skipDuplicates?: boolean
  }

  export type ExamUpsertWithoutCentresInput = {
    update: XOR<ExamUpdateWithoutCentresInput, ExamUncheckedUpdateWithoutCentresInput>
    create: XOR<ExamCreateWithoutCentresInput, ExamUncheckedCreateWithoutCentresInput>
    where?: ExamWhereInput
  }

  export type ExamUpdateToOneWithWhereWithoutCentresInput = {
    where?: ExamWhereInput
    data: XOR<ExamUpdateWithoutCentresInput, ExamUncheckedUpdateWithoutCentresInput>
  }

  export type ExamUpdateWithoutCentresInput = {
    id?: StringFieldUpdateOperationsInput | string
    code?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    totalSeats?: IntFieldUpdateOperationsInput | number
    registrationOpenAt?: DateTimeFieldUpdateOperationsInput | Date | string
    registrationCloseAt?: DateTimeFieldUpdateOperationsInput | Date | string
    resultPublishAt?: DateTimeFieldUpdateOperationsInput | Date | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    seatAllocations?: SeatAllocationUpdateManyWithoutExamNestedInput
    answerSheets?: AnswerSheetUpdateManyWithoutExamNestedInput
  }

  export type ExamUncheckedUpdateWithoutCentresInput = {
    id?: StringFieldUpdateOperationsInput | string
    code?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    totalSeats?: IntFieldUpdateOperationsInput | number
    registrationOpenAt?: DateTimeFieldUpdateOperationsInput | Date | string
    registrationCloseAt?: DateTimeFieldUpdateOperationsInput | Date | string
    resultPublishAt?: DateTimeFieldUpdateOperationsInput | Date | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    seatAllocations?: SeatAllocationUncheckedUpdateManyWithoutExamNestedInput
    answerSheets?: AnswerSheetUncheckedUpdateManyWithoutExamNestedInput
  }

  export type SeatAllocationUpsertWithWhereUniqueWithoutCentreInput = {
    where: SeatAllocationWhereUniqueInput
    update: XOR<SeatAllocationUpdateWithoutCentreInput, SeatAllocationUncheckedUpdateWithoutCentreInput>
    create: XOR<SeatAllocationCreateWithoutCentreInput, SeatAllocationUncheckedCreateWithoutCentreInput>
  }

  export type SeatAllocationUpdateWithWhereUniqueWithoutCentreInput = {
    where: SeatAllocationWhereUniqueInput
    data: XOR<SeatAllocationUpdateWithoutCentreInput, SeatAllocationUncheckedUpdateWithoutCentreInput>
  }

  export type SeatAllocationUpdateManyWithWhereWithoutCentreInput = {
    where: SeatAllocationScalarWhereInput
    data: XOR<SeatAllocationUpdateManyMutationInput, SeatAllocationUncheckedUpdateManyWithoutCentreInput>
  }

  export type ExamCreateWithoutSeatAllocationsInput = {
    id?: string
    code: string
    name: string
    totalSeats: number
    registrationOpenAt: Date | string
    registrationCloseAt: Date | string
    resultPublishAt: Date | string
    createdAt?: Date | string
    centres?: ExamCentreCreateNestedManyWithoutExamInput
    answerSheets?: AnswerSheetCreateNestedManyWithoutExamInput
  }

  export type ExamUncheckedCreateWithoutSeatAllocationsInput = {
    id?: string
    code: string
    name: string
    totalSeats: number
    registrationOpenAt: Date | string
    registrationCloseAt: Date | string
    resultPublishAt: Date | string
    createdAt?: Date | string
    centres?: ExamCentreUncheckedCreateNestedManyWithoutExamInput
    answerSheets?: AnswerSheetUncheckedCreateNestedManyWithoutExamInput
  }

  export type ExamCreateOrConnectWithoutSeatAllocationsInput = {
    where: ExamWhereUniqueInput
    create: XOR<ExamCreateWithoutSeatAllocationsInput, ExamUncheckedCreateWithoutSeatAllocationsInput>
  }

  export type ExamCentreCreateWithoutSeatAllocationsInput = {
    id?: string
    name: string
    capacity: number
    allocatedCount?: number
    exam: ExamCreateNestedOneWithoutCentresInput
  }

  export type ExamCentreUncheckedCreateWithoutSeatAllocationsInput = {
    id?: string
    examId: string
    name: string
    capacity: number
    allocatedCount?: number
  }

  export type ExamCentreCreateOrConnectWithoutSeatAllocationsInput = {
    where: ExamCentreWhereUniqueInput
    create: XOR<ExamCentreCreateWithoutSeatAllocationsInput, ExamCentreUncheckedCreateWithoutSeatAllocationsInput>
  }

  export type ExamUpsertWithoutSeatAllocationsInput = {
    update: XOR<ExamUpdateWithoutSeatAllocationsInput, ExamUncheckedUpdateWithoutSeatAllocationsInput>
    create: XOR<ExamCreateWithoutSeatAllocationsInput, ExamUncheckedCreateWithoutSeatAllocationsInput>
    where?: ExamWhereInput
  }

  export type ExamUpdateToOneWithWhereWithoutSeatAllocationsInput = {
    where?: ExamWhereInput
    data: XOR<ExamUpdateWithoutSeatAllocationsInput, ExamUncheckedUpdateWithoutSeatAllocationsInput>
  }

  export type ExamUpdateWithoutSeatAllocationsInput = {
    id?: StringFieldUpdateOperationsInput | string
    code?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    totalSeats?: IntFieldUpdateOperationsInput | number
    registrationOpenAt?: DateTimeFieldUpdateOperationsInput | Date | string
    registrationCloseAt?: DateTimeFieldUpdateOperationsInput | Date | string
    resultPublishAt?: DateTimeFieldUpdateOperationsInput | Date | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    centres?: ExamCentreUpdateManyWithoutExamNestedInput
    answerSheets?: AnswerSheetUpdateManyWithoutExamNestedInput
  }

  export type ExamUncheckedUpdateWithoutSeatAllocationsInput = {
    id?: StringFieldUpdateOperationsInput | string
    code?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    totalSeats?: IntFieldUpdateOperationsInput | number
    registrationOpenAt?: DateTimeFieldUpdateOperationsInput | Date | string
    registrationCloseAt?: DateTimeFieldUpdateOperationsInput | Date | string
    resultPublishAt?: DateTimeFieldUpdateOperationsInput | Date | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    centres?: ExamCentreUncheckedUpdateManyWithoutExamNestedInput
    answerSheets?: AnswerSheetUncheckedUpdateManyWithoutExamNestedInput
  }

  export type ExamCentreUpsertWithoutSeatAllocationsInput = {
    update: XOR<ExamCentreUpdateWithoutSeatAllocationsInput, ExamCentreUncheckedUpdateWithoutSeatAllocationsInput>
    create: XOR<ExamCentreCreateWithoutSeatAllocationsInput, ExamCentreUncheckedCreateWithoutSeatAllocationsInput>
    where?: ExamCentreWhereInput
  }

  export type ExamCentreUpdateToOneWithWhereWithoutSeatAllocationsInput = {
    where?: ExamCentreWhereInput
    data: XOR<ExamCentreUpdateWithoutSeatAllocationsInput, ExamCentreUncheckedUpdateWithoutSeatAllocationsInput>
  }

  export type ExamCentreUpdateWithoutSeatAllocationsInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    capacity?: IntFieldUpdateOperationsInput | number
    allocatedCount?: IntFieldUpdateOperationsInput | number
    exam?: ExamUpdateOneRequiredWithoutCentresNestedInput
  }

  export type ExamCentreUncheckedUpdateWithoutSeatAllocationsInput = {
    id?: StringFieldUpdateOperationsInput | string
    examId?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    capacity?: IntFieldUpdateOperationsInput | number
    allocatedCount?: IntFieldUpdateOperationsInput | number
  }

  export type ExamCreateWithoutAnswerSheetsInput = {
    id?: string
    code: string
    name: string
    totalSeats: number
    registrationOpenAt: Date | string
    registrationCloseAt: Date | string
    resultPublishAt: Date | string
    createdAt?: Date | string
    centres?: ExamCentreCreateNestedManyWithoutExamInput
    seatAllocations?: SeatAllocationCreateNestedManyWithoutExamInput
  }

  export type ExamUncheckedCreateWithoutAnswerSheetsInput = {
    id?: string
    code: string
    name: string
    totalSeats: number
    registrationOpenAt: Date | string
    registrationCloseAt: Date | string
    resultPublishAt: Date | string
    createdAt?: Date | string
    centres?: ExamCentreUncheckedCreateNestedManyWithoutExamInput
    seatAllocations?: SeatAllocationUncheckedCreateNestedManyWithoutExamInput
  }

  export type ExamCreateOrConnectWithoutAnswerSheetsInput = {
    where: ExamWhereUniqueInput
    create: XOR<ExamCreateWithoutAnswerSheetsInput, ExamUncheckedCreateWithoutAnswerSheetsInput>
  }

  export type ExamUpsertWithoutAnswerSheetsInput = {
    update: XOR<ExamUpdateWithoutAnswerSheetsInput, ExamUncheckedUpdateWithoutAnswerSheetsInput>
    create: XOR<ExamCreateWithoutAnswerSheetsInput, ExamUncheckedCreateWithoutAnswerSheetsInput>
    where?: ExamWhereInput
  }

  export type ExamUpdateToOneWithWhereWithoutAnswerSheetsInput = {
    where?: ExamWhereInput
    data: XOR<ExamUpdateWithoutAnswerSheetsInput, ExamUncheckedUpdateWithoutAnswerSheetsInput>
  }

  export type ExamUpdateWithoutAnswerSheetsInput = {
    id?: StringFieldUpdateOperationsInput | string
    code?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    totalSeats?: IntFieldUpdateOperationsInput | number
    registrationOpenAt?: DateTimeFieldUpdateOperationsInput | Date | string
    registrationCloseAt?: DateTimeFieldUpdateOperationsInput | Date | string
    resultPublishAt?: DateTimeFieldUpdateOperationsInput | Date | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    centres?: ExamCentreUpdateManyWithoutExamNestedInput
    seatAllocations?: SeatAllocationUpdateManyWithoutExamNestedInput
  }

  export type ExamUncheckedUpdateWithoutAnswerSheetsInput = {
    id?: StringFieldUpdateOperationsInput | string
    code?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    totalSeats?: IntFieldUpdateOperationsInput | number
    registrationOpenAt?: DateTimeFieldUpdateOperationsInput | Date | string
    registrationCloseAt?: DateTimeFieldUpdateOperationsInput | Date | string
    resultPublishAt?: DateTimeFieldUpdateOperationsInput | Date | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    centres?: ExamCentreUncheckedUpdateManyWithoutExamNestedInput
    seatAllocations?: SeatAllocationUncheckedUpdateManyWithoutExamNestedInput
  }

  export type ExamCentreCreateManyExamInput = {
    id?: string
    name: string
    capacity: number
    allocatedCount?: number
  }

  export type SeatAllocationCreateManyExamInput = {
    id?: string
    centreId: string
    applicationId: string
    rollNumber: string
    seatNumber: string
    status?: $Enums.SeatAllocationStatus
    createdAt?: Date | string
  }

  export type AnswerSheetCreateManyExamInput = {
    id?: string
    applicationId: string
    rollNumber: string
    storageKey: string
    status?: $Enums.AnswerSheetStatus
    uploadedAt?: Date | string
  }

  export type ExamCentreUpdateWithoutExamInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    capacity?: IntFieldUpdateOperationsInput | number
    allocatedCount?: IntFieldUpdateOperationsInput | number
    seatAllocations?: SeatAllocationUpdateManyWithoutCentreNestedInput
  }

  export type ExamCentreUncheckedUpdateWithoutExamInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    capacity?: IntFieldUpdateOperationsInput | number
    allocatedCount?: IntFieldUpdateOperationsInput | number
    seatAllocations?: SeatAllocationUncheckedUpdateManyWithoutCentreNestedInput
  }

  export type ExamCentreUncheckedUpdateManyWithoutExamInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    capacity?: IntFieldUpdateOperationsInput | number
    allocatedCount?: IntFieldUpdateOperationsInput | number
  }

  export type SeatAllocationUpdateWithoutExamInput = {
    id?: StringFieldUpdateOperationsInput | string
    applicationId?: StringFieldUpdateOperationsInput | string
    rollNumber?: StringFieldUpdateOperationsInput | string
    seatNumber?: StringFieldUpdateOperationsInput | string
    status?: EnumSeatAllocationStatusFieldUpdateOperationsInput | $Enums.SeatAllocationStatus
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    centre?: ExamCentreUpdateOneRequiredWithoutSeatAllocationsNestedInput
  }

  export type SeatAllocationUncheckedUpdateWithoutExamInput = {
    id?: StringFieldUpdateOperationsInput | string
    centreId?: StringFieldUpdateOperationsInput | string
    applicationId?: StringFieldUpdateOperationsInput | string
    rollNumber?: StringFieldUpdateOperationsInput | string
    seatNumber?: StringFieldUpdateOperationsInput | string
    status?: EnumSeatAllocationStatusFieldUpdateOperationsInput | $Enums.SeatAllocationStatus
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type SeatAllocationUncheckedUpdateManyWithoutExamInput = {
    id?: StringFieldUpdateOperationsInput | string
    centreId?: StringFieldUpdateOperationsInput | string
    applicationId?: StringFieldUpdateOperationsInput | string
    rollNumber?: StringFieldUpdateOperationsInput | string
    seatNumber?: StringFieldUpdateOperationsInput | string
    status?: EnumSeatAllocationStatusFieldUpdateOperationsInput | $Enums.SeatAllocationStatus
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type AnswerSheetUpdateWithoutExamInput = {
    id?: StringFieldUpdateOperationsInput | string
    applicationId?: StringFieldUpdateOperationsInput | string
    rollNumber?: StringFieldUpdateOperationsInput | string
    storageKey?: StringFieldUpdateOperationsInput | string
    status?: EnumAnswerSheetStatusFieldUpdateOperationsInput | $Enums.AnswerSheetStatus
    uploadedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type AnswerSheetUncheckedUpdateWithoutExamInput = {
    id?: StringFieldUpdateOperationsInput | string
    applicationId?: StringFieldUpdateOperationsInput | string
    rollNumber?: StringFieldUpdateOperationsInput | string
    storageKey?: StringFieldUpdateOperationsInput | string
    status?: EnumAnswerSheetStatusFieldUpdateOperationsInput | $Enums.AnswerSheetStatus
    uploadedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type AnswerSheetUncheckedUpdateManyWithoutExamInput = {
    id?: StringFieldUpdateOperationsInput | string
    applicationId?: StringFieldUpdateOperationsInput | string
    rollNumber?: StringFieldUpdateOperationsInput | string
    storageKey?: StringFieldUpdateOperationsInput | string
    status?: EnumAnswerSheetStatusFieldUpdateOperationsInput | $Enums.AnswerSheetStatus
    uploadedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type SeatAllocationCreateManyCentreInput = {
    id?: string
    examId: string
    applicationId: string
    rollNumber: string
    seatNumber: string
    status?: $Enums.SeatAllocationStatus
    createdAt?: Date | string
  }

  export type SeatAllocationUpdateWithoutCentreInput = {
    id?: StringFieldUpdateOperationsInput | string
    applicationId?: StringFieldUpdateOperationsInput | string
    rollNumber?: StringFieldUpdateOperationsInput | string
    seatNumber?: StringFieldUpdateOperationsInput | string
    status?: EnumSeatAllocationStatusFieldUpdateOperationsInput | $Enums.SeatAllocationStatus
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    exam?: ExamUpdateOneRequiredWithoutSeatAllocationsNestedInput
  }

  export type SeatAllocationUncheckedUpdateWithoutCentreInput = {
    id?: StringFieldUpdateOperationsInput | string
    examId?: StringFieldUpdateOperationsInput | string
    applicationId?: StringFieldUpdateOperationsInput | string
    rollNumber?: StringFieldUpdateOperationsInput | string
    seatNumber?: StringFieldUpdateOperationsInput | string
    status?: EnumSeatAllocationStatusFieldUpdateOperationsInput | $Enums.SeatAllocationStatus
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type SeatAllocationUncheckedUpdateManyWithoutCentreInput = {
    id?: StringFieldUpdateOperationsInput | string
    examId?: StringFieldUpdateOperationsInput | string
    applicationId?: StringFieldUpdateOperationsInput | string
    rollNumber?: StringFieldUpdateOperationsInput | string
    seatNumber?: StringFieldUpdateOperationsInput | string
    status?: EnumSeatAllocationStatusFieldUpdateOperationsInput | $Enums.SeatAllocationStatus
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }



  /**
   * Batch Payload for updateMany & deleteMany & createMany
   */

  export type BatchPayload = {
    count: number
  }

  /**
   * DMMF
   */
  export const dmmf: runtime.BaseDMMF
}