const ON = "bg-[#123A2A] text-[#7FE0B0]";
const FEED = [
  { time: "11:02pm", title: "New WhatsApp enquiry", detail: "Asks for prices and a Saturday slot.", chip: "Received", cls: "bg-white/10 text-mist" },
  { time: "11:02pm", title: "Answered instantly", detail: "Your approved price list sent in seconds.", chip: "Replied", cls: ON },
  { time: "11:05pm", title: "Booked into a free slot", detail: "Saturday 10:30am, confirmed on WhatsApp.", chip: "Booked", cls: ON },
  { time: "Fri 6pm", title: "Reminder sent", detail: "The customer can confirm, reschedule or cancel in one tap.", chip: "Scheduled", cls: "bg-[#3A2F0A] text-gold" },
  { time: "8:00am", title: "Morning summary for you", detail: "Overnight: 7 enquiries, 4 booked, none missed.", chip: "Sent", cls: ON },
];

export default function LiveFeed() {
  return (
    <div className="glass-dark relative min-w-0 flex-[1_1_420px] rounded-[24px] p-5 sm:p-7" aria-label="Example of what happens overnight when a customer messages a business we have automated">
      <div className="mb-5 flex items-center justify-between">
        <span className="text-[15px] font-bold text-white">Example: your front desk overnight</span>
        <span className="flex items-center gap-2 text-[13px] font-semibold text-[#7FE0B0]">
          <span className="pulse h-2 w-2 rounded-full bg-[#3DD68C]" aria-hidden="true" />Running on its own
        </span>
      </div>
      <ul>
        {FEED.map((f, i) => (
          <li key={i} className="feed-item flex items-start gap-3.5 border-t border-white/10 py-3.5" style={{ animationDelay: `${i * 0.25}s` }}>
            <span className="w-12 shrink-0 pt-0.5 text-[12.5px] font-semibold text-[#8FA6CC] sm:w-14 sm:text-[13px]">{f.time}</span>
            <div className="min-w-0 flex-1">
              <p className="text-[15px] font-semibold text-white">{f.title}</p>
              <p className="mt-1 text-[13.5px] leading-normal text-[#A9BBDA]">{f.detail}</p>
              <span className={`chip mt-2 sm:hidden ${f.cls}`}>{f.chip}</span>
            </div>
            <span className={`chip hidden shrink-0 sm:inline-flex ${f.cls}`}>{f.chip}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
