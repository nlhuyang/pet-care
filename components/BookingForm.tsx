"use client";

import { Send } from "lucide-react";
import { FormEvent, useEffect, useRef, useState } from "react";

const inputClass =
  "min-h-[46px] w-full rounded-lg border border-[var(--line)] bg-[#fffdf8] px-3 py-[11px] font-[inherit] text-[var(--ink)] outline-none transition focus:border-[var(--brand)] focus:shadow-[0_0_0_4px_rgba(45,125,114,0.14)]";

export function BookingForm() {
  const [toast, setToast] = useState("");
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    if (!toast) {
      return;
    }

    const timeout = window.setTimeout(() => setToast(""), 5200);
    return () => window.clearTimeout(timeout);
  }, [toast]);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const data = new FormData(event.currentTarget);
    const name = data.get("name");
    const pet = data.get("pet");
    const service = data.get("service");
    const date = data.get("date");
    const time = data.get("time");

    setToast(
      `${name}，已记录 ${pet} 的${service}预约：${date} ${time}。请通过电话或微信完成最终确认。`,
    );
    formRef.current?.reset();
  }

  return (
    <>
      <form
        ref={formRef}
        onSubmit={handleSubmit}
        className="grid grid-cols-1 gap-4 sm:grid-cols-2"
      >
        <label className="grid gap-2 text-sm font-extrabold text-[#403b35]">
          您的称呼
          <input
            className={inputClass}
            type="text"
            name="name"
            placeholder="例如：王女士"
            required
          />
        </label>
        <label className="grid gap-2 text-sm font-extrabold text-[#403b35]">
          联系电话
          <input
            className={inputClass}
            type="tel"
            name="phone"
            placeholder="用于确认预约"
            required
          />
        </label>
        <label className="grid gap-2 text-sm font-extrabold text-[#403b35]">
          宠物类型
          <select className={inputClass} name="pet" required defaultValue="">
            <option value="">请选择</option>
            <option>小型犬</option>
            <option>中大型犬</option>
            <option>猫咪</option>
            <option>其他宠物</option>
          </select>
        </label>
        <label className="grid gap-2 text-sm font-extrabold text-[#403b35]">
          预约项目
          <select className={inputClass} name="service" required defaultValue="">
            <option value="">请选择</option>
            <option>基础洗护</option>
            <option>精致洗护造型</option>
            <option>皮毛养护</option>
            <option>接送寄养</option>
          </select>
        </label>
        <label className="grid gap-2 text-sm font-extrabold text-[#403b35]">
          到店日期
          <input className={inputClass} type="date" name="date" required />
        </label>
        <label className="grid gap-2 text-sm font-extrabold text-[#403b35]">
          期望时间
          <select className={inputClass} name="time" required defaultValue="">
            <option value="">请选择</option>
            <option>10:00 - 12:00</option>
            <option>12:00 - 15:00</option>
            <option>15:00 - 18:00</option>
            <option>18:00 - 21:00</option>
          </select>
        </label>
        <label className="grid gap-2 text-sm font-extrabold text-[#403b35] sm:col-span-2">
          备注
          <textarea
            className={`${inputClass} min-h-28 resize-y`}
            name="note"
            placeholder="可以写宠物年龄、体重、是否怕生、是否打结等"
          />
        </label>
        <div className="flex flex-col gap-3 sm:col-span-2 sm:flex-row sm:items-center sm:justify-between">
          <span className="text-[13px] text-[var(--muted)]">
            提交后会显示预约摘要，可按门店电话或微信确认。
          </span>
          <button className="inline-flex min-h-[42px] w-full cursor-pointer items-center justify-center gap-2 rounded-lg bg-[var(--brand)] px-[18px] font-bold text-white shadow-[0_10px_24px_rgba(45,125,114,0.22)] transition hover:-translate-y-0.5 hover:shadow-[0_14px_30px_rgba(44,37,27,0.15)] sm:w-auto">
            <Send size={18} aria-hidden="true" />
            提交预约
          </button>
        </div>
      </form>

      <div
        role="status"
        aria-live="polite"
        className={`fixed right-[18px] bottom-[18px] z-30 max-w-[min(360px,calc(100%_-_36px))] rounded-lg bg-[var(--brand-dark)] px-4 py-[14px] text-white shadow-[var(--shadow)] transition duration-200 ${
          toast
            ? "translate-y-0 opacity-100"
            : "pointer-events-none translate-y-6 opacity-0"
        }`}
      >
        {toast}
      </div>
    </>
  );
}
