import { parsePage } from "@/lib/query";
import { getPartners } from "@/server/actions/partner.actions";
import { PartnersTable } from "@/features/Entities/partners/components/PartnersTable";

export const metadata = {
  title: "Partners Management - YAD Admin",
};

export default async function PartnersPage(props: {
  searchParams: Promise<{ page?: string; search?: string }>;
}) {
  const searchParams = await props.searchParams;
  const page = parsePage(searchParams.page);
  const search = searchParams.search;

  const result = await getPartners({ page, limit: 10, search });
  if (!result.success || !result.data) {
    return (
      <p role="status" className="p-gutter">
        Partners could not be loaded. Refresh to try again.
      </p>
    );
  }
  const { data: partners, count } = result.data;

  return (
    <div className="flex-1 p-6 lg:p-10 space-y-8 max-w-7xl mx-auto w-full animate-fade-in">
      <PartnersTable partners={partners} count={count} page={page} />
    </div>
  );
}
