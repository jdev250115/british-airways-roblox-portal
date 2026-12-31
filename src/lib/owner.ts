import { NextRequest } from "next/server";

export function isOwnerRequest(request: NextRequest) {
  const expected = process.env.OWNER_ADMIN_SECRET;
  const supplied = request.headers.get("x-owner-secret");
  return Boolean(expected && supplied && supplied === expected);
}