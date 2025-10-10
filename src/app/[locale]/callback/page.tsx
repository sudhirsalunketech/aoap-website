// Server component: gate access
import { notFound } from "next/navigation";
import CallbackClient from "./CallbackClient";

type SearchParams = { [key: string]: string | string[] | undefined };

export default function CallbackPage({
  params,
  searchParams,
}: {
  params: { locale: string };
  searchParams: SearchParams;
}) {
  const tokenParam = searchParams?.token;
  const token = Array.isArray(tokenParam) ? tokenParam[0] : tokenParam;

  // If no token in query => 404 (prevents direct navigation)
  if (!token) notFound();

  // Render a client component to store token & redirect
  return <CallbackClient token={token} locale={params.locale} />;
}
