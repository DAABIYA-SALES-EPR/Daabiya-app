const API_URL = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:4000";

export type BusinessType = "HOTEL" | "RESTAURANT" | "SHOP" | "VENUE";

export type RegisterInput = {
  tenantName: string;
  businessName?: string;
  businessType: BusinessType;
  ownerName: string;
  email: string;
  password: string;
};

export type LoginResponse = {
  token: string;
  user: {
    id: string;
    email: string;
    fullName: string;
    tenantId: string;
  };
};

async function parseError(res: Response, fallback: string) {
  const data = (await res.json().catch(() => null)) as {
    message?: string;
    error?: string;
  } | null;
  return data?.message ?? data?.error ?? fallback;
}

export async function loginUser(
  email: string,
  password: string,
): Promise<LoginResponse> {
  const res = await fetch(`${API_URL}/auth/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, password }),
  });

  if (!res.ok) {
    throw new Error(await parseError(res, "Invalid email or password."));
  }

  return res.json();
}

export async function registerTenant(input: RegisterInput) {
  const res = await fetch(`${API_URL}/auth/register`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(input),
  });

  if (!res.ok) {
    throw new Error(await parseError(res, "Could not create your account."));
  }

  return res.json();
}

export async function fetchMe(token: string) {
  const res = await fetch(`${API_URL}/auth/me`, {
    headers: { Authorization: `Bearer ${token}` },
  });

  if (!res.ok) {
    throw new Error("Unauthorized");
  }

  return res.json();
}
