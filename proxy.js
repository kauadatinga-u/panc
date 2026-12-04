import { NextResponse } from "next/server";

// TODO: validar a sessÃ£o e proteger as rotas privadas.
export function proxy() {
  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!api|_next/static|_next/image|favicon.ico).*)"],
};