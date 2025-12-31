import PackageEdit from "@/src/components/packages/packages-edit";

export default async function EditPackagePage({ 
  params 
}: { 
  params: Promise<{ id: string }> 
}) {
  const { id } = await params;
  
  return (
    <PackageEdit id={id} />
  );
}