/**
 * User ID Value Object
 */
export class UserId {
    constructor(private readonly value: number) {
        if (value <= 0) throw new Error('INVALID_USER_ID');
    }

    get val(): number {
        return this.value;
    }

    equals(other: UserId): boolean {
        return this.value === other.val;
    }
}
