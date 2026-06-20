export default class SimpleCache<T> {
  private store: Map<string, { value: T; expiresAt: number }> = new Map();

  constructor(private ttlMs = 60000) {}

  get(key: string): T | undefined {
    const rec = this.store.get(key);
    if (!rec) return undefined;
    if (Date.now() > rec.expiresAt) {
      this.store.delete(key);
      return undefined;
    }
    return rec.value;
  }

  set(key: string, value: T) {
    this.store.set(key, { value, expiresAt: Date.now() + this.ttlMs });
  }

  del(key: string) {
    this.store.delete(key);
  }
}
