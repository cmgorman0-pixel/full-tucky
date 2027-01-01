import LegalPage from "@/components/LegalPage";
import { pageMeta } from "@/lib/share";
import { LEGAL_ENTITY, CONTACT_EMAIL, MAILING_ADDRESS } from "@/lib/site";

export const metadata = pageMeta({
  title: "Privacy Policy",
  description:
    "How Full ’Tucky handles the information you share through this website.",
  path: "/privacy",
});

export default function Privacy() {
  return (
    <LegalPage title="Privacy Policy" active="/privacy">
      <p>
        This policy explains what information {LEGAL_ENTITY} collects through this website and
        what we do with it. We&apos;ve kept it plain, and it describes how the site actually
        works today.
      </p>

      <h2>What we collect</h2>
      <p>
        Nothing on this site requires you to create an account. This is what you can choose to
        send us:
      </p>
      <ul>
        <li>
          <strong>Contact form:</strong> your name, email address, and message, plus a phone number
          and business name if you add them.
        </li>
        <li>
          <strong>What&apos;s Your Tucky?:</strong> your name, email address, town, story, and a
          photo if you add one. The question of the week asks for the same, without the photo.
        </li>
        <li>
          <strong>Email signup:</strong> your email address.
        </li>
      </ul>
      <p>
        Like most websites, our hosting provider automatically logs basic technical information
        such as IP addresses and browser type as part of serving and securing the site.
      </p>
      <p>
        We also count visits with Vercel Web Analytics, which comes from that same host: which
        pages are viewed, the site a visitor came from, and general details like country, browser,
        and type of device. It doesn&apos;t use cookies, and we see totals, not who you are.
      </p>
      <p>
        If you join the Bluegrass Dispatch, our community, we keep your email (to send your sign-in codes; it is
        never shown to anyone), the name, town, short bio and profile picture you choose to show, and
        what you post there, including photos. Photos are redrawn when you add them, which removes
        the hidden location details phones save in them. You can take down your own posts at any time,
        and you can ask us to delete your account.
      </p>

      <h2>What we don&apos;t collect</h2>
      <p>
        This site does not take payments. Our shop runs on Square, so what you enter when you
        place an order goes to Square, and we never see or store your card number. We
        don&apos;t run advertising trackers, and we don&apos;t sell or rent your information to
        anyone.
      </p>

      <h2>How we use it</h2>
      <p>
        We use what you send us to respond to your message and to follow up about your question,
        order, or inquiry. If you join the email list, we use your address to send you the
        Dispatch and news about our gear, and you can ask us to take you off at any time. We
        only share your story or photo on the site or social media if you checked the box that
        says we can, or told us yes when we asked.
      </p>

      <h2>Who we share it with</h2>
      <p>
        We share information only with the service providers that make this site run &mdash; for
        example, our website host, the service that delivers form messages to our inbox, and
        Square for orders &mdash; and only as needed to operate it. We may also disclose
        information where the law requires it.
      </p>

      <h2>Cookies</h2>
      <p>
        This site does not use advertising or analytics cookies. Any cookies present are those
        strictly necessary for the site to function, such as the one that keeps you signed in to
        the Bluegrass Dispatch.
      </p>

      <h2>How long we keep it</h2>
      <p>
        We keep contact messages only as long as we need them to respond and maintain our
        business records. We keep your email address on our list until you ask us to remove it.
      </p>

      <h2>Your choices</h2>
      <p>
        You can ask us what information we hold about you, ask us to correct it, or ask us to
        delete it. Contact us using the details below and we&apos;ll take care of it.
      </p>

      <h2>Children</h2>
      <p>
        This site isn&apos;t directed at children under 13, and we don&apos;t knowingly collect
        information from them.
      </p>

      <h2>Changes to this policy</h2>
      <p>
        If we change how we handle information, we&apos;ll update this page and the &ldquo;last
        updated&rdquo; date above.
      </p>

      <h2>Contact</h2>
      <p>
        Questions about your privacy? Reach us at {CONTACT_EMAIL}
        {MAILING_ADDRESS ? ` or ${MAILING_ADDRESS}` : ""}.
      </p>
    </LegalPage>
  );
}
