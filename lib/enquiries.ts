import { query } from "@/lib/db";

export type EnquiryInput = {
  name: string;
  email: string;
  phone?: string;
  loanType?: string;
  targetAmount?: number;
  repaymentPeriod?: string;
  message?: string;
  pageContext?: string;
};

export type EnquiryRecord = {
  id: number;
  name: string;
  email: string;
  phone: string | null;
  loanType: string | null;
  targetAmount: number | null;
  repaymentPeriod: string | null;
  message: string | null;
  pageContext: string | null;
  status: string;
  createdAt: string;
};

/**
 * Persists a public enquiry. Throws if the database is unavailable so callers
 * can return an honest error instead of a false success.
 */
export async function createEnquiry(input: EnquiryInput) {
  const result = await query<{ id: number }>(
    `insert into public.enquiries (
      name, email, phone, loan_type, target_amount, repayment_period, message, page_context
    ) values ($1, $2, $3, $4, $5, $6, $7, $8)
    returning id`,
    [
      input.name,
      input.email,
      input.phone ?? null,
      input.loanType ?? null,
      input.targetAmount ?? null,
      input.repaymentPeriod ?? null,
      input.message ?? null,
      input.pageContext ?? null
    ]
  );

  return result.rows[0]?.id;
}

export async function listEnquiries(limit = 200): Promise<EnquiryRecord[]> {
  const result = await query<{
    id: number;
    name: string;
    email: string;
    phone: string | null;
    loan_type: string | null;
    target_amount: number | null;
    repayment_period: string | null;
    message: string | null;
    page_context: string | null;
    status: string;
    created_at: Date;
  }>(
    `select id, name, email, phone, loan_type, target_amount, repayment_period, message,
            page_context, status, created_at
     from public.enquiries
     order by created_at desc
     limit $1`,
    [limit]
  );

  return result.rows.map((row) => ({
    id: row.id,
    name: row.name,
    email: row.email,
    phone: row.phone,
    loanType: row.loan_type,
    targetAmount: row.target_amount,
    repaymentPeriod: row.repayment_period,
    message: row.message,
    pageContext: row.page_context,
    status: row.status,
    createdAt: row.created_at.toISOString()
  }));
}
