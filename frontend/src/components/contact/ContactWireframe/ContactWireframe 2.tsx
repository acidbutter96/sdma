import { Input } from "@/components/ui/Input/Input";
import { Textarea } from "@/components/ui/Textarea/Textarea";
import { PageContainer } from "@/components/layout/PageContainer/PageContainer";
import { Card } from "@/components/ui/Card/Card";

import styles from "./ContactWireframe.module.scss";

export function ContactWireframe() {
  return (
    <PageContainer>
      <div className={styles.page}>
        <section className={styles.hero}>
          <div className={styles.copy}>
            <span className={styles.eyebrow}>Contact</span>
            <h1 className={styles.title}>CONTACT</h1>
            <p className={styles.description}>
              Para colabs, editoriais, artistas, performers e pedidos especiais.
              Contato direto por formulário, WhatsApp e Instagram.
            </p>

            <div className={styles.channelGrid}>
              <Card className={styles.channelCard}>
                <h2 className={styles.channelTitle}>WhatsApp</h2>
                <p className={styles.channelBody}>
                  Canal direto para alinhamentos rápidos, dúvidas e continuidade de pedidos especiais.
                </p>
              </Card>

              <Card className={styles.channelCard}>
                <h2 className={styles.channelTitle}>Instagram</h2>
                <p className={styles.channelBody}>
                  Presença editorial e ponto de contato para colaborações, artistas e propostas externas.
                </p>
              </Card>
            </div>
          </div>

          <Card className={styles.formCard}>
            <p className={styles.formHeading}>SEND</p>
            <form className={styles.form}>
            <div className={styles.formGrid}>
              <Input label="Nome" placeholder="Seu nome" />
              <Input label="Email" placeholder="voce@email.com" />
            </div>
            <Textarea
              label="Mensagem"
              placeholder="Descreva sua intenção, urgência e contexto."
            />
          </form>
          </Card>
        </section>
      </div>
    </PageContainer>
  );
}
