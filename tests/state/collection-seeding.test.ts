import { describe, expect, it } from "vitest";
import type { NormalizedAgreement, NormalizedEndpoint } from "../../src/modules/agreement/types.js";
import type { SimulatorConfig } from "../../src/modules/config/types.js";
import { createStatefulRuntime } from "../../src/modules/state/stateful-runtime.js";

const config: SimulatorConfig = {
  host: "127.0.0.1",
  port: 4500,
  basePath: "",
  allowedOrigins: ["*"],
  agreementPath: "agreement.docx",
  responses: {},
  seed: 42,
};

function agreementWithPageSize(max: number): NormalizedAgreement {
  const listEndpoint: NormalizedEndpoint = {
    apiName: "List products",
    method: "GET",
    path: "/products",
    pathParamNames: [],
    collection: "products",
    authentication: "none",
    requestBodyContentType: "none",
    successStatus: 200,
    successBodyContentType: "json",
    requestFields: [
      {
        field: "pageSize",
        location: "query",
        type: "integer",
        required: false,
        nullable: false,
        constraints: { min: 1, max, default: 10 },
        defaultValue: 10,
        behavior: { kind: "pageSize" },
      },
    ],
    successResponseSchema: {
      type: "object",
      properties: {
        data: {
          type: "array",
          items: {
            type: "object",
            properties: {
              id: { type: "integer", minimum: 1 },
              name: { type: "string", minLength: 2 },
            },
            required: ["id", "name"],
            additionalProperties: false,
          },
        },
      },
      required: ["data"],
      additionalProperties: false,
    },
    errorResponses: {},
  };

  return { endpoints: [listEndpoint] };
}

describe("initial stateful collection size", () => {
  it("seeds enough records for the declared maximum page size", () => {
    const runtime = createStatefulRuntime(agreementWithPageSize(50), config);

    expect(runtime.collections.get("products")?.records).toHaveLength(50);
  });

  it("caps automatic seeding at 100 records", () => {
    const runtime = createStatefulRuntime(agreementWithPageSize(500), config);

    expect(runtime.collections.get("products")?.records).toHaveLength(100);
  });
});
