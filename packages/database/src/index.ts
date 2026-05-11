export type DatabaseStatus = 'pending' | 'ready';

export interface DatabaseHealth {
  status: DatabaseStatus;
}
