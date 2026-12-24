export class Storage<T> {
  private items: T[] = [];

  public addItem(item: T): void {
    this.items.push(item);
  }

  public getItem(index: number): T {
    if (index < 0 || index >= this.items.length || !Number.isInteger(index)) {
      throw new Error("Invalid storage index.");
    }
    return this.items[index];
  }

  public getAllItems(): T[] {
    return [...this.items];
  }
}
