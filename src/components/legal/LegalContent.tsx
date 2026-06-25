import DatareporterEmbed from "@/components/legal/DatareporterEmbed";
import styles from "./LegalContent.module.css";

type LegalContentProps = {
  containerId: string;
  fallbackSrc: string;
  fallbackTitle: string;
  noscriptTitle: string;
};

export default function LegalContent({
  containerId,
  fallbackSrc,
  fallbackTitle,
  noscriptTitle,
}: LegalContentProps) {
  return (
    <section className={styles.wrapper}>
      <DatareporterEmbed
        containerId={containerId}
        className={styles.content}
        fallbackTitle={fallbackTitle}
        fallbackSrc={fallbackSrc}
      />
      <noscript>
        <iframe
          title={noscriptTitle}
          width="100%"
          frameBorder="0"
          style={{ minHeight: "70vh", border: 0 }}
          src={fallbackSrc}
        />
      </noscript>
    </section>
  );
}
