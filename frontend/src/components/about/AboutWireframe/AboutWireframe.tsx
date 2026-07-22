import { WireframeCallout } from "@/components/common/WireframeCallout/WireframeCallout";
import { WireframeSection } from "@/components/common/WireframeSection/WireframeSection";
import { PageContainer } from "@/components/layout/PageContainer/PageContainer";
import { RevealUp } from "@/components/motion/RevealUp/RevealUp";
import { Card } from "@/components/ui/Card/Card";
import { MediaPlaceholder } from "@/components/ui/MediaPlaceholder/MediaPlaceholder";
import { routes } from "@/lib/routes";
import { stylistMock } from "@/mocks/stylist.mock";

import { StylistInfluences } from "../StylistInfluences/StylistInfluences";
import { StylistIntro } from "../StylistIntro/StylistIntro";
import { StylistRelatedPosts } from "../StylistRelatedPosts/StylistRelatedPosts";
import { StylistStatement } from "../StylistStatement/StylistStatement";
import { StylistTimeline } from "../StylistTimeline/StylistTimeline";
import styles from "./AboutWireframe.module.scss";

export function AboutWireframe() {
  return (
    <PageContainer>
      <div className={styles.page}>
        <StylistIntro />
        <StylistStatement />
        <StylistTimeline />
        <StylistInfluences />

        <RevealUp className={styles.connectionSection} as="section">
          <Card className={styles.connectionCard}>
            <span className={styles.eyebrow}>Narrativa da marca</span>
            <h2 className={styles.title}>Conexão com a marca</h2>
            <p className={styles.description}>{stylistMock.brandConnection}</p>
          </Card>

          <Card className={styles.connectionCard}>
            <MediaPlaceholder
              className={styles.connectionMedia}
              label="Stylist and brand relationship visual"
            />
            <p className={styles.description}>
              This visual block can hold studio portraiture, archive fragments,
              or campaign stills that tie the stylist to the SDMA universe with
              more emotional density.
            </p>
          </Card>
        </RevealUp>

        <StylistRelatedPosts />

        <WireframeSection
          eyebrow="Conversion"
          title="Bespoke continuation"
          description="After understanding the stylist and the brand, the visitor should have a clear route into bespoke commissions."
        >
          <WireframeCallout
            title="Continuar para sob medida"
            body="Este chamado transforma o engajamento narrativo em um caminho de encomenda privada."
            actionLabel="Abrir sob medida"
            actionHref={routes.bespoke}
          />
        </WireframeSection>
      </div>
    </PageContainer>
  );
}
