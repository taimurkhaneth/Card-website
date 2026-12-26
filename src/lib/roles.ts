/** Team roles. "admin" is the owner and can do everything; the others see only their sections. */
export type Role = "customer" | "admin" | "manager" | "editor" | "support";
export type Section = "overview" | "analytics" | "orders" | "designs" | "pricing" | "invitations" | "sites" | "customers" | "marketing" | "team" | "settings";

export const ROLES: { key: Exclude<Role, "customer">; name: string; about: string }[] = [
  { key: "admin", name: "Owner", about: "Everything, including settings, team and passwords" },
  { key: "manager", name: "Manager", about: "Runs the business day to day: payments, designs, prices, customers, marketing" },
  { key: "editor", name: "Designer", about: "Designs, Dawatnamas and customer cards" },
  { key: "support", name: "Support", about: "Payments, customers and their cards" },
];

const CAN: Record<Exclude<Role, "customer">, Section[] | "all"> = {
  admin: "all",
  manager: ["overview", "analytics", "orders", "designs", "pricing", "invitations", "sites", "customers", "marketing"],
  editor: ["overview", "analytics", "designs", "invitations", "sites"],
  support: ["overview", "orders", "invitations", "sites", "customers"],
};

export const isStaff = (r?: string | null): r is Exclude<Role, "customer"> => !!r && r in CAN;
export function can(role: string | undefined | null, s: Section) {
  if (!isStaff(role)) return false;
  const c = CAN[role];
  return c === "all" || c.includes(s);
}
export const roleName = (r: string) => ROLES.find(x => x.key === r)?.name ?? "Customer";
