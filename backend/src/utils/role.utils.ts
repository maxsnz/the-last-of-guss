import { UserRole } from "../../prisma/generated/enums";

export function resolveUserRole(username: string): UserRole {
  if (username === "admin") return "admin";
  if (username === "Никита" || username === "никита" || username === "nikita")
    return "nikita";
  return "survivor";
}
