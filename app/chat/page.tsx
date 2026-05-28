import { redirect } from "next/navigation";
import { loadTourContext } from "@/lib/mock-loader";
import { buildSosPayload } from "@/modules/sos";
import ChatShell from "@/components/chat/ChatShell";

type SearchParams = { tourId?: string };

export default async function ChatPage({
  searchParams,
}: {
  searchParams: SearchParams;
}) {
  const tourId = searchParams.tourId;
  if (!tourId) redirect("/");

  let ctx;
  try {
    ctx = await loadTourContext(tourId);
  } catch {
    redirect("/");
  }

  const sosPayload = buildSosPayload(ctx);

  return (
    <ChatShell
      tour={ctx.tour}
      client={{
        tour: ctx.tour,
        sosPayload,
        imos: { name: ctx.imos.name, phone: ctx.imos.phone },
      }}
    />
  );
}
