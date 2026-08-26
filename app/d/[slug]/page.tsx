import CubeHome from "@/components/CubeHome";

export default function Page({ params }: { params: { slug: string } }) {
  return <CubeHome dealerSlug={params.slug} />;
}
