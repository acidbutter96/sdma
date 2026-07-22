"use client";

import Link from "next/link";
import { useState } from "react";

import { Button } from "@/components/ui/Button/Button";
import { Badge } from "@/components/ui/Badge/Badge";
import { Card } from "@/components/ui/Card/Card";
import { CinematicGallery } from "@/components/ui/CinematicGallery/CinematicGallery";
import { Price } from "@/components/commerce/Price/Price";
import { QuantitySelector } from "@/components/commerce/QuantitySelector/QuantitySelector";
import { FavoriteButton } from "@/components/favorites/FavoriteButton/FavoriteButton";
import { TextButton } from "@/components/ui/TextButton/TextButton";
import { RevealText } from "@/components/motion/RevealText/RevealText";
import { SectionReveal } from "@/components/motion/SectionReveal/SectionReveal";
import { Stagger } from "@/components/motion/Stagger/Stagger";
import { routes } from "@/lib/routes";
import { cartStore } from "@/store/cart.store";
import type { Product } from "@/types/product";

import styles from "@/app/shop/[slug]/page.module.scss";

type ProductDetailExperienceProps = {
  product: Product;
  bespokeHref: string;
  checkoutHref: string;
  relatedProducts: Product[];
};

export function ProductDetailExperience({
  product,
  bespokeHref,
  checkoutHref,
  relatedProducts,
}: ProductDetailExperienceProps) {
  const [quantity, setQuantity] = useState(1);
  const [feedback, setFeedback] = useState("");

  const galleryItems = [
    {
      id: `${product.slug}-01`,
      label: `${product.name} / principal`,
      caption: "Visual principal com leitura de campanha, preservando clima dark editorial antes do gesto de compra.",
    },
    {
      id: `${product.slug}-02`,
      label: `${product.name} / ferragens`,
      caption: "Recorte de detalhes para sustentar a percepção de peso, acabamento e materialidade.",
    },
    {
      id: `${product.slug}-03`,
      label: `${product.name} / corpo`,
      caption: "Enquadramento de uso para aproximar o artefato do corpo, da noite e da performance.",
    },
  ];

  return (
    <div className={styles.page}>
      <section className={styles.hero}>
        <SectionReveal className={styles.mediaCard} origin="left">
          <CinematicGallery items={galleryItems} />
        </SectionReveal>

        <SectionReveal className={styles.copy} origin="right">
          <span className={styles.eyebrow}>Detalhe do produto</span>
          <RevealText as="h1" className={styles.title} text={product.name} />
          <Badge variant={product.available ? "available" : "sold_out"}>
            {product.available ? "available" : "sold out"}
          </Badge>
          <p className={styles.body}>{product.description}</p>
          <Price className={styles.price} valueInCents={product.priceInCents} />
          <p className={styles.shippingNote}>
            Frete e pagamento continuam mockados nesta etapa. O fluxo existe para validar a experiência antes da integração real.
          </p>
          {product.available ? (
            <>
              <QuantitySelector value={quantity} onChange={setQuantity} />
              <div className={styles.actionRow}>
                <Button
                  onClick={() => {
                    cartStore.addItem({
                      productId: product.id,
                      slug: product.slug,
                      name: product.name,
                      priceInCents: product.priceInCents,
                      image: product.images[0],
                      quantity,
                    });
                    setFeedback("Peça adicionada ao carrinho local.");
                  }}
                >
                  Adicionar ao carrinho
                </Button>
                <Link href={checkoutHref} className={styles.checkoutLink}>
                  Checkout mockado
                </Link>
              </div>
            </>
          ) : (
            <TextButton href={bespokeHref}>Abrir sob medida</TextButton>
          )}
          <FavoriteButton
            id={product.id}
            slug={product.slug}
            title={product.name}
            image={product.images[0]}
            type="product"
          />
          {feedback ? <p className={styles.feedback}>{feedback}</p> : null}
        </SectionReveal>
      </section>

      <Stagger className={styles.grid}>
        <Card className={styles.panel}>
          <p className={styles.panelTitle}>Leitura editorial</p>
          <p className={styles.body}>
            Esta superfície equilibra desejo, contexto e materialidade para que a compra não reduza a peça a um card funcional.
          </p>
        </Card>

        <Card className={styles.panel}>
          <p className={styles.panelTitle}>Resumo local</p>
          <p className={styles.body}>
            A peça pode seguir direto para um resumo local de pedido, sem login, sem API e sem pagamento real.
          </p>
          <TextButton href={checkoutHref}>Abrir checkout</TextButton>
        </Card>

        <Card className={styles.panel}>
          <p className={styles.panelTitle}>Bespoke continuation</p>
          <p className={styles.body}>
            Caso a peça precise de nova ferragem, ajuste corporal ou derivação cenográfica, a rota de sob medida continua aberta.
          </p>
          <TextButton href={bespokeHref}>Iniciar derivação</TextButton>
        </Card>
      </Stagger>

      <section className={styles.relatedSection}>
        <div className={styles.relatedHeader}>
          <p className={styles.eyebrow}>Relacionados</p>
          <h2 className={styles.relatedTitle}>Outras peças deste território</h2>
        </div>
        <div className={styles.relatedGrid}>
          {relatedProducts.map((relatedProduct) => (
            <Card key={relatedProduct.id} className={styles.relatedCard}>
              <p className={styles.panelTitle}>{relatedProduct.productType}</p>
              <h3 className={styles.relatedCardTitle}>{relatedProduct.name}</h3>
              <p className={styles.body}>{relatedProduct.description}</p>
              <Price valueInCents={relatedProduct.priceInCents} />
              <TextButton href={`${routes.shop}/${relatedProduct.slug}`}>
                Abrir detalhe
              </TextButton>
            </Card>
          ))}
        </div>
      </section>
    </div>
  );
}
