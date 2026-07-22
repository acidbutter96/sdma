import { notFound } from "next/navigation";

import { ProductDetailExperience } from "@/components/shop/ProductDetailExperience/ProductDetailExperience";
import { PageContainer } from "@/components/layout/PageContainer/PageContainer";
import { getItemBySlug } from "@/lib/mock-utils";
import { routes } from "@/lib/routes";
import { productsMock } from "@/mocks/products.mock";

type ShopDetailPageProps = {
  params: Promise<{
    slug: string;
  }>;
};

export default async function ShopDetailPage({ params }: ShopDetailPageProps) {
  const { slug } = await params;
  const product = getItemBySlug(productsMock, slug);

  if (!product) {
    notFound();
  }

  const relatedProducts = productsMock.filter(
    (candidate) =>
      candidate.slug !== product.slug &&
      candidate.collectionSlug === product.collectionSlug,
  );

  return (
    <PageContainer>
      <ProductDetailExperience
        bespokeHref={`${routes.bespoke}?artifact=${product.slug}`}
        checkoutHref={routes.checkout}
        product={product}
        relatedProducts={relatedProducts}
      />
    </PageContainer>
  );
}
