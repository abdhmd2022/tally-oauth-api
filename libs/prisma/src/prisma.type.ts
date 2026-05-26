export interface Delegate {
  /** Model field definitions */
  fields: Record<string, any>;

  /**
   * Creates a new record in the database.
   */
  create: (args: { data: any; include?: any; select?: any }) => Promise<any>;

  /**
   * Retrieves multiple records with optional filtering, sorting, and pagination.
   */
  findMany: (args?: {
    where?: any;
    orderBy?: any;
    skip?: number;
    take?: number;
    include?: any;
    select?: any;
  }) => Promise<any>;

  /**
   * Counts records matching a query.
   */
  count: (args?: { where?: any }) => Promise<number>;

  /**
   * Deletes a record by unique constraint.
   */
  delete: (args: { where: any; select?: any; include?: any }) => Promise<any>;

  /**
   * Updates a record by unique constraint.
   */
  update: (args: {
    where: any;
    data: any;
    select?: any;
    include?: any;
  }) => Promise<any>;

  /**
   * Finds a single record or returns null.
   */
  findUnique: (args: {
    where: any;
    select?: any;
    include?: any;
    // eslint-disable-next-line @typescript-eslint/no-redundant-type-constituents
  }) => Promise<any | null>;

  /**
   * Finds a single record or throws an error if not found.
   */
  findUniqueOrThrow(args: {
    where: any;
    select?: any;
    include?: any;
  }): Promise<any>;
}
