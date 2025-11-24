// Server component: gate access to callback by requiring a token query param

import { notFound } from "next/navigation";
import CallbackClient from "./CallbackClient";

type SearchParams = { [key: string]: string | string[] | undefined };

type PageProps = {
  searchParams: Promise<SearchParams>;
};

export default async function CallbackPage(props: PageProps) {
  const searchParams = await props.searchParams;

  const tokenParam = searchParams?.token;
  const token = Array.isArray(tokenParam) ? tokenParam[0] : tokenParam;

  if (!token) notFound();

  return <CallbackClient token={token} />;
}




