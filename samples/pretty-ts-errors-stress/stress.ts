// Hover each underlined spot. To see the types uncut, set "noErrorTruncation": true in tsconfig.json
// and run "TypeScript: Restart TS Server".

// 1. Recursive types
type Json = string | number | boolean | null | Json[] | { [key: string]: Json };
export const json: Json = { when: new Date() };

interface TreeNode<T> {
    value: T;
    parent: TreeNode<T> | null;
    children: TreeNode<T>[];
}
declare const stringTree: TreeNode<string>;
export const numberTree: TreeNode<number> = stringTree;

// 2. Mutually recursive types
interface Org<T> {
    boss: Person<T>;
    units: Org<T>[];
}
interface Person<T> {
    org: Org<T>;
    badge: T;
}
declare const textOrg: Org<string>;
export const numberOrg: Org<number> = textOrg;

// 3. Recursion that never ends, and a type that references itself
type Build<N extends number, A extends unknown[] = []> = A['length'] extends N ? A : Build<N, [...A, unknown]>;
export type Deep = Build<5000>;
export type Circular = Circular[keyof Circular];

// 4. Huge object
interface Column<K extends string> {
    key: K;
    title: `Column ${Uppercase<K>}`;
    width: number | `${number}px` | `${number}%`;
    sort?: (a: Record<K, unknown>, b: Record<K, unknown>) => -1 | 0 | 1;
}
type Fields = 'id' | 'name' | 'email' | 'phone' | 'address' | 'city' | 'country' | 'zip' | 'createdAt' | 'updatedAt';
type Table = { [K in Fields]: Column<K> };
declare const partial: { [K in Fields]: { key: K; title: string; width: string } };
export const table: Table = partial;

// 5. Huge union
type Method = 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';
type Resource = 'users' | 'orders' | 'products' | 'invoices' | 'sessions' | 'reports';
type Route = `${Method} /api/v1/${Resource}` | `${Method} /api/v2/${Resource}/:id`;
export const route: Route = 'GET /api/v3/users';

// 6. Long "caused by" chain
type Config = { server: { http: { tls: { certificates: { primary: { expiresAt: Date; issuer: string } }[] } } } };
declare const loaded: { server: { http: { tls: { certificates: { primary: { expiresAt: string; issuer: string } }[] } } } };
export const config: Config = loaded;

// 7. Overloads
declare function on(event: 'open', handler: (info: { url: string; protocol: string }) => void): void;
declare function on(event: 'message', handler: (info: { data: ArrayBuffer | string; binary: boolean }) => void): void;
declare function on(event: 'close', handler: (info: { code: number; reason: string; clean: boolean }) => void): void;
on('message', (info: { data: number }) => info);

// 8. Deeply nested generics with function types
type Middleware<S, A extends { type: string }> = (store: { getState(): S; dispatch(action: A): A }) => (next: (action: A) => A) => (action: A) => A;
declare const logger: Middleware<{ count: number; log: string[] }, { type: 'increment'; by: number } | { type: 'reset' }>;
export const wrong: Middleware<{ count: string; log: string[] }, { type: 'increment'; by: string }> = logger;

// 9. Long inline union
declare function setCountry(
    code: 'ar' | 'au' | 'br' | 'ca' | 'ch' | 'cl' | 'cn' | 'de' | 'dk' | 'es' | 'fi' | 'fr' | 'gb' | 'ie' | 'in' | 'it' | 'jp' | 'kr' | 'mx' | 'nl' | 'no' | 'nz' | 'pl' | 'pt' | 'se' | 'sg' | 'th' | 'us' | 'vn' | 'za',
): void;
setCountry('xx');
