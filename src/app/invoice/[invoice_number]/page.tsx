"use client";

import Navbar from "@/components/layout/navbar";
import Footer from "@/components/layout/footer";
import InvoiceView from "@/components/storefront/invoice-view";
import AutumnLeaves from "@/components/storefront/autumn-leaves";

interface Props {
  params: { invoice_number: string };
}

export default function InvoicePage({ params }: Props) {
  return (
    <div className="min-h-screen flex flex-col bg-surface-50 dark:bg-autumn-950 transition-colors relative">
      <AutumnLeaves />
      <Navbar />
      <main className="relative z-10 flex-1 max-w-5xl mx-auto px-4 sm:px-6 py-8 sm:py-10 w-full">
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-2 font-pixel text-[10px] uppercase tracking-wider text-brand-700 dark:text-orange-200 bg-orange-100 dark:bg-brand-500/20 border border-orange-300/80 dark:border-brand-400/40 px-3.5 py-1 rounded-full mb-2.5">
            <span>📜</span> QUEST RECEIPT • RINCIAN TAGIHAN
          </div>
          <h1 className="font-pixel text-2xl sm:text-3xl text-stone-900 dark:text-white tracking-wide">
            PEMBAYARAN & STATUS
          </h1>
        </div>
        <InvoiceView invoiceNumber={params.invoice_number} />
      </main>
      <Footer />
    </div>
  );
}
