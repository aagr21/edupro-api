export class SchoolEntity {
  private constructor(
    public readonly id: string,
    public readonly name: string,
    public readonly rudeCode: string,
    public readonly address: string,
  ) {}
}
