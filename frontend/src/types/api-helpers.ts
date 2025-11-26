import type { paths } from "./api";

type HttpMethod =
  | "get"
  | "post"
  | "put"
  | "delete"
  | "patch"
  | "options"
  | "head";

type ExtractResponse<
  Path extends keyof paths,
  Method extends HttpMethod,
  Status extends number = 200
> = paths[Path][Method] extends { responses: infer R }
  ? R extends { [K in Status]: infer Response }
    ? Response extends { content: { "application/json": infer Data } }
      ? Data
      : Response extends { content?: never }
      ? void
      : unknown
    : never
  : never;

type ExtractRequestBody<
  Path extends keyof paths,
  Method extends HttpMethod
> = paths[Path][Method] extends { requestBody: infer RB }
  ? RB extends { content: { "application/json": infer Data } }
    ? Data
    : never
  : never;

/**
 * Get API response type
 *
 * @example
 * // Get response type (defaults to 200 status)
 * type RoundList = GetApiResponse<"get", "/api/rounds">;
 *
 * @example
 * // Get response with specific status
 * type ErrorResponse = GetApiResponse<"post", "/api/rounds", 400>;
 */
export type GetApiResponse<
  Method extends HttpMethod,
  Path extends keyof paths,
  Status extends number = 200
> = ExtractResponse<Path, Method, Status>;

/**
 * Get API request body type
 *
 * @example
 * // Get request body type
 * type LoginBody = GetApiRequestBody<"post", "/api/auth/login">;
 */
export type GetApiRequestBody<
  Method extends HttpMethod,
  Path extends keyof paths
> = ExtractRequestBody<Path, Method>;

/**
 * Get API response array item type
 *
 * @example
 * // Get array item type from response
 * type RoundItem = GetApiResponseItem<"get", "/api/rounds">;
 */
export type GetApiResponseItem<
  Method extends HttpMethod,
  Path extends keyof paths
> = GetApiResponse<Method, Path> extends (infer Item)[] ? Item : never;
