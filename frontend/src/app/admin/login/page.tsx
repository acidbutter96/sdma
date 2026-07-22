"use client";

import type { FormEvent } from "react";

import { useState } from "react";
import { useRouter } from "next/navigation";

import { AdminTextField } from "@/components/admin/AdminTextField/AdminTextField";
import { AdminFormLayout } from "@/components/admin/AdminFormLayout/AdminFormLayout";
import { Button } from "@/components/ui/Button/Button";
import { adminSessionStore } from "@/store/admin-session.store";

import styles from "../admin.module.scss";

export default function AdminLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    adminSessionStore.login(email);
    router.push("/admin");
  }

  return (
    <div className={styles.loginShell}>
      <div className={styles.loginCard}>
        <AdminFormLayout
          title="Mock admin login"
          description="Qualquer e-mail e senha criam uma sessão local mockada para validar UX administrativa."
          onSubmit={handleSubmit}
          actions={
            <div className={styles.actionRow}>
              <Button type="submit">Entrar</Button>
            </div>
          }
        >
          <AdminTextField
            label="E-mail"
            type="email"
            value={email}
            required
            onChange={(event) => setEmail(event.target.value)}
          />
          <AdminTextField
            label="Senha"
            type="password"
            value={password}
            required
            onChange={(event) => setPassword(event.target.value)}
          />
        </AdminFormLayout>
      </div>
    </div>
  );
}
