import { PageContainer } from "@/components/layout/PageContainer/PageContainer";
import { SectionReveal } from "@/components/motion/SectionReveal/SectionReveal";

import { ArchivePreview } from "../ArchivePreview/ArchivePreview";
import { AtelierPreview } from "../AtelierPreview/AtelierPreview";
import { BespokeCTA } from "../BespokeCTA/BespokeCTA";
import { CollectionsPreview } from "../CollectionsPreview/CollectionsPreview";
import { ContactCTA } from "../ContactCTA/ContactCTA";
import { EditorialsPreview } from "../EditorialsPreview/EditorialsPreview";
import { HeroSection } from "../HeroSection/HeroSection";
import { JournalPreview } from "../JournalPreview/JournalPreview";
import { ManifestoPreview } from "../ManifestoPreview/ManifestoPreview";
import { StylistPreview } from "../StylistPreview/StylistPreview";
import styles from "./HomeWireframe.module.scss";

export function HomeWireframe() {
  return (
    <PageContainer>
      <div className={styles.page}>
        <HeroSection />
        <SectionReveal origin="left">
          <ManifestoPreview />
        </SectionReveal>
        <SectionReveal origin="right">
          <StylistPreview />
        </SectionReveal>
        <SectionReveal origin="up">
          <CollectionsPreview />
        </SectionReveal>
        <div className={styles.midStack}>
          <SectionReveal origin="left">
            <EditorialsPreview />
          </SectionReveal>
          <SectionReveal origin="right">
            <AtelierPreview />
          </SectionReveal>
        </div>
        <SectionReveal origin="left">
          <ArchivePreview />
        </SectionReveal>
        <SectionReveal origin="right">
          <JournalPreview />
        </SectionReveal>
        <SectionReveal origin="up">
          <BespokeCTA />
        </SectionReveal>
        <SectionReveal origin="up">
          <ContactCTA />
        </SectionReveal>
      </div>
    </PageContainer>
  );
}
