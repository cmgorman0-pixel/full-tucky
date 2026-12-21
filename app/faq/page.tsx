import Link from "next/link";
import { pageMeta } from "@/lib/share";
import { STORE_LINKS } from "@/lib/store";
import LegalPage from "@/components/LegalPage";
import { ORDERS_EMAIL, CONTACT_EMAIL, SITE_LOCATION } from "@/lib/site";
import {
  PROCESSING_TIME,
  SHIP_TO,
  RETURN_WINDOW_DAYS,
  SHIPPING_FLAT_LABEL,
  FREE_SHIPPING_MIN_LABEL,
} from "@/lib/commerce";

export const metadata = pageMeta({
  title: "FAQ",
  description:
    "Common questions about Full'Tucky sizing, shipping, returns, wholesale, and getting in touch.",
  path: "/faq",
});

export default function Faq() {
  return (
    <LegalPage
      title="Frequently Asked"
      active="/faq"
      eyebrow="Customer Care"
      showUpdated={false}
    >
      <h2>How do the hoodies fit?</h2>
      <p>
        Our lightweight outdoor hoodies are a unisex retail cut &mdash; not boxy, not slim. If you&apos;re
        between sizes or want more room to layer, size up. Still not sure? Email us
        and we&apos;ll tell you straight what we&apos;d order.
      </p>

      <h2>How do the hats fit?</h2>
      <p>
        Both hats have a snap closure in back, and one size fits most.
      </p>

      <h2>Is there a deal on hats?</h2>
      <p>
        Yes. Any two hats are $50 (they&apos;re $30 each). Add both to your cart in the{" "}
        <Link href={STORE_LINKS.hats}>shop</Link> and the price drops on its own.
      </p>

      <h2>How can I pay?</h2>
      <p>
        Checkout runs through Square: cards, Apple Pay, Google Pay, Cash App Pay, or Afterpay if
        you&apos;d rather split it into four payments.
      </p>

      <h2>What does shipping cost?</h2>
      <p>
        A flat {SHIPPING_FLAT_LABEL} to {SHIP_TO}, and free on orders of{" "}
        {FREE_SHIPPING_MIN_LABEL} or more.
      </p>

      <h2>How fast will I get it?</h2>
      <p>
        Orders leave within {PROCESSING_TIME}, then it&apos;s carrier time from{" "}
        {SITE_LOCATION}. You&apos;ll get tracking when it ships.
      </p>

      <h2>What if it doesn&apos;t fit?</h2>
      <p>
        You have {RETURN_WINDOW_DAYS} days from delivery to send back anything unworn and unwashed
        with the tags on. Fill out the form on the <Link href={STORE_LINKS.returns}>returns page</Link> and
        we&apos;ll email you a prepaid label. Exchanges ship free. For a refund, the label cost
        comes out of what you get back, unless the mistake was ours.
      </p>

      <h2>What is the gear made of?</h2>
      <p>
        Every piece is designed in {SITE_LOCATION}. If you want the fabric, care, or sourcing
        details on a specific piece, email{" "}
        <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a> and we&apos;ll tell you straight.
      </p>

      <h2>Do you sell wholesale or do bulk orders?</h2>
      <p>
        We&apos;re open to it &mdash; shops, teams, events, company orders. Email{" "}
        <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a> or use the{" "}
        <Link href="/contact">contact form</Link> and tell us what you have in mind.
      </p>

      <h2>Can I change or cancel an order?</h2>
      <p>
        If it hasn&apos;t shipped, yes &mdash; email{" "}
        <a href={`mailto:${ORDERS_EMAIL}`}>{ORDERS_EMAIL}</a> quickly and we&apos;ll catch it.
        Once it&apos;s moving, you&apos;ll need to return it instead.
      </p>

      <h2>Do you ship to Alaska, Hawaii, or outside the US?</h2>
      <p>Not yet. For now we ship to {SHIP_TO}.</p>

      <h2>How do I get a story in the Bluegrass Dispatch?</h2>
      <p>
        Send it to us. Where you fish, where your family camped, what your Full&apos;Tucky is &mdash; the{" "}
        <Link href="/bluegrass-dispatch">Dispatch</Link> runs stories from people who actually
        live here, and that includes you.
      </p>

      <h2>Still need something?</h2>
      <p>
        Email <a href={`mailto:${ORDERS_EMAIL}`}>{ORDERS_EMAIL}</a>
        {CONTACT_EMAIL !== ORDERS_EMAIL && (
          <>
            {" "}for anything order-related, or{" "}
            <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a> for everything else
          </>
        )}
        . A real person reads every one.
      </p>
    </LegalPage>
  );
}
