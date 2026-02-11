// Server component: gate access
import { notFound } from "next/navigation";
import CallbackClient from "./CallbackClient";

type SearchParams = { [key: string]: string | string[] | undefined };
type PageProps = {
  params: Promise<{ locale: string }>;
  searchParams: Promise<SearchParams>;
};

export default async function CallbackPage(props: PageProps) {
  const params = await props.params;
  const searchParams = await props.searchParams;
  console.log("searchParams", searchParams);
  const tokenParam = searchParams?.token;
  console.log("tokenParam", tokenParam);
  const token = Array.isArray(tokenParam) ? tokenParam[0] : tokenParam;

  // If no token in query => 404 (prevents direct navigation)
  if (!token) notFound();

  // Render a client component to store token & redirect
  return <CallbackClient token={token} locale={params.locale} />;
}
