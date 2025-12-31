import PackageDetailComponent from "@/src/components/packages/packages-detail";

export default async function PackageDetailPage({ 
  params 
}: { 
  params: Promise<{ id: string }> 
}) {
  const { id } = await params;
  
  return (
    <PackageDetailComponent id={id} />
  );
}