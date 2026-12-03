"use client";

import { useState, type FormEvent } from "react";
import { ArrowRight, CalendarClock, Check, FileText, Loader2, MailCheck, Phone } from "lucide-react";
import { Button, Checkbox, Eyebrow, Heading, Input, Textarea } from "@/components/brand";
import { LP_DATA } from "@/lib/lp-data";
import { submitLead } from "@/lib/form-submit";

export function FplynForm() {
  const [done, setDone] = useState(false);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");

  async function submit(e: FormEvent) {
    e.preventDefault();
    setError("");
    setSending(true);

    const fd = new FormData(e.currentTarget as HTMLFormElement);

    try {
      await submitLead({
        form: "poptavka-f-plyny",
        formType: "poptavka",
        topic: "Voltimo.cz - Poptávka F-plyny",
        name: fd.get("name") as string,
        phone: fd.get("phone") as string,
        email: (fd.get("email") as string) || undefined,
        note: (fd.get("note") as string) || undefined,
        gdpr: true,
        url: window.location.href,
      });
      setDone(true);
    } catch {
      setError("Odeslání se nezdařilo. Zkuste to prosím znovu nebo zavolejte.");
    } finally {
      setSending(false);
    }
  }

  return (
    <section className="vlt-section vlt-section--subtle" id="poptavka">
      <div className="lp-wrap">
        <div className="lp-reg">
          <div className="lp-reg__form">
            {done ? (
              <div className="lp-done">
                <span className="lp-done__ic"><Check size={26} /></span>
                <h3>Máme to. Ozveme se a pošleme přihlášku.</h3>
                <p>
                  Přihlášku ke zkoušce vám pošleme e-mailem i s nejbližším termínem.
                  Žádné čekání na telefon, žádný tlak.
                </p>
              </div>
            ) : (
              <>
                <div className="lp-head" style={{ marginBottom: 22 }}>
                  <Eyebrow>Nezávazná registrace</Eyebrow>
                  <Heading level={3}>Registrace na kurz F-plyny A1</Heading>
                  <p className="lp-head__sub">
                    Vyplníte během 2 minut. Ozveme se vám a pošleme přihlášku ke zkoušce
                    e-mailem. Nebo zavolejte na {LP_DATA.phone}.
                  </p>
                </div>
                <form className="lp-form" onSubmit={submit}>
                  <div className="lp-form__row">
                    <Input label="Jméno a příjmení" required placeholder="Jan Novák" name="name" />
                    <Input label="Telefon" required type="tel" placeholder="+420 ..." name="phone" />
                  </div>
                  <Input label="E-mail" required type="email" placeholder="jan@email.cz" name="email" />
                  <Textarea
                    label="Kolik let děláte chlazení nebo klimatizace? (nepovinné)"
                    rows={3}
                    placeholder="Např. 6 let montáže klimatizací a servisu tepelných čerpadel."
                    name="note"
                  />
                  <Checkbox
                    required
                    label="Souhlasím se zpracováním osobních údajů za účelem kontaktu ohledně kurzu."
                  />
                  {error && <p className="lp-form__error">{error}</p>}
                  <Button type="submit" variant="cta" size="lg" block icon={sending ? <Loader2 className="animate-spin" /> : <ArrowRight />} disabled={sending}>
                    {sending ? "Odesílám…" : "Zaregistrovat se nezávazně"}
                  </Button>
                  <p className="lp-form__fine">
                    Bez závazků a bez platby předem. Přihlášku ke zkoušce dostanete e-mailem.
                  </p>
                </form>
              </>
            )}
          </div>

          <div className="lp-reg__aside">
            <ul className="lp-reassure">
              <li>
                <span className="lp-reassure__ic"><FileText size={20} /></span>
                <div>
                  <strong>Přihlášku pošleme e-mailem</strong>
                  <span>Po registraci se vám ozveme a přihlášku ke zkoušce vyplníte z e-mailu.</span>
                </div>
              </li>
              <li>
                <span className="lp-reassure__ic"><CalendarClock size={20} /></span>
                <div>
                  <strong>Termíny průběžně</strong>
                  <span>Ozveme se s nejbližším vhodným během v Přešticích.</span>
                </div>
              </li>
              <li>
                <span className="lp-reassure__ic"><MailCheck size={20} /></span>
                <div>
                  <strong>Vše vyřídíte online</strong>
                  <span>Termín i detaily po e-mailu. Telefon jen když sami chcete.</span>
                </div>
              </li>
            </ul>
            <div className="lp-reg__call">
              <small>Radši osobně?</small>
              <a href={LP_DATA.phoneHref}><Phone size={18} />{LP_DATA.phone}</a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
