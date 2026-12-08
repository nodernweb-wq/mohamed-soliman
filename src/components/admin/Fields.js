"use client";
import { useState } from "react";
import { blank, SECTION_LABELS } from "@/lib/schema";
import MediaField from "./MediaField";
import BulkUpload from "./BulkUpload";

const inp =
  "w-full rounded-xl border border-line bg-white px-3.5 py-2.5 text-[14px] text-ink outline-none transition focus:border-clay/60";
const lbl = "mb-1.5 block text-[12px] font-bold text-ink/60";

export function Fields({ fields, value, path, ctx }) {
  return (
    <div className="grid gap-4">
      {fields
        .filter(
          (f) =>
            f.t !== "id" && (!f.showIf || value?.[f.showIf[0]] === f.showIf[1]),
        )
        .map((f) => (
          <Field
            key={f.k}
            f={f}
            value={value?.[f.k]}
            path={[...path, f.k]}
            ctx={ctx}
          />
        ))}
    </div>
  );
}

export function Field({ f, value, path, ctx }) {
  const set = (v) => ctx.set(path, v);
  if (f.t === "group")
    return (
      <fieldset className="rounded-2xl border border-line/80 p-4">
        <legend className="px-2 text-[13px] font-extrabold text-clay">
          {f.l}
        </legend>
        <Fields fields={f.fields} value={value} path={path} ctx={ctx} />
      </fieldset>
    );
  if (f.t === "array")
    return <ArrayField f={f} value={value || []} path={path} ctx={ctx} />;
  if (f.t === "sections")
    return <SectionsField value={value || []} set={set} />;
  if (f.t === "cat")
    f = {
      ...f,
      t: "select",
      options: [
        ["", "— بدون تصنيف —"],
        ...(ctx.content?.WORK?.filters || [])
          .filter((x) => x.id !== "all")
          .map((x) => [x.id, x.label || "(بدون اسم)"]),
      ],
    };
  if (f.t === "media")
    return <MediaField f={f} value={value || ""} path={path} ctx={ctx} />;
  let control;
  if (f.t === "area")
    control = (
      <textarea
        rows={3}
        value={value ?? ""}
        onChange={(e) => set(e.target.value)}
        dir="auto"
        className={inp}
      />
    );
  else if (f.t === "select")
    control = (
      <select
        value={value}
        onChange={(e) => set(e.target.value)}
        className={inp}
      >
        {f.options.map(([v, l]) => (
          <option key={v} value={v}>
            {l}
          </option>
        ))}
      </select>
    );
  else if (f.t === "number")
    control = (
      <input
        type="number"
        min={f.min}
        max={f.max}
        value={value ?? 0}
        onChange={(e) => set(Number(e.target.value))}
        className={inp}
      />
    );
  else if (f.t === "tags")
    control = (
      <input
        key={(value || []).join()}
        defaultValue={(value || []).join("، ")}
        onBlur={(e) =>
          set(
            e.target.value
              .split(/[,،]/)
              .map((x) => x.trim())
              .filter(Boolean),
          )
        }
        dir="auto"
        className={inp}
      />
    );
  else
    control = (
      <input
        type="text"
        value={value ?? ""}
        onChange={(e) => set(e.target.value)}
        dir={f.t === "url" || f.digits ? "ltr" : "auto"}
        className={inp}
      />
    );
  return (
    <label className="block">
      <span className={lbl}>{f.l}</span>
      {control}
    </label>
  );
}

