import { changePassword, saveAvailability, saveContact, saveStats } from "@/app/admin/actions";
import { ActionForm } from "@/components/admin/bits";
import { getSettings } from "@/lib/data";
import { requireAdmin } from "@/lib/supabase-server";

export const metadata = { title: "Settings" };

const DAYS = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

export default async function Settings() {
  await requireAdmin();
  const { stats, contact, availability } = await getSettings();
  const block = (d: number) => availability.blocks.find((b) => b.day === d);

  return (
    <>
      <header>
        <h1 className="text-[26px] font-extrabold text-navy">Settings</h1>
        <p className="mt-1 text-sm text-subtle">Site details, booking hours and your password.</p>
      </header>

      <div className="mt-6 grid gap-4 xl:grid-cols-2">
        <section className="card p-5.5">
          <h2 className="font-extrabold text-navy">Numbers on the home page</h2>
          <p className="mt-1 text-sm text-muted">Only real numbers you can stand behind.</p>
          <ActionForm action={saveStats} className="mt-4">
            <div className="grid gap-3">
              {[0, 1, 2, 3].map((i) => (
                <div key={i} className="grid grid-cols-[110px_minmax(0,1fr)] gap-3">
                  <label className="field-label">Number<input name={`value_${i}`} defaultValue={stats[i]?.value ?? ""} className="field" /></label>
                  <label className="field-label">Label<input name={`label_${i}`} defaultValue={stats[i]?.label ?? ""} className="field" /></label>
                </div>
              ))}
            </div>
          </ActionForm>
        </section>

        <section className="card p-5.5">
          <h2 className="font-extrabold text-navy">Contact details</h2>
          <ActionForm action={saveContact} className="mt-4 flex flex-col gap-3">
            <label className="field-label">Public email<input name="email" type="email" defaultValue={contact.email} className="field" /></label>
            <label className="field-label">WhatsApp link<input name="whatsapp" type="url" defaultValue={contact.whatsapp} className="field" /></label>
            <label className="field-label">LinkedIn page<input name="linkedin" type="url" defaultValue={contact.linkedin} className="field" /></label>
            <label className="field-label">Send new lead alerts to<input name="alerts_email" type="email" defaultValue={contact.alerts_email} className="field" /></label>
          </ActionForm>
        </section>

        <section id="availability" className="card scroll-mt-6 p-5.5">
          <h2 className="font-extrabold text-navy">Review call hours (Qatar time)</h2>
          <p className="mt-1 text-sm text-muted">Visitors can book any 30-minute slot inside these hours. Busy times on the edith@ancedhubdigital.com calendar are blocked automatically, so add your engaged hours there. The WhatsApp bot and the Google booking link follow the same calendar.</p>
          <ActionForm action={saveAvailability} className="mt-4">
            <div className="grid grid-cols-2 gap-3">
              <label className="field-label">First call from<input name="day_start" type="time" step={1800} defaultValue={availability.day_start} className="field" /></label>
              <label className="field-label">Last call ends by<input name="day_end" type="time" step={1800} defaultValue={availability.day_end} className="field" /></label>
            </div>
            <p className="mt-4 text-sm font-bold text-navy">Extra website-only blocks (usually left blank)</p>
            <div className="mt-2 grid gap-2">
              {DAYS.map((d, i) => (
                <div key={d} className="grid grid-cols-[100px_minmax(0,1fr)_minmax(0,1fr)] items-center gap-2 text-sm">
                  <span className="font-semibold">{d}</span>
                  <label><span className="sr-only">{d} unavailable from</span><input name={`from_${i}`} type="time" step={1800} defaultValue={block(i)?.from ?? ""} className="field !py-2" /></label>
                  <label><span className="sr-only">{d} unavailable until</span><input name={`to_${i}`} type="time" step={1800} defaultValue={block(i)?.to ?? ""} className="field !py-2" /></label>
                </div>
              ))}
            </div>
          </ActionForm>
        </section>

        <section className="card p-5.5">
          <h2 className="font-extrabold text-navy">Change your password</h2>
          <ActionForm action={changePassword} submit="Change password" className="mt-4 flex flex-col gap-3">
            <label className="field-label">New password<input name="password" type="password" minLength={12} required autoComplete="new-password" className="field" /></label>
            <label className="field-label">Repeat new password<input name="confirm" type="password" minLength={12} required autoComplete="new-password" className="field" /></label>
          </ActionForm>
        </section>
      </div>
    </>
  );
}
