// Forma que devuelve Laravel con ->paginate()
export interface IPaginated<T> {
  data: T[];
  current_page: number;
  per_page: number;
  total: number;
  last_page: number;
}