function ArrayField({ f, value, path, ctx }) {
  const [open, setOpen] = useState(-1);
  const move = (i, d) => {
    const a = [...value],
      j = i + d;
    if (j < 0 || j >= a.length) return;
    [a[i], a[j]] = [a[j], a[i]];
    ctx.set(path, a);
    setOpen(j);
  };
  const del = (i) => {
    if (confirm("حذف العنصر ده؟")) {
      ctx.set(
        path,
        value.filter((_, x) => x !== i),
      );
      setOpen(-1);
    }
  };
  const add = () => {
    ctx.set(path, [...value, blank(f.fields)]);
    setOpen(value.length);
  };
  const btn =
    "grid h-8 w-8 place-items-center rounded-lg border border-line text-[13px] text-ink/60 transition hover:border-clay/50 hover:text-clay disabled:opacity-30";
  return (
    <div>
      <p className={lbl}>
        {f.l} <span className="text-clay">({value.length})</span>
      </p>
      <div className="grid gap-2.5">
        {value.map((it, i) => (
          <div
            key={it.id || i}
            className="rounded-2xl border border-line/80 bg-white"
          >
            <div className="flex items-center gap-2 p-2.5">
              <button
                type="button"
                onClick={() => setOpen(open === i ? -1 : i)}
                className="flex-1 truncate rounded-lg px-2 py-1.5 text-start text-[13.5px] font-bold"
              >
                {i + 1}. {String(it[f.titleKey] || "—").slice(0, 60)}
              </button>
              {!f.fixed && (
                <>
                  <button
                    type="button"
                    className={btn}
                    disabled={i === 0}
                    onClick={() => move(i, -1)}
                    aria-label="فوق"
                  >
                    ↑
                  </button>
                  <button
                    type="button"
                    className={btn}
                    disabled={i === value.length - 1}
                    onClick={() => move(i, 1)}
                    aria-label="تحت"
                  >
                    ↓
                  </button>
                  <button
                    type="button"
                    className={`${btn} hover:!border-wine/60 hover:!text-wine`}
                    onClick={() => del(i)}
                    aria-label="حذف"
                  >
                    ✕
                  </button>
                </>
              )}
              <button
                type="button"
                className={btn}
                onClick={() => setOpen(open === i ? -1 : i)}
                aria-label="فتح"
              >
                {open === i ? "−" : "+"}
              </button>
            </div>
            {open === i && (
              <div className="border-t border-line/80 p-3.5">
                <Fields
                  fields={f.fields}
                  value={it}
                  path={[...path, i]}
                  ctx={ctx}
                />
              </div>
            )}
          </div>
        ))}
      </div>
      {/* TEMP: delete-all button (works only). Remove this block when no longer needed. */}
      {/* {f.bulk === "work" && value.length > 0 && (
        <button
          type="button"
          onClick={() => {
            if (
              confirm(`هتحذف كل الأعمال (${value.length})؟ بعد الحفظ مش هترجع.`)
            ) {
              ctx.set(path, []);
              setOpen(-1);
            }
          }}
          className="mb-3 w-full rounded-xl border border-wine/50 bg-wine/10 py-2.5 text-[13px] font-bold text-wine transition hover:bg-wine/20"
        >
          حذف كل الأعمال ({value.length})
        </button>
      )} */}
      {f.bulk && (
        <BulkUpload f={f} value={value} path={path} ctx={ctx} mode={f.bulk} />
      )}
      {!f.fixed && value.length < (f.max || 1000) && (
        <button
          type="button"
          onClick={add}
          className="mt-3 w-full rounded-xl border border-dashed border-clay/40 py-2.5 text-[13px] font-bold text-clay transition hover:bg-clay/10"
        >
          + إضافة
        </button>
      )}
    </div>
  );
}

function SectionsField({ value, set }) {
  const move = (i, d) => {
    const a = [...value],
      j = i + d;
    if (j < 0 || j >= a.length) return;
    [a[i], a[j]] = [a[j], a[i]];
    set(a);
  };
  const toggle = (i) =>
    set(value.map((s, x) => (x === i ? { ...s, on: !s.on } : s)));
  const btn =
    "grid h-8 w-8 place-items-center rounded-lg border border-line text-[13px] text-ink/60 hover:border-clay/50 hover:text-clay disabled:opacity-30";
  return (
    <div className="grid gap-2">
      {value.map((s, i) => (
        <div
          key={s.id}
          className="flex items-center gap-2 rounded-xl border border-line/80 bg-white p-2.5"
        >
          <span
            className={`flex-1 px-2 text-[14px] font-bold ${s.on ? "" : "text-ink/60 line-through"}`}
          >
            {SECTION_LABELS[s.id]}
          </span>
          <button
            type="button"
            className={btn}
            disabled={i === 0}
            onClick={() => move(i, -1)}
            aria-label="فوق"
          >
            ↑
          </button>
          <button
            type="button"
            className={btn}
            disabled={i === value.length - 1}
            onClick={() => move(i, 1)}
            aria-label="تحت"
          >
            ↓
          </button>
          <button
            type="button"
            onClick={() => toggle(i)}
            className={`h-8 rounded-lg px-3 text-[12px] font-bold ${s.on ? "bg-brown text-cream" : "border border-line text-ink/60"}`}
          >
            {s.on ? "ظاهر" : "مخفي"}
          </button>
        </div>
      ))}
      <p className="text-[11.5px] text-ink/60">
        الهيدر والفوتر ثابتين. الأقسام المخفية متتحمّلش أصلا في الموقع.
      </p>
    </div>
  );
}
