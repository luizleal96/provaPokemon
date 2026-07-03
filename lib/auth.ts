import { cookies } from "next/headers";
import jwt, { JwtPayload } from "jsonwebtoken";
import { prisma } from "@/lib/prisma";

const JWT_SECRET = process.env.JWT_SECRET || "dev-secret-change-me";

type AuthRequest = Request & {
  cookies?: {
    get?: (name: string) => { value: string } | undefined;
  };
};

export function signToken(payload: object) {
  return jwt.sign(payload, JWT_SECRET, { expiresIn: "7d" });
}

export function verifyToken(token: string) {
  return jwt.verify(token, JWT_SECRET) as JwtPayload;
}

function getTokenFromRequest(request: AuthRequest) {
  const cookieHeader = request.headers.get?.("cookie") ?? "";
  const tokenFromHeader = cookieHeader.match(/(?:^|;\s*)token=([^;]+)/)?.[1];

  if (tokenFromHeader) {
    return decodeURIComponent(tokenFromHeader);
  }

  return request.cookies?.get?.("token")?.value ?? null;
}

export async function getCurrentUserFromRequest(request: AuthRequest) {
  const token = getTokenFromRequest(request);

  if (!token) {
    return null;
  }

  try {
    const payload = verifyToken(token);
    const userId = payload.sub;

    if (typeof userId !== "string") {
      return null;
    }

    return prisma.user.findUnique({ where: { id: userId } });
  } catch {
    return null;
  }
}

export async function getCurrentUserFromCookies() {
  const cookieStore = await cookies();
  const token = cookieStore.get("token")?.value;

  if (!token) {
    return null;
  }

  try {
    const payload = verifyToken(token);
    const userId = payload.sub;

    if (typeof userId !== "string") {
      return null;
    }

    return prisma.user.findUnique({ where: { id: userId } });
  } catch {
    return null;
  }
}
