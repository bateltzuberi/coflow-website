"use client";

import { useId, useState } from "react";

import type { Locale } from "@/lib/locale-path";
import type { Home3Copy } from "@/lib/home3-copy";
import { eur, freeSignupUrl, joinUrl, type PlanLine, type PublicPlans } from "@/lib/plans";
import { Rich } from "./rich";

/** Monthly or yearly. Also on the comparison page. */
export function CycleSwitch({ labels, legend, yearly, onChange }: { labels: PublicPlans["labels"]; legend: string; yearly: boolean; onChange: (yearly: boolean) => void }) {
  const name = useId();
  return (
    <fieldset className="co3-cy" role="radiogroup" aria-label={legend}>
      <label>
        <input type="radio" name={name} checked={!yearly} onChange={() => onChange(false)} />
        {labels.monthly}
      </label>
      <label>
        <input type="radio" name={name} checked={yearly} onChange={() => onChange(true)} />
        {labels.yearly} <i>{labels.twoMonthsFree}</i>
      </label>
    </fieldset>
  );
}

function Lines({ lines, locale }: { lines: PlanLine[]; locale: Locale }) {
  return (
    <ul>
      {lines.map((l) => (
        <li key={`${l.strong ?? ""}${l.text}`}>
          {l.strong && (
            <b>
              <Rich text={l.strong} locale={locale} />{" "}
            </b>
          )}
          <Rich text={l.text} locale={locale} />
          {l.strongAfter && <b> {l.strongAfter}</b>}
        </li>
      ))}
    </ul>
  );
}

export function PlansCards({ data, t, locale, compareHref }: { data: PublicPlans; t: Home3Copy["plans"]; locale: Locale; compareHref: string }) {
  const [yearly, setYearly] = useState(false);
  const { freePlan: free, plans, labels } = data;
  return (
    <>
      <CycleSwitch labels={labels} legend={t.cycle} yearly={yearly} onChange={setYearly} />
      <div className="co3-pgrid">
        <div className="co3-plan">
          <div className="co3-pl-head">
            <b lang="en">{free.name}</b>
          </div>
          <p className="co3-pl-desc">{free.headline}</p>
          <div className="co3-pl-price">
            <b>{eur(0)}</b>
            <span>{free.per}</span>
          </div>
          <a className="co3-pl-btn" href={freeSignupUrl(locale)}>
            {free.cta}
          </a>
          <p className="co3-pl-terms">{free.terms}</p>
          <Lines lines={free.lines} locale={locale} />
        </div>
        {plans.map((p) => (
          <div key={p.key} className={p.recommended ? "co3-plan co3-rec" : "co3-plan"}>
            <div className="co3-pl-head">
              <b lang="en">{p.name}</b>
              {p.recommended && <span>{labels.recommended}</span>}
            </div>
            <p className="co3-pl-desc">
              <Rich text={p.headline} locale={locale} />
            </p>
            <div className="co3-pl-price">
              <b>{eur(yearly ? p.yearlyEur : p.monthlyEur)}</b>
              <span>{yearly ? labels.perYear : labels.perMonth}</span>
            </div>
            <a className="co3-pl-btn" href={joinUrl(locale, p.key, yearly)}>
              <Rich text={p.cta} locale={locale} />
            </a>
            <p className="co3-pl-terms">{p.terms}</p>
            <Lines lines={p.topLines} locale={locale} />
            <p className="co3-pl-lab">
              <Rich text={p.listTitle} locale={locale} />
            </p>
            <Lines lines={p.lines} locale={locale} />
          </div>
        ))}
      </div>
      <p className="co3-more">
        <a href={yearly ? `${compareHref}?c=y` : compareHref}>{t.compare}</a>
      </p>
    </>
  );
}
