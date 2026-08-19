export type DatabaseName = "cognoDB" | "neo4j-aura" | "falkordb" | "memgraph";

export interface DatabaseCapabilities {
  supportsTransactions: boolean;
  supportsIndexes: boolean;
  supportsConcurrentWrites: boolean;
  supportsDatabaseMetrics: boolean;
  supportsBulkImport: boolean;
}