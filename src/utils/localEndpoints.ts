/**
 * Typed wrapper around `Zotero.Server.Endpoints` (the local connector HTTP
 * server on port 23119) so callers never cast the registry to `any`.
 */

/** Request object passed to a single-argument endpoint `init`. */
export interface EndpointRequest {
  method: "GET" | "POST";
  pathname: string;
  query: Record<string, string>;
  headers: Record<string, string>;
  /** Parsed JSON / form body for POST, query data for GET. Validate before use. */
  data: unknown;
}

export type EndpointResponse = [
  code: number,
  contentType: string,
  body: string,
];

export interface EndpointDefinition {
  supportedMethods: Array<"GET" | "POST">;
  supportedDataTypes: string[];
  permitBookmarklet?: boolean;
  allowRequestsFromUnsafeWebContent?: boolean;
  init(req: EndpointRequest): Promise<EndpointResponse>;
}

type EndpointRegistry = Record<string, unknown>;

function endpointRegistry(): EndpointRegistry | null {
  if (
    typeof Zotero.Server === "undefined" ||
    typeof Zotero.Server.Endpoints === "undefined"
  ) {
    return null;
  }
  return Zotero.Server.Endpoints as EndpointRegistry;
}

/** Whether the local HTTP server endpoint registry exists (Zotero 7+). */
export function canRegisterEndpoints(): boolean {
  return endpointRegistry() !== null;
}

/**
 * Mount `definition` at `path`. Zotero instantiates the endpoint with `new`
 * and only uses the single-argument (promise) calling convention when
 * `init.length` is 0 or 1, so `init` is wrapped to keep that arity.
 */
export function registerEndpoint(
  path: string,
  definition: EndpointDefinition,
): boolean {
  const registry = endpointRegistry();
  if (!registry) return false;
  const Endpoint = function () {} as unknown as { prototype: object };
  Endpoint.prototype = {
    supportedMethods: definition.supportedMethods,
    supportedDataTypes: definition.supportedDataTypes,
    permitBookmarklet: definition.permitBookmarklet ?? false,
    allowRequestsFromUnsafeWebContent:
      definition.allowRequestsFromUnsafeWebContent ?? false,
    init: (req: EndpointRequest) => definition.init(req),
  };
  registry[path] = Endpoint;
  return true;
}

export function unregisterEndpoints(paths: Iterable<string>): void {
  const registry = endpointRegistry();
  if (!registry) return;
  for (const path of paths) {
    delete registry[path];
  }
}

export function jsonResponse(code: number, body: unknown): EndpointResponse {
  return [code, "application/json", JSON.stringify(body)];
}
