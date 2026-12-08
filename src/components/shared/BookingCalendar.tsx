import Script from "next/script";

const CALENDAR_ID = "E5QGjhZsdS6CSxyRQ2sW";

/**
 * LeadConnector "Discovery Call" booking calendar.
 * `form_embed.js` auto-resizes the iframe to fit the booking widget.
 */
export function BookingCalendar() {
  return (
    <>
      <iframe
        src={`https://api.leadconnectorhq.com/widget/booking/${CALENDAR_ID}`}
        id={`${CALENDAR_ID}_1796701420063`}
        title="Book a Discovery Call with RankCanyon"
        allow="payment"
        scrolling="no"
        className="block min-h-[720px] w-full overflow-hidden border-0"
      />
      <Script src="https://link.msgsndr.com/js/form_embed.js" strategy="afterInteractive" />
    </>
  );
}
