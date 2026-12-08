import type { Metadata } from "next";
import LegalPage from "../legal/LegalPage";

export const metadata: Metadata = {
  title: "Terms and conditions | Greedy Adventures",
};

export default function TermsPage() {
  return (
    <LegalPage
      title="Greedy Adventures Terms and Conditions"
      intro="These terms and conditions apply when you use this website, create an Account and make a Booking with Greedy Adventures. They are written in plain language; please read them before you book."
      updated="November 2026"
    >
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

      <h2>II. Who You Are Booking With</h2>
      <h3>1. Greedy Adventures and the Operator</h3>
      <p>
        Greedy Adventures arranges Activities with the Operators who run them:
        the dropzones that fly the aircraft, the schools that train and certify,
        the instructors who fly the tandems. We are the Booking and the point of
        contact; the Activity itself is delivered by the Operator.
      </p>
      <p>
        The Operator&apos;s own safety rules, weight limits and medical
        requirements apply on the day, and they are final. Where we know them,
        they are written on the experience page.
      </p>

      <h2>III. Bookings and Payment</h2>
      <h3>2. Making a Booking</h3>
      <p>
        When you book on this website you send a Booking request for a date, a
        start time and the people coming. It is confirmed once we confirm it
        with the Operator, and you can see its status in My bookings.
      </p>
      <h3>3. Payment</h3>
      <p>
        Nothing is charged on this website and no card details are ever entered
        here. You pay as shown on your Booking, usually to the Operator directly
        on the day.
      </p>
      <p>
        Courses and trips with fixed dates may ask for a deposit to hold a
        place. If so, it is shown when you book and agreed in writing before
        anything is taken.
      </p>
      <h3>4. Prices and discount codes</h3>
      <p>
        Prices are shown in the currency they are quoted in, for example Thai
        baht for Thailand and Indian rupees for India, and are not converted.
        What you see is what the Operator charges.
      </p>
      <p>
        A discount code applies only to the Booking it was entered on.
      </p>

      <h2>IV. Your Account</h2>
      <h3>5. Keeping your Account safe</h3>
      <p>
        You need an Account to book, so we can show you your Bookings and reach
        you about them. Keep your sign-in details to yourself; anything booked
        from your Account is treated as booked by you.
      </p>
      <p>
        Give us accurate details for everyone on a Booking. You can ask us to
        close your Account at any time, as set out in our Privacy Policy.
      </p>

      <h2>V. Taking Part</h2>
      <h3>6. Requirements</h3>
      <ul>
        <li>
          You must be 18 or older to make a tandem skydive, and you must bring
          valid photo identification. Where an Activity accepts younger
          participants with a guardian present, the age limit is on the
          experience page.
        </li>
        <li>
          Tandem skydives carry a 100 kg weight limit. It is a limit of the
          harness and the canopy, not a judgement, and it cannot be waived.
        </li>
        <li>
          You must declare any heart condition, respiratory condition, recent
          surgery, pregnancy, or anything you take regular medication for.
        </li>
        <li>
          Nobody under the influence of alcohol or drugs will be permitted to
          take part. This is not negotiable and no refund is given in that
          situation.
        </li>
      </ul>
      <h3>7. Safety and the Operator&apos;s discretion</h3>
      <p>
        Every Activity depends on the weather and conditions. The instructor or
        pilot on the day has absolute discretion to delay, shorten or stop an
        Activity, and to decline a participant, on safety grounds.
      </p>
      <p>
        If that happens you are not being penalised, and our Cancellation Policy
        sets out exactly what you get back.
      </p>
      <h3>8. Photos and video</h3>
      <p>
        Photo and video packages are shot by the Operator. Where a package
        includes media, it is normally handed over the same day; if equipment
        fails and no usable footage exists, that portion of the price is
        refunded.
      </p>
      <p>
        We sometimes ask whether we can use a photograph of your jump on this
        website or on Instagram. We ask first, every time, and no is a complete
        answer with no effect on your Booking.
      </p>

      <h2>VI. Cancellations</h2>
      <p>
        What happens when the weather, you, we or the Operator change a Booking
        is set out in our Cancellation Policy, which forms part of these terms.
      </p>

      <h2>VII. Complaints and Liability</h2>
      <h3>9. Complaints</h3>
      <p>
        If something goes wrong, tell us through Contact us or Ask a question on
        your Booking, and we will take it up with the Operator on your behalf.
      </p>
      <h3>10. Liability</h3>
      <p>
        Adventure sports carry inherent risk that cannot be removed by any
        amount of training or equipment. You will be asked to sign the
        Operator&apos;s own waiver on the day, and you should read it. Nothing in
        these terms limits any right you have that cannot be limited by law.
      </p>
      <h3>11. Changes to these terms</h3>
      <p>
        If these terms change, the version in force for a Booking is the one
        published when you made it.
      </p>
    </LegalPage>
  );
}
