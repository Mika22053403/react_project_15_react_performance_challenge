export interface Item {
  id: number;
  name: string;
}

export const generateData = (count: number): Item[] =>
  Array.from({ length: count }, (_, index) => ({
    id: index,
    name: `Product ${index}`,
  }));