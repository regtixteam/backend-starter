export class User {
  constructor(
    public readonly id: string,
    public readonly email: string,
  ) {}
}

export class UserMapper {
  static toDomain(db: User): User {
    return new User(db.id, db.email);
  }

  //   static toPersistence(user: User) {
  //     return {
  //       id: user.id,
  //       email: user.email,
  //     };
  //   }
}
