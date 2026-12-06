import type { Role } from "@/lib/hospinet-store";

/**
 * Demo-only route visibility. This is a frontend prototype policy, not a
 * security boundary: production authorization must be enforced by a backend.
 */
const roleRoutes: Record<Role, string[]> = {
  patient: [
    "/", "/profile", "/records", "/wearable", "/emergency", "/timeline",
    "/hospitals", "/beds", "/contacts", "/notifications", "/support",
  ],
  doctor: [
    "/", "/roles/doctor", "/records", "/wearable", "/emergency", "/timeline",
    "/hospitals", "/beds", "/doctors", "/assistant", "/notifications", "/support",
  ],
  "hospital-admin": [
    "/", "/roles/hospital-admin", "/hospitals", "/beds", "/doctors", "/reports",
    "/notifications", "/contacts", "/settings", "/support",
  ],
  "ambulance-driver": [
    "/", "/roles/ambulance-driver", "/emergency", "/timeline", "/ambulances",
    "/hospitals", "/notifications", "/support",
  ],
  dispatcher: [
    "/", "/roles/dispatcher", "/emergency", "/timeline", "/ambulances",
    "/hospitals", "/beds", "/doctors", "/assistant", "/notifications",
    "/contacts", "/support",
  ],
  "system-admin": [
    "/", "/roles/monitoring", "/records", "/profile", "/wearable", "/emergency",
    "/timeline", "/hospitals", "/beds", "/doctors", "/ambulances", "/assistant",
    "/reports", "/notifications", "/contacts", "/settings", "/support",
  ],
};

export function canAccessPath(role: Role, pathname: string): boolean {
  return roleRoutes[role].some(
    (route) => route === "/" ? pathname === "/" : pathname === route || pathname.startsWith(route + "/"),
  );
}

export function canAccessNavPath(role: Role, pathname: string): boolean {
  return canAccessPath(role, pathname);
}
