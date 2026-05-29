export default function Disclaimer({ className = "" }: { className?: string }) {
  return (
    <p className={`font-ui text-[12px] leading-relaxed text-inkSoft/80 ${className}`}>
      NeuroOS is a wellness companion, not a medical device. It does not diagnose,
      measure, or treat any condition. Reflections here are gentle prompts for
      self-noticing — not clinical assessments. If you&apos;re in distress, the
      &ldquo;Talk to a person now&rdquo; button connects you to trained human support.
    </p>
  );
}
