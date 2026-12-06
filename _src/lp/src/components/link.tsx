import type { AnchorHTMLAttributes } from "react";
const ROUTES: Record<string, string> = { "/": "/imersao-processo/", "/privacidade": "/imersao-processo/privacidade/" };
export function Link({ to, ...p }: { to: string } & AnchorHTMLAttributes<HTMLAnchorElement>) { return <a href={ROUTES[to] ?? to} {...p} />; }
