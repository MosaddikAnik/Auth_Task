import {
  type RouteConfig,
  index,
  route,
} from "@react-router/dev/routes";

export default [
  index("routes/home.tsx"),
  route("login", "web/Login.tsx"),
  route("register", "web/Register.tsx"),
] satisfies RouteConfig;