export const problems = [
{id:'4',title:'Pick',description:'組み込みの Pick を使わず、T から K で指定したプロパティを取り出す型を実装してください。',starter:'type MyPick<T, K extends keyof T> = never',tests:`type Cases = [Expect<Equal<MyPick<{a: string; b: number}, 'a'>, {a: string}>>, Expect<Equal<MyPick<{readonly a?: number; b: string}, 'a'>, {readonly a?: number}>>]
// @ts-expect-error
type Invalid = MyPick<{a: number}, 'b'>`},
{id:'7',title:'Readonly',description:'すべてのプロパティを読み取り専用にする型を実装してください。',starter:'type MyReadonly<T> = never',tests:`type Cases = [Expect<Equal<MyReadonly<{a: string; b?: number}>, {readonly a: string; readonly b?: number}>>, Expect<Equal<MyReadonly<{}>, {}>>]`},
{id:'11',title:'Tuple to Object',description:'文字列や数値のタプルを、各要素をキーと値に持つオブジェクト型へ変換してください。',starter:'type TupleToObject<T extends readonly (string | number | symbol)[]> = never',tests:`type Cases = [Expect<Equal<TupleToObject<readonly ['a','b']>, {a:'a'; b:'b'}>>, Expect<Equal<TupleToObject<[1,2]>, {1:1;2:2}>>, Expect<Equal<TupleToObject<[]>, {}>>]`},
{id:'14',title:'First of Array',description:'タプルの最初の要素の型を返してください。空なら never を返します。',starter:'type First<T extends readonly unknown[]> = never',tests:`type Cases = [Expect<Equal<First<[1,2]>,1>>, Expect<Equal<First<[]>,never>>, Expect<Equal<First<[undefined]>,undefined>>]`},
{id:'18',title:'Length of Tuple',description:'タプルの長さを数値リテラル型として返してください。',starter:'type Length<T extends readonly unknown[]> = never',tests:`type Cases = [Expect<Equal<Length<[1,2,3]>,3>>, Expect<Equal<Length<[]>,0>>, Expect<Equal<Length<readonly [1]>,1>>]`}
];