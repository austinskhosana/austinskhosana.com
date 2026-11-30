import { AssetDetailScreen } from "@/components/next-of-kin/OverviewAssets";

export default async function AssetPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return <AssetDetailScreen id={id} />;
}
