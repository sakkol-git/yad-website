"use client";

import { DonationRowActions } from "./DonationRowActions";
import {
  PAYMENT_METHOD_GROUPS,
  PAYMENT_METHOD_KEYS,
  methodGroup,
} from "@/shared/constants/payment-methods";
import { DataTable, ColumnDef } from "@/shared/components/ui/DataTable";
import { FilterBar } from "@/shared/components/admin/data/FilterBar";
import { StatusBadge } from "@/shared/components/admin/data/StatusBadge";
import { RowActions } from "@/shared/components/admin/ui/RowActions";
import { formatDate, formatMoney } from "@/shared/lib/format";
import { statusLabel } from "@/shared/lib/status";

export interface Donation {
  id: string;
  donor_name?: string | null;
  donor_id?: string | null;
  reference_id?: string | null;
  amount: number;
  currency: string;
  method: string;
  status: string;
  created_at: string;
  receipt_url?: string | null;
}

interface DonationsTableProps {
  donations: Donation[];
  count: number | null;
  page: number;
  pageSize?: number;
  isFiltered?: boolean;
  canReview?: boolean;
}

const METHOD_OPTIONS = PAYMENT_METHOD_KEYS.map((key) => ({
  value: key,
  label: PAYMENT_METHOD_GROUPS[key].label,
}));
const DONATION_STATUSES = [
  "Draft",
  "Pending Payment",
  "Processing",
  "Completed",
  "Failed",
  "Refunded",
] as const;
const STATUS_OPTIONS = DONATION_STATUSES.map((value) => ({ value, label: statusLabel(value) }));

export function DonationsTable({
  donations,
  count,
  page,
  pageSize,
  isFiltered = false,
  canReview,
}: DonationsTableProps) {
  const columns: ColumnDef<Donation>[] = [
    {
      id: "donor",
      header: "Donor",
      cell: (row) => (
        <div className="space-y-0.5">
          <p className="font-semibold">{row.donor_name || "Anonymous"}</p>
          {row.donor_id && <p className="text-xs text-on-surface-variant">Has an account</p>}
        </div>
      ),
    },
    {
      id: "amount",
      header: "Amount",
      align: "right",
      sortKey: "amount",
      cell: (row) => <span className="font-semibold">{formatMoney(row.amount, row.currency)}</span>,
    },
    {
      id: "method",
      header: "Method",
      cell: (row) => (
        <div className="space-y-0.5">
          <p>{PAYMENT_METHOD_GROUPS[methodGroup(row.method)].label}</p>
          {row.reference_id && (
            <p className="text-xs text-on-surface-variant">Ref. {row.reference_id}</p>
          )}
        </div>
      ),
    },
    {
      id: "status",
      header: "Status",
      cell: (row) => <StatusBadge domain="donation" value={row.status} />,
    },
    {
      id: "date",
      header: "Date",
      sortKey: "created_at",
      cell: (row) => formatDate(row.created_at),
    },
    {
      id: "actions",
      header: <span className="sr-only">Actions</span>,
      align: "right",
      enableHiding: false,
      cell: (row) =>
        canReview && row.status === "Processing" ? (
          <DonationRowActions donation={row} />
        ) : row.receipt_url ? (
          <RowActions
            name={row.donor_name || "Anonymous donor"}
            primary={{
              label: "Receipt",
              href: row.receipt_url,
              external: true,
              ariaLabel: `Receipt for ${row.donor_name || "anonymous donor"} (opens in a new tab)`,
            }}
          />
        ) : null,
    },
  ];

  return (
    <DataTable
      label="Donations"
      noun="donations"
      columns={columns}
      data={donations}
      keyExtractor={(row) => row.id}
      count={count}
      page={page}
      pageSize={pageSize}
      isFiltered={isFiltered}
      toolbar={
        <FilterBar
          bare
          searchLabel="Search donations"
          searchPlaceholder="Search by donor name"
          filters={[
            {
              param: "method",
              label: "Payment method",
              allLabel: "All methods",
              options: METHOD_OPTIONS,
            },
            {
              param: "status",
              label: "Donation status",
              allLabel: "All statuses",
              options: STATUS_OPTIONS,
            },
          ]}
        />
      }
      empty={{ title: "No donations yet." }}
      noResults={{ title: "No donations match these filters." }}
    />
  );
}
