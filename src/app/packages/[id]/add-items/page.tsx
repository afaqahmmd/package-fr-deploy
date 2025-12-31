import AddItemsPageClient from "@/src/components/packages/add-items-page";

export default async function AddItemsPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;

  return <AddItemsPageClient packageId={id} />;
}
