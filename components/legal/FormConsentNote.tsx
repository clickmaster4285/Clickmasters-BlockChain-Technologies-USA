import Link from "next/link";

/** One-line privacy/terms note shown next to every enquiry form's submit button. */
export function FormConsentNote({ className = "" }: { className?: string }) {
  return (
    <p className={`text-xs leading-5 text-text-muted ${className}`}>
      By submitting, you agree to our{" "}
      <Link href="/privacy-policy" className="underline hover:text-amber-dim">
        Privacy Policy
      </Link>{" "}
      and{" "}
      <Link href="/terms" className="underline hover:text-amber-dim">
        Terms of Use
      </Link>
      .
    </p>
  );
}
