// אנימציית כניסה: פעם אחת, כשהאלמנט מופיע לראשונה על המסך.
// מקום זוגי נכנס מימין, אי-זוגי משמאל.
export const slideIn = (index: number) => ({
  initial: { opacity: 0, x: index % 2 === 0 ? 100 : -100 },
  whileInView: { opacity: 1, x: 0 },
  viewport: { once: true, amount: 0.2 },
  // השהיה מדורגת, כדי שאלמנטים באותה שורה לא ייכנסו יחד
  transition: { duration: 0.6, ease: [0.23, 1, 0.32, 1] as const, delay: (index % 3) * 0.06 },
})
