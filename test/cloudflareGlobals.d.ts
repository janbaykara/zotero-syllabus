// cloud/src modules imported by tests reference Worker bindings; the real
// declarations (@cloudflare/workers-types) are only installed under cloud/.

interface R2Bucket {
  get(key: string): Promise<any>;
  head(key: string): Promise<any>;
  put(key: string, value: unknown, options?: unknown): Promise<unknown>;
  delete(key: string): Promise<void>;
  list(options?: {
    prefix?: string;
    cursor?: string;
    limit?: number;
  }): Promise<{
    objects: { key: string; size: number }[];
    truncated: boolean;
    cursor?: string;
  }>;
}
type KVNamespace = any;
type AnalyticsEngineDataset = any;
