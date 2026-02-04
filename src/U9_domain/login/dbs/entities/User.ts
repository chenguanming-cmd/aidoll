import { UserId } from '../value-objects/UserId';

/**
 * User Entity
 */
export class User {
    constructor(
        public readonly id: UserId,
        public readonly phoneNumber: string,
        public nickname?: string,
        public avatarUrl?: string
    ) { }
}
