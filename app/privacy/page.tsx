import type { Metadata } from "next";
import LegalPage from "../legal/LegalPage";

export const metadata: Metadata = {
  title: "Privacy policy | Greedy Adventures",
};

export default function PrivacyPage() {
  return (
    <LegalPage
      title="Greedy Adventures Privacy Policy"
      intro="Protecting your Personal Data matters to us. This privacy policy explains what Greedy Adventures collects when you use this website, create an Account, make a Booking or ask us to call you back; why we collect it; who else can see it; and the rights you have over it."
      updated="November 2026"
    >
      <p>
        The short version: we collect what you give us to arrange your Activity
        and to run your Account. We do not sell it, we do not share it for
        marketing. We use PostHog to understand website traffic and the booking
        journey. With your consent, it uses analytics cookies and records
        interactions with form inputs masked; private account and booking
        details are excluded.
      </p>

      <h2>I. Terms</h2>
      <p>The following terms are used on this page:</p>
      <ul>
        <li>
          “<strong>Activity</strong>” refers to the skydives, courses and other
          adventure experiences offered on this website.
        </li>
        <li>
          “<strong>Operator</strong>” means the dropzone, school or instructor
          that runs an Activity on the day.
        </li>
        <li>
          “<strong>Booking</strong>” means a request made on this website for an
          Activity on a date and start time, for the people named in it.
        </li>
        <li>
          “<strong>Account</strong>” means the customer account you create on
          this website with your email address or with Google.
        </li>
        <li>
          “<strong>Personal Data</strong>” means any information that identifies
          you, or could be used to identify you.
        </li>
      </ul>

      <h2>II. Who Is Responsible and How to Contact Us</h2>
      <p>
        Greedy Adventures is responsible for the Personal Data collected on this
        website. For anything about your data, whether a question, a correction
        or a deletion request, use Contact us on any page of this website. A
        real person reads it.
      </p>

      <h2>III. Data We Collect and Why</h2>
      <h3>1. Using this website</h3>
      <p>
        When you visit, the services that host this website keep standard server
        logs, including your IP address, the pages requested and the time, to
        deliver the pages and keep the website secure.
      </p>
      <p>
        Flags and some icons are loaded from the jsDelivr content network, which
        sees your IP address when it sends them. We do not use Google Analytics
        or advertising pixels.
      </p>

      <h3>2. Your Account</h3>
      <p>
        When you create an Account with your email address, we collect your
        name, your email address and a password, which is stored only in
        scrambled (hashed) form. We send an email to confirm your address.
      </p>
      <p>
        If you sign in with Google instead, Google sends us your name, email
        address and profile picture, and there is no password. Google knows that
        you signed in to this website.
      </p>

      <h3>3. Making a Booking</h3>
      <p>When you make a Booking we collect:</p>
      <ul>
        <li>
          your name and phone number, which are saved to your Account for next
          time;
        </li>
        <li>
          the date, start time, packages, add-ons and any discount code you
          choose;
        </li>
        <li>
          for each person coming, the details the Operator needs on the day,
          usually name, height and weight, and any medical information you
          declare;
        </li>
        <li>
          the answers to any questions the Activity asks, such as a pickup
          location.
        </li>
      </ul>
      <p>
        We use these to arrange your Activity, show it to you in My bookings,
        and tell you if anything about it changes.
      </p>

      <h3>4. ID and passport photos</h3>
      <p>
        Some Activities ask for a photo of each person&apos;s ID or passport.
        These files are stored privately: they are not published anywhere, and
        only you, our team and, where they need it, the Operator can see them.
      </p>

      <h3>5. Call-back requests</h3>
      <p>
        When you ask us to call you back we collect your name, phone number,
        email address, the Activity you are interested in and your question, and
        use them only to get back to you.
      </p>

      <h3>6. Payments</h3>
      <p>
        Nothing is paid on this website. We do not ask for and never store card
        details.
      </p>

      <h3>7. Cookies</h3>
      <p>
        This website sets the cookies that keep you signed in. We use PostHog to
        understand website traffic and the booking journey. With your consent,
        it uses analytics cookies and records interactions with form inputs
        masked; private account and booking details are excluded. If you block
        cookies you can still browse, but you will not be able to sign in or
        book.
      </p>

      <h2>IV. Sharing Your Data</h2>
      <h3>8. Operators</h3>
      <p>
        We pass to the Operator running your Activity only what they need to run
        it safely and to have you on the manifest. Medical information is given
        to that Operator and to nobody else.
      </p>

      <h3>9. Service providers</h3>
      <p>
        The services that host this website and our booking system, and the
        service that sends Account emails, process your data on our behalf and
        only to provide those services.
      </p>
      <p>
        We use PostHog to understand website traffic and the booking journey.
        With your consent, it uses analytics cookies and records interactions
        with form inputs masked; private account and booking details are
        excluded.
      </p>
      <p>
        That is the complete list. We do not sell your Personal Data or share it
        with anyone for their own marketing.
      </p>

      <h2>V. How Long We Keep Your Data</h2>
      <h3>10. Retention</h3>
      <p>
        Bookings and booking correspondence, including call-back requests, are
        kept for 24 months after the Activity, because questions about a jump, a
        certification or an insurance claim tend to arrive long after the day
        itself.
      </p>
      <p>
        Your Account is kept until you ask us to delete it. ID photos are
        deleted with the Booking they belong to. Medical declarations given to
        the Operator are kept by the Operator under their own retention rules.
      </p>

      <h2>VI. Your Rights</h2>
      <h3>11. Access, correction and deletion</h3>
      <p>
        You can ask us what Personal Data we hold about you, ask for it to be
        corrected, or ask for it and your Account to be deleted. Use Contact us
        and we will act on it within 30 days.
      </p>
      <p>
        Deletion is straightforward, with one exception: where we are required
        to keep a record for insurance or safety reasons, we will say so and
        tell you when it can be removed.
      </p>

      <h3>12. Children</h3>
      <p>
        Some Activities accept participants under 18 with a guardian. In those
        cases we deal with the guardian, and the details we collect about a
        minor are limited to what the Operator needs for safety on the day.
      </p>

      <h3>13. Changes to this privacy policy</h3>
      <p>
        The current version of this privacy policy is always available on this
        page. If it changes in a way that affects your Account, we will tell you.
      </p>
    </LegalPage>
  );
}
