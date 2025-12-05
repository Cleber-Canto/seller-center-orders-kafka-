export declare class PostalCode {
    private readonly code;
    constructor(code: string);
    get value(): string;
    equals(other: PostalCode): boolean;
    toString(): string;
}
