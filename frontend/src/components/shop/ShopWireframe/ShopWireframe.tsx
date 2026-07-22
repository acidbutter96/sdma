 "use client";

import { useState } from "react";

import { Button } from "@/components/ui/Button/Button";
import { FavoriteButton } from "@/components/favorites/FavoriteButton/FavoriteButton";
import { Price } from "@/components/commerce/Price/Price";
import { Card } from "@/components/ui/Card/Card";
import { Select } from "@/components/ui/Select/Select";
import { TextButton } from "@/components/ui/TextButton/TextButton";
import { WireframeSection } from "@/components/common/WireframeSection/WireframeSection";
import { PageContainer } from "@/components/layout/PageContainer/PageContainer";
import { filterAndSortProducts, defaultShopFilters } from "@/features/shop/utils/shopFilters";
import { routes } from "@/lib/routes";
import { collectionsMock } from "@/mocks/collections.mock";
import { productsMock } from "@/mocks/products.mock";
import { cartStore } from "@/store/cart.store";

import styles from "./ShopWireframe.module.scss";

export function ShopWireframe() {
  const [filters, setFilters] = useState(defaultShopFilters);
  const [lastAddedProductId, setLastAddedProductId] = useState<string | null>(null);

  const filteredProducts = filterAndSortProducts(productsMock, filters);

  return (
    <PageContainer>
      <div className={styles.page}>
        <WireframeSection
          eyebrow="Archive / Shop"
          title="ARCHIVE / SHOP"
          description="A loja existe como arquivo de artefatos. O produto aparece como peça de acervo, com descrição, disponibilidade e caminhos claros: comprar, solicitar personalização ou iniciar encomenda."
        >
          <div className={styles.filterGrid}>
            <Select
              label="Disponibilidade"
              value={filters.availableOnly ? "available_only" : "all"}
              options={[
                { label: "Todos", value: "all" },
                { label: "Disponiveis", value: "available_only" },
              ]}
              onChange={(event) =>
                setFilters((current) => ({
                  ...current,
                  availableOnly: event.target.value === "available_only",
                }))
              }
            />
            <Select
              label="Colecao"
              value={filters.collection}
              options={[
                { label: "Todas", value: "all" },
                ...collectionsMock.map((collection) => ({
                  label: collection.name,
                  value: collection.slug,
                })),
              ]}
              onChange={(event) =>
                setFilters((current) => ({
                  ...current,
                  collection: event.target.value,
                }))
              }
            />
            <Select
              label="Tipo da peca"
              value={filters.productType}
              options={[
                { label: "Todos", value: "all" },
                { label: "Harness", value: "harness" },
                { label: "Coleira", value: "collar" },
                { label: "Headpiece", value: "headpiece" },
                { label: "Corset", value: "corset" },
                { label: "Acessorio", value: "accessory" },
              ]}
              onChange={(event) =>
                setFilters((current) => ({
                  ...current,
                  productType: event.target.value,
                }))
              }
            />
            <Select
              label="Faixa de preco"
              value={filters.priceRange}
              options={[
                { label: "Todas", value: "all" },
                { label: "Ate R$ 300", value: "under_300" },
                { label: "R$ 300 a R$ 500", value: "300_500" },
                { label: "Acima de R$ 500", value: "above_500" },
              ]}
              onChange={(event) =>
                setFilters((current) => ({
                  ...current,
                  priceRange: event.target.value,
                }))
              }
            />
            <Select
              label="Ordenar"
              value={filters.sort}
              options={[
                { label: "Mais novos", value: "newest" },
                { label: "Menor preco", value: "price_low_high" },
                { label: "Maior preco", value: "price_high_low" },
              ]}
              onChange={(event) =>
                setFilters((current) => ({
                  ...current,
                  sort: event.target.value as typeof current.sort,
                }))
              }
            />
          </div>
        </WireframeSection>

        <WireframeSection
          eyebrow="Shop"
          title="Products grid"
          description="A vitrine segue a linguagem do archive, com foco em artefatos, disponibilidade e caminhos claros de ação."
        >
          {filteredProducts.length > 0 ? (
            <div className={styles.productGrid}>
              {filteredProducts.map((product) => (
                <Card key={product.id} className={styles.productCard}>
                  <div className={styles.media} aria-hidden="true" />
                  <div className={styles.productHeader}>
                    <p className={styles.code}>
                      ARTIFACT {product.id.split("-")[1].padStart(3, "0")}
                    </p>
                    <FavoriteButton
                      id={product.id}
                      slug={product.slug}
                      title={product.name}
                      image={product.images[0]}
                      type="product"
                    />
                  </div>
                  <h2 className={styles.productTitle}>{product.name}</h2>
                  <p className={styles.productBody}>{product.description}</p>
                  <div className={styles.productMeta}>
                    <Price valueInCents={product.priceInCents} />
                    <span className={styles.status}>
                      {product.available ? "Disponivel" : "Sob medida"}
                    </span>
                  </div>
                  <div className={styles.actions}>
                    <TextButton href={`${routes.shop}/${product.slug}`}>
                      Abrir detalhe
                    </TextButton>
                    {product.available ? (
                      <Button
                        onClick={() => {
                          cartStore.addItem({
                            productId: product.id,
                            slug: product.slug,
                            name: product.name,
                            priceInCents: product.priceInCents,
                            image: product.images[0],
                          });
                          setLastAddedProductId(product.id);
                        }}
                      >
                        Adicionar ao carrinho
                      </Button>
                    ) : (
                      <TextButton href={`${routes.bespoke}?artifact=${product.slug}`}>
                        Iniciar sob medida
                      </TextButton>
                    )}
                  </div>
                  {lastAddedProductId === product.id ? (
                    <p className={styles.feedback}>Peça adicionada ao carrinho local.</p>
                  ) : null}
                </Card>
              ))}
            </div>
          ) : (
            <Card className={styles.emptyState}>
              <p className={styles.code}>Nenhum resultado</p>
              <h2 className={styles.productTitle}>Ajuste os filtros</h2>
              <p className={styles.productBody}>
                Nenhuma peça corresponde à combinação atual. Limpe filtros ou retorne ao archive para seguir explorando.
              </p>
              <TextButton href={routes.archive}>Ir para o archive</TextButton>
            </Card>
          )}
        </WireframeSection>
      </div>
    </PageContainer>
  );
}
