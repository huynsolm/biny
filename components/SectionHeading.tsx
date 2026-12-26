import styles from "./SectionHeading.module.css";

export default function SectionHeading({ id, title }: { id: string; title: string }) {
  return (
    <h2 id={id} className={styles.heading}>
      {title}
    </h2>
  );
}
