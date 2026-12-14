import { CalendarDays, CreditCard } from "lucide-react";
import type { FeeInstallment } from "@/data/fee-structure";

type FeeScheduleProps = {
  installments: FeeInstallment[];
  /** Paragraph shown above the table. */
  intro?: string;
  /** Paragraph shown below the table. */
  note?: string;
};

// Two columns, as in the Fee Structure page copy: Amount | Payment schedule.
export default function FeeSchedule({
  installments,
  intro,
  note,
}: FeeScheduleProps) {
  return (
    <section className="py-12 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {intro && (
          <p className="mx-auto mb-8 max-w-4xl text-center text-base leading-8 text-slate-600 sm:text-lg">
            {intro}
          </p>
        )}

        <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
          <div className="hidden grid-cols-[0.9fr_1.6fr] bg-[#102a56] px-6 py-4 text-md font-bold uppercase tracking-[0.12em] text-white md:grid">
            <span>Amount</span>
            <span>Payment schedule</span>
          </div>

          <div className="divide-y divide-slate-100">
            {installments.map((installment) => {
              const isTotal = installment.id === "total";

              return (
                <div
                  key={installment.id}
                  className={`grid gap-4 px-5 py-5 md:grid-cols-[0.9fr_1.6fr] md:px-6 ${
                    isTotal
                      ? "bg-[#f8faff] font-bold"
                      : "transition-colors hover:bg-[#f8faff]"
                  }`}
                >
                  <div className="flex items-start gap-3">
                    <div
                      className={`mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg ${
                        isTotal
                          ? "bg-[#c31e3b] text-white"
                          : "bg-[#dbeafe] text-[#102a56]"
                      }`}
                    >
                      <CreditCard className="h-4 w-4" />
                    </div>

                    <div>
                      <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-slate-400 md:hidden">
                        Amount
                      </p>

                      <p
                        className={`text-sm font-bold leading-8 ${
                          isTotal
                            ? "text-[#c31e3b]"
                            : "text-[#102a56]"
                        }`}
                      >
                        {installment.amount}
                      </p>
                    </div>
                  </div>

                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-slate-400 md:hidden">
                      Payment schedule
                    </p>

                    <div className="flex items-start gap-2 md:mt-1.5">
                      {installment.due && (
                        <CalendarDays className="mt-0.5 h-4 w-4 shrink-0 text-[#c31e3b]" />
                      )}

                      <p className="text-sm leading-6 text-slate-500">
                        {installment.due || "—"}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {note && (
          <p className="mx-auto mt-8 max-w-4xl text-center text-base leading-8 text-slate-600 sm:text-lg">
            {note}
          </p>
        )}
      </div>
    </section>
  );
}
