import type { ReactNode } from "react";

import { SectionContainer } from "@/components/layout/SectionContainer/SectionContainer";
import { RevealUp } from "@/components/motion/RevealUp/RevealUp";
import { Eyebrow } from "@/components/ui/Eyebrow/Eyebrow";
import { SectionTitle } from "@/components/ui/SectionTitle/SectionTitle";

import styles from "./WireframeSection.module.scss";

type WireframeSectionProps = {
  title: string;
  description: string;
  eyebrow?: string;
  children?: ReactNode;
};

export function WireframeSection({
  title,
  description,
  eyebrow,
  children,
}: WireframeSectionProps) {
  return (
    <SectionContainer>
      <RevealUp className={styles.section}>
        <div className={styles.header}>
          {eyebrow ? <Eyebrow>{eyebrow}</Eyebrow> : null}
          <SectionTitle>{title}</SectionTitle>
          <p className={styles.description}>{description}</p>
        </div>

        {children ? <div className={styles.content}>{children}</div> : null}
      </RevealUp>
    </SectionContainer>
  );
}
