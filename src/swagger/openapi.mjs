const bearerAuth = [{ bearerAuth: [] }];

export const openApiSpec = {
  openapi: "3.0.3",
  info: {
    title: "SSC Melak API",
    version: "1.0.0",
    description: "Backend API untuk SSC Melak (Speed Detector)",
  },
  servers: [{ url: "/api", description: "API base path" }],
  components: {
    securitySchemes: {
      bearerAuth: {
        type: "http",
        scheme: "bearer",
        bearerFormat: "JWT",
      },
    },
    schemas: {
      LoginRequest: {
        type: "object",
        required: ["username", "password"],
        properties: {
          username: { type: "string", example: "admin" },
          password: { type: "string", example: "12345" },
        },
      },
      LoginResponse: {
        type: "object",
        properties: {
          data: { type: "object" },
          message: { type: "string" },
          token: { type: "string" },
        },
      },
      MessageResponse: {
        type: "object",
        properties: {
          message: { type: "string" },
        },
      },
      DataResponse: {
        type: "object",
        properties: {
          message: { type: "string" },
          data: {},
        },
      },
      UserRequest: {
        type: "object",
        required: ["username", "email", "id_role"],
        properties: {
          username: { type: "string" },
          password: { type: "string" },
          email: { type: "string", format: "email" },
          id_role: { type: "string" },
        },
      },
      RoleRequest: {
        type: "object",
        properties: {
          name: { type: "string" },
        },
      },
      AccessRequest: {
        type: "object",
        required: ["id_role", "id_menu", "status"],
        properties: {
          id_role: { type: "string" },
          id_menu: { type: "array", items: { type: "string" } },
          status: { type: "array", items: { type: "boolean" } },
        },
      },
      ChangePasswordRequest: {
        type: "object",
        required: ["oldPassword", "newPassword"],
        properties: {
          oldPassword: { type: "string" },
          newPassword: { type: "string" },
        },
      },
      HeartbeatRequest: {
        type: "object",
        required: ["stationCode"],
        properties: {
          stationCode: { type: "string" },
        },
      },
      StationRequest: {
        type: "object",
        properties: {
          name: { type: "string" },
          station_code: { type: "string" },
          address: { type: "string" },
          ip: { type: "string" },
          max_speed: { type: "integer" },
          latitude: { type: "number" },
          longitude: { type: "number" },
          ip_cctv: { type: "string" },
          url_cctv: { type: "string" },
          is_active: { type: "boolean" },
        },
      },
      CctvRequest: {
        type: "object",
        properties: {
          name: { type: "string" },
          url: { type: "string" },
        },
      },
      ViolationRequest: {
        type: "object",
        properties: {
          vlx_code: { type: "string" },
          id_station: { type: "string" },
          vlx_type: { type: "string" },
          max_speed: { type: "integer" },
          speed: { type: "integer" },
          image: { type: "string" },
          time: { type: "string", format: "date-time" },
        },
      },
      ErrorResponse: {
        type: "object",
        properties: {
          error: { type: "string" },
          message: { type: "string" },
        },
      },
    },
  },
  paths: {
    "/login": {
      post: {
        tags: ["Auth"],
        summary: "Login",
        requestBody: {
          required: true,
          content: {
            "application/json": { schema: { $ref: "#/components/schemas/LoginRequest" } },
          },
        },
        responses: {
          200: {
            description: "Login berhasil",
            content: {
              "application/json": { schema: { $ref: "#/components/schemas/LoginResponse" } },
            },
          },
          401: { description: "Kredensial salah" },
        },
      },
    },
    "/user": {
      get: {
        tags: ["User"],
        summary: "Daftar semua user",
        security: bearerAuth,
        responses: { 200: { description: "OK", content: { "application/json": { schema: { $ref: "#/components/schemas/DataResponse" } } } } },
      },
      post: {
        tags: ["User"],
        summary: "Buat user baru",
        security: bearerAuth,
        requestBody: {
          required: true,
          content: { "application/json": { schema: { $ref: "#/components/schemas/UserRequest" } } },
        },
        responses: { 201: { description: "User dibuat" }, 409: { description: "Data sudah ada" } },
      },
    },
    "/user/{id}": {
      get: {
        tags: ["User"],
        summary: "Detail user by ID",
        security: bearerAuth,
        parameters: [{ name: "id", in: "path", required: true, schema: { type: "string" } }],
        responses: { 200: { description: "OK" }, 404: { description: "Tidak ditemukan" } },
      },
      put: {
        tags: ["User"],
        summary: "Update user",
        security: bearerAuth,
        parameters: [{ name: "id", in: "path", required: true, schema: { type: "string" } }],
        requestBody: {
          content: { "application/json": { schema: { $ref: "#/components/schemas/UserRequest" } } },
        },
        responses: { 200: { description: "Berhasil diupdate" } },
      },
      patch: {
        tags: ["User"],
        summary: "Patch user",
        security: bearerAuth,
        parameters: [{ name: "id", in: "path", required: true, schema: { type: "string" } }],
        requestBody: {
          content: { "application/json": { schema: { $ref: "#/components/schemas/UserRequest" } } },
        },
        responses: { 200: { description: "Berhasil diupdate" } },
      },
    },
    "/user/username/{username}": {
      get: {
        tags: ["User"],
        summary: "Detail user by username",
        security: bearerAuth,
        parameters: [{ name: "username", in: "path", required: true, schema: { type: "string" } }],
        responses: { 200: { description: "OK" }, 404: { description: "Tidak ditemukan" } },
      },
    },
    "/role": {
      get: {
        tags: ["Role"],
        summary: "Daftar semua role",
        security: bearerAuth,
        responses: { 200: { description: "OK" } },
      },
      post: {
        tags: ["Role"],
        summary: "Buat role baru",
        security: bearerAuth,
        requestBody: {
          content: { "application/json": { schema: { $ref: "#/components/schemas/RoleRequest" } } },
        },
        responses: { 201: { description: "Role dibuat" } },
      },
    },
    "/role/{id}": {
      get: {
        tags: ["Role"],
        summary: "Detail role",
        security: bearerAuth,
        parameters: [{ name: "id", in: "path", required: true, schema: { type: "string" } }],
        responses: { 200: { description: "OK" }, 404: { description: "Tidak ditemukan" } },
      },
      put: {
        tags: ["Role"],
        summary: "Update role",
        security: bearerAuth,
        parameters: [{ name: "id", in: "path", required: true, schema: { type: "string" } }],
        requestBody: {
          content: { "application/json": { schema: { $ref: "#/components/schemas/RoleRequest" } } },
        },
        responses: { 200: { description: "Berhasil diupdate" } },
      },
      delete: {
        tags: ["Role"],
        summary: "Hapus role",
        security: bearerAuth,
        parameters: [{ name: "id", in: "path", required: true, schema: { type: "string" } }],
        responses: { 200: { description: "Berhasil dihapus" } },
      },
    },
    "/menu": {
      get: {
        tags: ["Menu"],
        summary: "Daftar semua menu",
        security: bearerAuth,
        responses: { 200: { description: "OK" } },
      },
    },
    "/menu/role/{id}": {
      get: {
        tags: ["Menu"],
        summary: "Menu berdasarkan role ID",
        security: bearerAuth,
        parameters: [{ name: "id", in: "path", required: true, schema: { type: "string" } }],
        responses: { 200: { description: "OK" } },
      },
    },
    "/access": {
      post: {
        tags: ["Access"],
        summary: "Update role permission / access",
        security: bearerAuth,
        requestBody: {
          required: true,
          content: { "application/json": { schema: { $ref: "#/components/schemas/AccessRequest" } } },
        },
        responses: { 200: { description: "Access diupdate" }, 400: { description: "Format input salah" } },
      },
    },
    "/access/{id}": {
      get: {
        tags: ["Access"],
        summary: "Access by role ID",
        security: bearerAuth,
        parameters: [{ name: "id", in: "path", required: true, schema: { type: "string" } }],
        responses: { 200: { description: "OK" }, 404: { description: "Tidak ditemukan" } },
      },
    },
    "/master-page": {
      get: {
        tags: ["Master Page"],
        summary: "Daftar halaman",
        responses: { 200: { description: "OK" } },
      },
      post: {
        tags: ["Master Page"],
        summary: "Buat halaman baru",
        requestBody: { content: { "application/json": { schema: { type: "object" } } } },
        responses: { 201: { description: "Halaman dibuat" } },
      },
    },
    "/master-page/{id}": {
      put: {
        tags: ["Master Page"],
        summary: "Update halaman",
        parameters: [{ name: "id", in: "path", required: true, schema: { type: "string" } }],
        requestBody: { content: { "application/json": { schema: { type: "object" } } } },
        responses: { 200: { description: "Berhasil diupdate" } },
      },
      delete: {
        tags: ["Master Page"],
        summary: "Hapus halaman",
        parameters: [{ name: "id", in: "path", required: true, schema: { type: "string" } }],
        responses: { 204: { description: "Berhasil dihapus" } },
      },
    },
    "/dashboard": {
      get: {
        tags: ["Dashboard"],
        summary: "Semua data dashboard",
        security: bearerAuth,
        responses: { 200: { description: "OK" } },
      },
    },
    "/dashboard/chart": {
      get: {
        tags: ["Dashboard"],
        summary: "Data chart dashboard",
        security: bearerAuth,
        responses: { 200: { description: "OK" } },
      },
    },
    "/dashboard/pie-daily": {
      get: {
        tags: ["Dashboard"],
        summary: "Ringkasan violation harian",
        security: bearerAuth,
        responses: { 200: { description: "OK" } },
      },
    },
    "/dashboard/pie-monthly": {
      get: {
        tags: ["Dashboard"],
        summary: "Ringkasan violation bulanan",
        security: bearerAuth,
        responses: { 200: { description: "OK" } },
      },
    },
    "/dashboard/station-speeds": {
      get: {
        tags: ["Dashboard"],
        summary: "Kecepatan per station",
        security: bearerAuth,
        responses: { 200: { description: "OK" } },
      },
    },
    "/change-password/password/{id}": {
      put: {
        tags: ["Change Password"],
        summary: "Ganti password user",
        security: bearerAuth,
        parameters: [{ name: "id", in: "path", required: true, schema: { type: "string" } }],
        requestBody: {
          required: true,
          content: { "application/json": { schema: { $ref: "#/components/schemas/ChangePasswordRequest" } } },
        },
        responses: { 200: { description: "Password diupdate" }, 401: { description: "Password lama salah" } },
      },
    },
    "/heartbeat": {
      post: {
        tags: ["Heartbeat"],
        summary: "Kirim heartbeat dari station",
        security: bearerAuth,
        requestBody: {
          required: true,
          content: { "application/json": { schema: { $ref: "#/components/schemas/HeartbeatRequest" } } },
        },
        responses: { 201: { description: "Heartbeat diterima" }, 404: { description: "Station tidak ditemukan" } },
      },
    },
    "/station": {
      get: {
        tags: ["Station"],
        summary: "Daftar station aktif",
        security: bearerAuth,
        responses: { 200: { description: "OK" }, 404: { description: "Tidak ditemukan" } },
      },
      post: {
        tags: ["Station"],
        summary: "Buat station baru",
        security: bearerAuth,
        requestBody: {
          content: { "application/json": { schema: { $ref: "#/components/schemas/StationRequest" } } },
        },
        responses: { 201: { description: "Station dibuat" }, 409: { description: "Data sudah ada" } },
      },
    },
    "/station/search": {
      get: {
        tags: ["Station"],
        summary: "Cari station by name",
        security: bearerAuth,
        parameters: [{ name: "name", in: "query", schema: { type: "string" } }],
        responses: { 200: { description: "OK" }, 404: { description: "Tidak ditemukan" } },
      },
    },
    "/station/{id}": {
      get: {
        tags: ["Station"],
        summary: "Detail station",
        security: bearerAuth,
        parameters: [{ name: "id", in: "path", required: true, schema: { type: "string" } }],
        responses: { 200: { description: "OK" }, 404: { description: "Tidak ditemukan" } },
      },
      put: {
        tags: ["Station"],
        summary: "Update station",
        security: bearerAuth,
        parameters: [{ name: "id", in: "path", required: true, schema: { type: "string" } }],
        requestBody: {
          content: { "application/json": { schema: { $ref: "#/components/schemas/StationRequest" } } },
        },
        responses: { 200: { description: "Berhasil diupdate" } },
      },
    },
    "/cctv": {
      post: {
        tags: ["CCTV"],
        summary: "Buat CCTV",
        security: bearerAuth,
        requestBody: {
          content: { "application/json": { schema: { $ref: "#/components/schemas/CctvRequest" } } },
        },
        responses: { 201: { description: "CCTV dibuat" } },
      },
    },
    "/cctv/{id}": {
      put: {
        tags: ["CCTV"],
        summary: "Update CCTV",
        security: bearerAuth,
        parameters: [{ name: "id", in: "path", required: true, schema: { type: "string" } }],
        requestBody: {
          content: { "application/json": { schema: { $ref: "#/components/schemas/CctvRequest" } } },
        },
        responses: { 200: { description: "Berhasil diupdate" } },
      },
      delete: {
        tags: ["CCTV"],
        summary: "Hapus CCTV",
        security: bearerAuth,
        parameters: [{ name: "id", in: "path", required: true, schema: { type: "string" } }],
        responses: { 200: { description: "Berhasil dihapus" } },
      },
    },
    "/violation": {
      get: {
        tags: ["Violation"],
        summary: "Daftar semua violation",
        security: bearerAuth,
        responses: { 200: { description: "OK" } },
      },
      post: {
        tags: ["Violation"],
        summary: "Buat violation baru",
        security: bearerAuth,
        requestBody: {
          content: { "application/json": { schema: { $ref: "#/components/schemas/ViolationRequest" } } },
        },
        responses: { 201: { description: "Violation dibuat" } },
      },
    },
    "/violation/paginated": {
      get: {
        tags: ["Violation"],
        summary: "Daftar violation dengan pagination & filter",
        security: bearerAuth,
        parameters: [
          { name: "page", in: "query", schema: { type: "integer", default: 1 } },
          { name: "limit", in: "query", schema: { type: "integer", default: 10 } },
          { name: "search", in: "query", schema: { type: "string" } },
          { name: "dateFrom", in: "query", schema: { type: "string", format: "date" } },
          { name: "dateTo", in: "query", schema: { type: "string", format: "date" } },
          { name: "stations", in: "query", schema: { type: "string" }, description: "Comma-separated station names" },
        ],
        responses: { 200: { description: "OK" } },
      },
    },
  },
};
