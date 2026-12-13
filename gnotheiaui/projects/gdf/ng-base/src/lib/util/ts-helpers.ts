export type DeepPartial<T> = T extends Array<infer X> ? Array<DeepPartial<X>> : Partial<{
  [P in keyof T]: T[P] extends Array<infer I> ? Array<DeepPartial<I>> : DeepPartial<T[P]>
}>;
