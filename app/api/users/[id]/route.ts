import { NextRequest, NextResponse } from "next/server";

const BACKEND_BASE_URL = process.env.NEST_BACKEND_URL?.replace(/\/+$/, "");

async function proxyToBackend(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  
  if (!BACKEND_BASE_URL) {
    return NextResponse.json(
      { error: "NEST_BACKEND_URL no está configurada en el servidor" },
      { status: 500 },
    );
  }

  const url = `${BACKEND_BASE_URL}/users/${id}`;
  const token = request.cookies.get("token")?.value;
  const headers: Record<string, string> = {
    "Content-Type": "application/json",
  };

  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  const response = await fetch(url, {
    method: "PUT",
    headers,
    body: await request.text(),
  });

  const data = await response.json().catch(() => ({ error: "Respuesta inválida del backend" }));
  return NextResponse.json(data, { status: response.status });
}

export async function PUT(request: NextRequest, context: { params: Promise<{ id: string }> }) {
  return proxyToBackend(request, context);
}
