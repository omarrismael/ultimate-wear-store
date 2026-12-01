"use client";

import React from "react";
import Link from "next/link";
import { ArrowLeft, Globe, Mail, Scale } from "lucide-react";
import { useI18n } from "@/lib/i18n/context";
import { BRAND_NAME, SITE_URL } from "@/lib/constants";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { BrandLogo } from "@/components/brand/BrandLogo";

const SUPPORT_EMAIL = "akhatab912@gmail.com";

export function TermsClient() {
  const { locale, toggleLocale } = useI18n();
  const isAr = locale === "ar";

  return (
    <div
      dir={isAr ? "rtl" : "ltr"}
      className="flex min-h-screen flex-col bg-[var(--bg-page)] transition-colors duration-300"
    >
      <Navbar />

      <main className="bg-editorial-grid mx-auto w-full flex-1 px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
        <article className="mx-auto max-w-4xl rounded-2xl border border-[#D4AF37]/45 bg-[var(--bg-surface)] p-6 shadow-2xl sm:p-10">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[var(--border-subtle)] pb-6">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#D4AF37]/60 bg-[#D4AF37]/10 text-[#D4AF37]">
                <Scale className="h-5 w-5" />
              </div>
              <div>
                <p className="font-mono text-[10px] font-bold uppercase tracking-[0.22em] text-[var(--accent-gold-ink)]">
                  {isAr
                    ? "الوثيقة القانونية // الشروط والأحكام"
                    : "LEGAL // TERMS OF SERVICE"}
                </p>
                <h1 className="font-display mt-0.5 text-2xl font-extrabold uppercase tracking-tight text-[var(--text-primary)] sm:text-3xl">
                  {isAr ? "شروط الاستخدام" : "Terms of Service"}
                </h1>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <BrandLogo height={22} className="hidden sm:block" />
              <button
                type="button"
                onClick={toggleLocale}
                className="inline-flex items-center gap-1.5 rounded-xl border border-[#D4AF37]/50 bg-[var(--bg-page)] px-3 py-1.5 text-xs font-semibold text-[var(--text-primary)] transition-colors hover:border-[#D4AF37] hover:text-[#D4AF37]"
              >
                <Globe className="h-3.5 w-3.5 text-[#D4AF37]" />
                <span>{isAr ? "English" : "العربية"}</span>
              </button>
            </div>
          </div>

          <div className="mt-5 flex flex-wrap items-center justify-between gap-2 text-xs text-[var(--text-secondary)]">
            <span>
              {isAr
                ? `العلامة التجارية: ${BRAND_NAME} (${SITE_URL})`
                : `Storefront: ${BRAND_NAME} (${SITE_URL})`}
            </span>
            <span className="font-mono text-[11px] text-[var(--accent-gold-ink)]">
              {isAr ? "آخر تحديث: ديسمبر 2026" : "Last Updated: December 2026"}
            </span>
          </div>

          <p className="mt-5 text-sm leading-relaxed text-[var(--text-secondary)]">
            {isAr
              ? `باستخدامك لموقع ${BRAND_NAME} (${SITE_URL}) أو إنشاء حساب أو تقديم طلب شراء، فإنك توافق على الالتزام بشروط الاستخدام التالية.`
              : `By accessing or placing an order through ${BRAND_NAME} (${SITE_URL}), you agree to be bound by these Terms of Service and our Privacy Policy.`}
          </p>

          <div className="mt-8 space-y-5">
            <section className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-page)] p-5 sm:p-6">
              <h2 className="font-display text-base font-bold uppercase tracking-wide text-[var(--text-primary)] sm:text-lg">
                {isAr
                  ? "1. الحسابات والمصادقة"
                  : "1. Accounts & Authentication"}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
                {isAr
                  ? "يجب تقديم بيانات صحيحة ودقيقة عند إنشاء الحساب أو تسجيل الدخول عبر Google OAuth أو البريد الإلكتروني، بما في ذلك رقم موبايل مصري فعال لتأكيد الطلبات. أنت مسؤول عن الحفاظ على سرية بيانات حسابك ورموز التحقق الخاصة بك."
                  : "You agree to provide accurate contact information when registering or signing in via Google OAuth or Email OTP, including a valid Egyptian mobile/WhatsApp number for order confirmation. You are responsible for safeguarding your account credentials and verification codes."}
              </p>
            </section>

            <section className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-page)] p-5 sm:p-6">
              <h2 className="font-display text-base font-bold uppercase tracking-wide text-[var(--text-primary)] sm:text-lg">
                {isAr
                  ? "2. المنتجات والأسعار والتوافر"
                  : "2. Products, Pricing & Availability"}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
                {isAr
                  ? "تُعرض جميع الأسعار بالجنيه المصري (EGP). تُنتج قطع ULTIMATE بكميات محدودة وبمقاسات من S إلى 3XL حسب المخزون المتاح، ويتم التحقق من الأسعار النهائية تلقائياً من الخادم عند إنشاء الطلب."
                  : "All product prices are listed in Egyptian Pounds (EGP). ULTIMATE pieces are produced in limited batches across sizes S through 3XL subject to availability. Authoritative item pricing is verified server-side at checkout."}
              </p>
            </section>

            <section className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-page)] p-5 sm:p-6">
              <h2 className="font-display text-base font-bold uppercase tracking-wide text-[var(--text-primary)] sm:text-lg">
                {isAr
                  ? "3. طرق الدفع والتحقق من الطلبات"
                  : "3. Payment Modes & Order Verification"}
              </h2>
              <ul className="mt-3 list-disc space-y-2 ps-5 text-sm leading-relaxed text-[var(--text-secondary)]">
                <li>
                  <strong className="text-[var(--text-primary)]">
                    {isAr ? "تحويل 100% بالكامل:" : "100% Transfer:"}
                  </strong>{" "}
                  {isAr
                    ? "يتم تحويل إجمالي قيمة المنتجات مسبقاً عبر فودافون كاش أو إنستاباي مع رفع صورة إيصال التحويل، ويخضع الطلب لمراجعة وتأكيد فريقنا."
                    : "Full product subtotal transferred upfront via Vodafone Cash or InstaPay with a required transfer receipt upload, subject to verification by our team."}
                </li>
                <li>
                  <strong className="text-[var(--text-primary)]">
                    {isAr ? "100% كاش عند التوصيل:" : "100% Cash on Delivery:"}
                  </strong>{" "}
                  {isAr
                    ? "يتم دفع قيمة الطلب بالكامل بالإضافة إلى رسوم الشحن نقداً لمندوب التوصيل عند الاستلام."
                    : "The full order amount plus applicable shipping fee is paid in cash upon delivery."}
                </li>
                <li>
                  {isAr
                    ? "نحتفظ بالحق في إلغاء أي طلب في حال عدم تطابق إيصال التحويل، أو الاشتباه في نشاط غير مصرح به، أو تعذر التواصل لتأكيد الطلب."
                    : "We reserve the right to cancel or decline any order if a transfer receipt is invalid, fraudulent activity is suspected, or the customer cannot be reached for confirmation."}
                </li>
              </ul>
            </section>

            <section className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-page)] p-5 sm:p-6">
              <h2 className="font-display text-base font-bold uppercase tracking-wide text-[var(--text-primary)] sm:text-lg">
                {isAr
                  ? "4. الشحن والاسترجاع والاستبدال"
                  : "4. Shipping, Returns & Size Exchanges"}
              </h2>
              <div className="mt-3 space-y-2.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                <p>
                  {isAr
                    ? "تمن الشحن غير محسوب ضمن سعر المنتج الأساسي، ويختلف من محافظة للتانية، وسيقوم أحد أفراد فريقنا بالتواصل معك لتأكيد الطلب وتفاصيل التوصيل."
                    : "Shipping fees are not included in the base item price, vary from one governorate to another, and a member of our team will contact you to confirm your order and delivery details."}
                </p>
                <p>
                  {isAr
                    ? "الاسترجاع متاح بشرط أن يكون المنتج بحالته الأصلية تماماً بدون أي تغيير أو لبس أو غسيل، واستبدال المقاس متاح خلال 3 أيام من تاريخ الاستلام."
                    : "Returns are accepted only if the item is in its original, unworn, and unwashed condition, and size exchanges are available within 3 days of delivery."}
                </p>
              </div>
            </section>

            <section className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-page)] p-5 sm:p-6">
              <h2 className="font-display text-base font-bold uppercase tracking-wide text-[var(--text-primary)] sm:text-lg">
                {isAr
                  ? "5. الملكية الفكرية والقانون المنظم"
                  : "5. Intellectual Property & Governing Law"}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
                {isAr
                  ? "جميع العلامات التجارية والتصاميم والصور والمحتوى الخاص بـ ULTIMATE محمية بموجب قوانين الملكية الفكرية. تخضع هذه الشروط وتُفسر وفقاً لقوانين جمهورية مصر العربية."
                  : "All trademarks, brand assets, garment photography, and storefront content belong exclusively to ULTIMATE. These Terms are governed by and construed in accordance with the laws of the Arab Republic of Egypt."}
              </p>
            </section>

            <section className="rounded-xl border border-[#D4AF37]/40 bg-[#D4AF37]/5 p-5 sm:p-6">
              <h2 className="font-display text-base font-bold uppercase tracking-wide text-[var(--text-primary)] sm:text-lg">
                {isAr ? "6. التواصل والدعم" : "6. Contact & Support"}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
                {isAr
                  ? "لأي استفسار بخصوص هذه الشروط أو الطلبات أو الحساب، يرجى التواصل معنا عبر:"
                  : "For questions regarding these Terms, your orders, or your account, contact us at:"}
              </p>
              <div className="mt-3">
                <a
                  href={`mailto:${SUPPORT_EMAIL}?subject=${encodeURIComponent(
                    "ULTIMATE Terms / Support Inquiry"
                  )}`}
                  className="inline-flex items-center gap-2 rounded-xl border border-[#D4AF37]/60 bg-[var(--bg-surface)] px-4 py-2.5 font-mono text-xs font-semibold text-[var(--accent-gold-ink)] transition-colors hover:bg-[#D4AF37] hover:text-[#09090B]"
                >
                  <Mail className="h-4 w-4" />
                  <span>{SUPPORT_EMAIL}</span>
                </a>
              </div>
            </section>
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-[var(--border-subtle)] pt-6 text-xs">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 font-semibold text-[var(--text-primary)] transition-colors hover:text-[#D4AF37]"
            >
              <ArrowLeft className={`h-3.5 w-3.5 ${isAr ? "rotate-180" : ""}`} />
              <span>{isAr ? "العودة للمتجر" : "Back to Store"}</span>
            </Link>
            <Link
              href="/privacy"
              className="font-semibold text-[var(--accent-gold-ink)] hover:underline"
            >
              {isAr ? "اقرأ سياسة الخصوصية ←" : "Read Privacy Policy →"}
            </Link>
          </div>
        </article>
      </main>

      <Footer />
    </div>
  );
}
