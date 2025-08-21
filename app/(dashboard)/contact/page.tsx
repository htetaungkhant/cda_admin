import { contactService } from "@/services/server/contact-service";
import type { Contact } from "@/types/contact";

import { ContactUsTable } from "./(components)/ContactUsTable";

// Server Component with SSR data fetching and pagination
interface ContactPageProps {
  searchParams?: Promise<{
    page?: string;
    limit?: string;
    sort?: string;
  }>;
}

const DEFAULT_LIMIT = 10;
const DEFAULT_SORT = "desc";

export default async function ContactPage({ searchParams }: ContactPageProps) {
  const searchParamsObj = await searchParams;
  const currentPage = Number(searchParamsObj?.page) || 1;
  const limit = Number(searchParamsObj?.limit) || DEFAULT_LIMIT;
  const sort = searchParamsObj?.sort || DEFAULT_SORT;

  let inquiries: Contact[] = [];
  let total = 0;
  let error: string | null = null;

  try {
    const result = await contactService.getAllContacts(
      currentPage,
      limit,
      sort
    );
    inquiries = result.list;
    total = result.total;
  } catch {
    error = "Failed to load inquiries. Please try again later.";
    inquiries = [];
    total = 0;
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Contact Us</h1>
        <p className="text-gray-600 mt-2">
          Manage customer inquiries and communications
        </p>
      </div>

      <ContactUsTable
        inquiries={inquiries}
        total={total}
        currentPage={currentPage}
        limit={limit}
        error={error}
      />
    </div>
  );
}
