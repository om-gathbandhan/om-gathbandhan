import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { ROUTES } from "@/constants/routes";

import styles from "./not-found.module.css";

export const metadata = {
  title: "Page not found",
};

export default function NotFound() {
  return (
    <Container as="main" className={styles.main}>
      <p className={styles.eyebrow}>404</p>
      <h1 className={styles.title}>This page has been taken in.</h1>
      <p className={styles.body}>
        The page you were looking for is not here. Head back to the shop front,
        or reach us on WhatsApp and we will point you the right way.
      </p>
      <ButtonLink href={ROUTES.home} variant="dark">
        Back to home
      </ButtonLink>
    </Container>
  );
}
