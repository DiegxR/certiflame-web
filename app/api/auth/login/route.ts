import { NextRequest, NextResponse } from "next/server";

const BACKEND_BASE_URL = process.env.NEST_BACKEND_URL?.replace(/\/+$/, "");
const BACKEND_LOGIN_URL = BACKEND_BASE_URL ? `${BACKEND_BASE_URL}/auth/login` : undefined;

export async function POST(request: NextRequest) {
  if (!BACKEND_LOGIN_URL) {
    return NextResponse.json(
      { error: "NEST_BACKEND_URL no está configurada en el servidor" },
      { status: 500 },
    );
  }

  const body = await request.json();

  const response = await fetch(BACKEND_LOGIN_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });

  const data = await response.json().catch(() => ({ error: "Respuesta inválida del backend" }));

  return NextResponse.json(data, { status: response.status });
}
