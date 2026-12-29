"use client";

import { useEffect, useId, useState, useSyncExternalStore } from "react";

import type { Locale } from "@/lib/locale-path";
import type { Home3Copy } from "@/lib/home3-copy";
import { eur, freeSignupUrl, joinUrl, type PublicPlans } from "@/lib/plans";
import { EMAILS, PLANS_TABLE, TABLE_COPY, YEAR_MONTHS, type Cell } from "@/lib/plans-table";
import { CycleSwitch } from "./plans-cards";
import { Rich } from "./rich";

// The comparison page's table. On a phone it shows one plan at a time, and the
// emails slider moves from the table's corner to above it.
const PHONE = "(max-width:860px)";
const onPhoneChange = (cb: () => void) => {
  const mq = window.matchMedia(PHONE);
  mq.addEventListener("change", cb);
  return () => mq.removeEventListener("change", cb);
};
const usePhone = () => useSyncExternalStore(onPhoneChange, () => window.matchMedia(PHONE).matches, () => false);

const num = (v: number) => v.toLocaleString("en-US");
/** The slider's last stop means "more than the most we sell by ourselves". */
const OVER = (EMAILS.max - EMAILS.included) / EMAILS.step + 1;

export function PlansTable({ data, t, locale, startYearly }: { data: PublicPlans; t: Home3Copy["plans"]; locale: Locale; startYearly: boolean }) {
  const c = TABLE_COPY[locale];
  const { labels, freePlan, plans } = data;
  const phone = usePhone();
  const id = useId();
  const [yearly, setYearly] = useState(startYearly);
  const [extra, setExtra] = useState(0);
  const [shown, setShown] = useState(2);
  const [note, setNote] = useState<string | null>(null);

  useEffect(() => {
    if (!note) return;
    const away = (e: MouseEvent) => {
      if (!(e.target as Element).closest?.(".co3-nt,.co3-nb")) setNote(null);
    };
    const esc = (e: KeyboardEvent) => {
      if (e.key === "Escape") setNote(null);
    };
    document.addEventListener("click", away);
    document.addEventListener("keydown", esc);
    return () => {
      document.removeEventListener("click", away);
      document.removeEventListener("keydown", esc);
    };
  }, [note]);

  const over = extra >= OVER;
  const amount = over ? c.over : num(EMAILS.included + extra * EMAILS.step);
  const names = [freePlan.name, ...plans.map((p) => p.name)];

  const slider = (
    <div className="co3-vol">
      <label htmlFor={`${id}r`}>{c.emailsQ}</label>
      <input id={`${id}r`} type="range" min={0} max={OVER} value={extra} aria-valuetext={`${amount} ${c.emails}`} onChange={(e) => setExtra(Number(e.target.value))} />
      <b>
        {amount} {c.emails}
      </b>
    </div>
  );

  const cell = (v: Cell, row: string, plan: number) => {
    if (row === "emails" && plan > 0) return amount;
    if (v === true) return <span className="co3-yes" role="img" aria-label={c.yes}>✓</span>;
    if (v === false) return <span className="co3-no" role="img" aria-label={c.no}>–</span>;
    if (v === "unlimited") return c.unlimited;
    if (v === "zero") return "0%";
    if (v === "assistant") return c.assistant;
    if (v === "addon")
      return (
        <>
          {c.addon}
          <span className="co3-ap">{c.addonPrice}</span>
        </>
      );
    return typeof v === "number" ? num(v) : v;
  };

  return (
    <>
      <CycleSwitch labels={labels} legend={t.cycle} yearly={yearly} onChange={setYearly} />
      {phone && slider}
      <fieldset className="co3-tabs" role="radiogroup" aria-label={c.pick}>
        {names.map((n, i) => (
          <label key={n} lang="en">
            <input type="radio" name={`${id}p`} checked={shown === i} onChange={() => setShown(i)} />
            {n}
          </label>
        ))}
      </fieldset>
      <table className="co3-ptab" data-p={shown}>
        <thead>
          <tr>
            <td className="co3-cor" hidden={phone}>{!phone && slider}</td>
            <th scope="col" className="co3-p0" colSpan={phone ? 2 : 1}>
              <div className="co3-hdc">
                <span className="co3-ptag" />
                <b lang="en">{freePlan.name}</b>
                <span className="co3-hp">
                  <b>{eur(0)}</b> {freePlan.per}
                </span>
                <a className="co3-hb" href={freeSignupUrl(locale)}>
                  {freePlan.cta}
                </a>
              </div>
            </th>
            {plans.map((p, i) => (
              <th key={p.key} scope="col" className={`co3-p${i + 1}`} colSpan={phone ? 2 : 1}>
                <div className="co3-hdc">
                  <span className="co3-ptag">{p.recommended ? labels.recommended : null}</span>
                  <b lang="en">{p.name}</b>
                  <span className="co3-hp">
                    {over ? (
                      c.quote
                    ) : (
                      <>
                        <b>{eur((yearly ? p.yearlyEur : p.monthlyEur) + extra * EMAILS.stepEur * (yearly ? YEAR_MONTHS : 1))}</b> {yearly ? labels.perYear : labels.perMonth}
                      </>
                    )}
                  </span>
                  <a className={p.recommended ? "co3-hb co3-r" : "co3-hb"} href={joinUrl(locale, p.key, yearly)} aria-label={p.cta}>
                    {c.choose}
                  </a>
                </div>
              </th>
            ))}
          </tr>
        </thead>
        {PLANS_TABLE.map((g) => (
          <tbody key={g.key}>
            <tr className="co3-g">
              <th colSpan={5} scope="colgroup">
                <Rich text={c.groups[g.key]} locale={locale} />
              </th>
            </tr>
            {g.rows.map((r) => {
              const words: { label: string; note?: string } = c.rows[r.key];
              const open = note === r.key;
              return (
                <tr key={r.key} className={r.lead ? "co3-key" : undefined}>
                  <th scope="row">
                    <Rich text={words.label} locale={locale} />
                    {words.note && (
                      <>
                        {" "}
                        <button type="button" className="co3-nb" aria-label={c.explain} aria-expanded={open} onClick={() => setNote(open ? null : r.key)}>
                          !
                        </button>
                        {open && (
                          <span className="co3-nt">
                            <Rich text={words.note} locale={locale} />
                          </span>
                        )}
                      </>
                    )}
                  </th>
                  {r.cells.map((v, i) => (
                    <td key={i} className={`co3-p${i}`}>
                      {cell(v, r.key, i)}
                    </td>
                  ))}
                </tr>
              );
            })}
          </tbody>
        ))}
      </table>
      <div className="co3-adds">
        <h2>{c.addsTitle}</h2>
        <ul>
          {c.adds.map(([what, price]) => (
            <li key={what}>
              <b>
                <Rich text={what} locale={locale} />
              </b>
              <span>{price}</span>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}
