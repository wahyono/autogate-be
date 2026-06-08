import express from "express";
import dotenv from "dotenv";
import authRoutes from "./auth/auth.controller.mjs";
import masterPages from "./page/page.controller.mjs";
import user from "./user/user.controller.mjs";
import masterRoles from "./role/role.controller.mjs";
import masterAccess from "./access/access.controller.mjs";
import masterMenu from "./menu/menu.controller.mjs";
import masterCctv from "./cctv/cctv.controller.mjs";
import violation from "./violation/violation.controller.mjs";
import { verifyToken } from "./Middleware/verifyToken.mjs";
import { validateData } from "./Middleware/validation.mjs";
import {
  loginSchema,
  userSchema,
  stationSchema,
  cctvSchema,
  violationSchema,
} from "./schema/index.mjs";
import station from "./station/station.controller.mjs";
import cors from "cors";
import startConnectivityCheck from "./Middleware/heartCheck.mjs";
import newPassword from "./changePassword/change.password.controller.mjs";
import heartbeat from "./heartbeat/heartbeat.controller.mjs";
import dashboard from "./dashboard/dashboard.controller.mjs";
import { setupSwagger } from "./swagger/index.mjs";
startConnectivityCheck();
const app = express();
const corsOptions = {
  origin: "*",
  methods: "GET,HEAD,PUT,PATCH,POST,DELETE",
};
app.use(cors(corsOptions));

dotenv.config();
setupSwagger(app);

app.use(express.json({ limit: '100mb' }));
app.use(express.urlencoded({ limit: '100mb', extended: true }));

app.use("/api/images", express.static("public/images"));

app.get("/", (req, res) => {
  res.send("Hello World!");
});
const conditionalValidation =
  (schema, methodsToSkip = ["GET", "DELETE", "PATCH"]) =>
  (req, res, next) => {
    if (methodsToSkip.includes(req.method)) {
      return next();
    }
    return validateData(schema)(req, res, next);
  };

app.use("/api/login", validateData(loginSchema), authRoutes);
app.use("/api/master-page", masterPages);
app.use("/api/user", verifyToken, conditionalValidation(userSchema), user);
app.use("/api/role", verifyToken, masterRoles);
app.use("/api/access", verifyToken, masterAccess);
app.use("/api/menu", verifyToken, masterMenu);
app.use("/api/dashboard", verifyToken, dashboard);
app.use("/api/change-password", verifyToken, newPassword);
app.use("/api/heartbeat", verifyToken, heartbeat);
app.use(
  "/api/cctv",
  verifyToken,
  conditionalValidation(cctvSchema),
  masterCctv
);
app.use(
  "/api/station",
  verifyToken,
  conditionalValidation(stationSchema),
  station
);
app.use(
  "/api/violation",
  verifyToken,
  conditionalValidation(violationSchema),
  violation
);

app.listen(process.env.PORT, "0.0.0.0", () => {
  console.log("Server is running on port " + process.env.PORT);
});
