import type { Metadata } from "next";
import LegalPage from "../legal/LegalPage";

export const metadata: Metadata = {
  title: "Cancellation policy | Greedy Adventures",
};

export default function CancellationsPage() {
  return (
    <LegalPage
      title="Greedy Adventures Cancellation Policy"
      intro="Weather, changes of plan, and what happens to your money. This policy forms part of our Terms and Conditions."
      updated="November 2026"
    >
      <p>
        The short version: if the weather stops you jumping, you do not lose
        your money. If you cancel, what happens depends on how much notice you
        give. If you do not turn up, the slot is gone.
      </p>

      <h2>I. Weather and Safety</h2>
      <h3>1. If the weather stops the Activity</h3>
      <p>
        Activities run only in safe conditions, and the person on the ground
        decides what is safe. If your load or Activity is held for weather you
        can:
      </p>
      <ul>
        <li>wait for the next window the same day, at no cost;</li>
        <li>move to any other date, at no cost; or</li>
        <li>take a full refund of anything you have paid.</li>
      </ul>
      <p>
        There is no charge and no admin fee for a weather move. It is the most
        common reason an Activity does not run and it is nobody&apos;s fault.
      </p>
      <h3>2. If the Activity is stopped part-way</h3>
      <p>
        If an aircraft turns back or an Activity is stopped after you have
        started, the Operator will either re-run it when conditions allow or
        refund the part you did not receive.
      </p>
      <p>
        On a multi-jump or multi-day package, days already completed are not
        refunded; the days you did not get are.
      </p>

      <h2>II. If You Cancel</h2>
      <h3>3. Single-day Activities</h3>
      <p>
        For a tandem jump or another single-day Activity, cancel with more than
        48 hours&apos; notice and there is nothing to pay. Inside 48 hours the
        Operator may have committed an instructor and a seat to you, so a charge
        may apply; we will tell you what it is before you confirm anything.
      </p>
      <h3>4. Courses</h3>
      <p>
        Cancel more than 7 days before the start date and any deposit is
        refunded in full. Inside 7 days the deposit may be held against the
        instructor time already reserved.
      </p>
      <p>
        Once a course has started it is not refundable, because the instructor
        is committed for its whole length, but it can usually be paused and
        resumed within the same season.
      </p>
      <h3>5. Multi-day trips and camps</h3>
      <p>
        These have fixed departure dates, with flights and accommodation booked
        against them, so the terms are stricter. They are shown on each
        trip&apos;s page and they are the terms that apply.
      </p>
      <h3>6. How to cancel</h3>
      <p>
        Use Ask a question on the Booking in My bookings, or Contact us. A
        cancellation is effective when we acknowledge it, not when it is sent.
      </p>
      <h3>7. If you do not turn up</h3>
      <p>
        A no-show is treated as a same-day cancellation and the slot is not
        refunded. If something has genuinely gone wrong on the way, tell us as
        early as you can: we would much rather move you than lose you.
      </p>

      <h2>III. If We or the Operator Cancel</h2>
      <p>
        If we cancel for any reason other than weather or safety, such as a
        schedule change, an aircraft out of service or a course that does not
        fill, you choose between a full refund and an alternative date. Where
        the alternative costs more, we cover the difference.
      </p>
      <p>
        We will never quietly move you onto a different package. Any change is
        offered, not applied.
      </p>

      <h2>IV. Refunds</h2>
      <h3>8. How refunds are paid</h3>
      <p>
        Because payment is usually taken by the Operator on the day, most
        cancellations involve nothing to refund: there is simply nothing to pay.
      </p>
      <p>
        Where a deposit has been paid, it is returned by the same method it was
        sent, normally within 7 working days of the cancellation being confirmed.
        Any bank or transfer fee charged by your own bank is outside our control.
      </p>
      <h3>9. Travel insurance</h3>
      <p>
        We strongly recommend insurance that explicitly covers the Activity you
        are booking. Many standard travel policies exclude skydiving and
        freefall, and a policy that excludes the thing you came to do is not
        cover.
      </p>
      <p>
        This policy governs what we and the Operator refund. It cannot cover
        your flights, your accommodation or your time.
      </p>
    </LegalPage>
  );
}
