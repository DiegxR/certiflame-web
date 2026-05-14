import { NextRequest, NextResponse } from "next/server";

const BACKEND_BASE_URL = process.env.NEST_BACKEND_URL?.replace(/\/+$/, "");
const BACKEND_USERS_URL = BACKEND_BASE_URL ? `${BACKEND_BASE_URL}/users` : undefined;

async function proxyToBackend(request: NextRequest, method: "GET" | "POST") {
  if (!BACKEND_USERS_URL) {
    return NextResponse.json(
      { error: "NEST_BACKEND_URL no está configurada en el servidor" },
      { status: 500 },
    );
  }

  const token = request.cookies.get("token")?.value;
  const headers: Record<string, string> = {
    "Content-Type": "application/json",
  };

  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  const response = await fetch(BACKEND_USERS_URL, {
    method,
    headers,
    body: method === "POST" ? await request.text() : undefined,
  });

  const data = await response.json().catch(() => ({ error: "Respuesta inválida del backend" }));
  return NextResponse.json(data, { status: response.status });
}

export async function GET(request: NextRequest) {
  return proxyToBackend(request, "GET");
}

export async function POST(request: NextRequest) {
  return proxyToBackend(request, "POST");
}
