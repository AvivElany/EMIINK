// אנימציית כניסה: פעם אחת, כשהאלמנט מופיע לראשונה על המסך.
// מקום זוגי נכנס מימין, אי-זוגי משמאל.
export const slideIn = (index: number) => ({
  initial: { opacity: 0, x: index % 2 === 0 ? 100 : -100 },
  whileInView: { opacity: 1, x: 0 },
  viewport: { once: true },
  transition: { duration: 0.6, ease: 'easeOut' as const },
})
