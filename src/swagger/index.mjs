import swaggerUi from "swagger-ui-express";
import { openApiSpec } from "./openapi.mjs";

const isSwaggerEnabled = () => {
  const value = process.env.SWAGGER_ENABLED?.toLowerCase();
  return value === "true" || value === "1";
};

export const setupSwagger = (app) => {
  if (!isSwaggerEnabled()) {
    return;
  }

  const spec = {
    ...openApiSpec,
    servers: [
      {
        url: `http://localhost:${process.env.PORT || 3001}/api`,
        description: "Local server",
      },
    ],
  };

  app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(spec, {
    customSiteTitle: "SSC Melak API Docs",
  }));

  app.get("/api-docs.json", (_req, res) => {
    res.json(spec);
  });

  console.log(`Swagger UI: http://localhost:${process.env.PORT}/api-docs`);
};
