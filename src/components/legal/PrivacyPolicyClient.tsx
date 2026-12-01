"use client";

import React from "react";
import Link from "next/link";
import { ArrowLeft, Globe, Mail, ShieldCheck } from "lucide-react";
import { useI18n } from "@/lib/i18n/context";
import { BRAND_NAME, SITE_URL } from "@/lib/constants";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { BrandLogo } from "@/components/brand/BrandLogo";

const SUPPORT_EMAIL = "akhatab912@gmail.com";

export function PrivacyPolicyClient() {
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
                <ShieldCheck className="h-5 w-5" />
              </div>
              <div>
                <p className="font-mono text-[10px] font-bold uppercase tracking-[0.22em] text-[var(--accent-gold-ink)]">
                  {isAr
                    ? "الوثيقة القانونية // الخصوصية"
                    : "LEGAL // PRIVACY POLICY"}
                </p>
                <h1 className="font-display mt-0.5 text-2xl font-extrabold uppercase tracking-tight text-[var(--text-primary)] sm:text-3xl">
                  {isAr ? "سياسة الخصوصية" : "Privacy Policy"}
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
                : `Controller: ${BRAND_NAME} (${SITE_URL})`}
            </span>
            <span className="font-mono text-[11px] text-[var(--accent-gold-ink)]">
              {isAr ? "آخر تحديث: ديسمبر 2026" : "Last Updated: December 2026"}
            </span>
          </div>

          <p className="mt-5 text-sm leading-relaxed text-[var(--text-secondary)]">
            {isAr
              ? `تلتزم ${BRAND_NAME} بحماية خصوصيتك وبياناتك الشخصية عند تصفح متجرنا الإلكتروني أو تسجيل الدخول باستخدام حساب Google أو البريد الإلكتروني أو إتمام الطلبات. توضح هذه السياسة بدقة أنواع البيانات التي نجمعها، وكيفية استخدامها، وتخزينها، وحمايتها، وحقوقك الكاملة في تعديلها أو حذفها.`
              : `${BRAND_NAME} respects your privacy and is committed to protecting your personal data whenever you visit ${SITE_URL}, create an account, sign in with Google OAuth or Email OTP, or place an order. This Privacy Policy explains what data we collect, how we use and safeguard it, and how you can exercise your data deletion and support rights.`}
          </p>

          <div className="mt-8 space-y-5">
            {/* Section 1 */}
            <section className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-page)] p-5 sm:p-6">
              <h2 className="font-display text-base font-bold uppercase tracking-wide text-[var(--text-primary)] sm:text-lg">
                {isAr
                  ? "1. البيانات التي نقوم بجمعها"
                  : "1. Information We Collect"}
              </h2>
              <div className="mt-3 space-y-3 text-sm leading-relaxed text-[var(--text-secondary)]">
                <div>
                  <h3 className="font-semibold text-[var(--text-primary)]">
                    {isAr
                      ? "أ. بيانات التسجيل في الحساب والتحقق (Email & OTP)"
                      : "a. Account Registration & Email OTP"}
                  </h3>
                  <p className="mt-1">
                    {isAr
                      ? "عند إنشاء حساب جديد، نجمع الاسم الكامل، البريد الإلكتروني، رقم الموبايل / الواتساب المصري، وكلمة المرور المشفرة أو رمز التحقق المكون من 6 أرقام لتأكيد ملكية البريد الإلكتروني."
                      : "When you register or verify an account via email, we collect your full name, email address, Egyptian mobile/WhatsApp number, and authentication credentials (encrypted password or 6-digit one-time verification code)."}
                  </p>
                </div>

                <div>
                  <h3 className="font-semibold text-[var(--text-primary)]">
                    {isAr
                      ? "ب. تسجيل الدخول عبر جوجل (Google OAuth Sign-In)"
                      : "b. Google OAuth Sign-In"}
                  </h3>
                  <p className="mt-1">
                    {isAr
                      ? "عند اختيار «المتابعة باستخدام Google»، نحصل فقط على بيانات الملف الشخصي الأساسية المصرح بها من Google: الاسم، البريد الإلكتروني، وصورة الملف الشخصي (إن وجدت)، بالإضافة إلى معرّف الحساب للمصادقة. لا نطلب ولا نصل إلى رسائل Gmail أو ملفات Google Drive أو جهات الاتصال. وبعد تسجيل الدخول لأول مرة قد نطلب استكمال الاسم ورقم الموبايل المصري والمحافظة عبر صفحة استكمال الحساب لتنسيق توصيل الطلبات."
                      : "When you choose Continue with Google, we receive only the basic profile information authorized by Google: your name, email address, and profile picture URL (if provided), along with your Google authentication identifier. We do not access your Gmail, Google Drive, contacts, or other private Google services. During onboarding (/complete-profile), we also collect your Egyptian mobile/WhatsApp number and preferred governorate so we can confirm and deliver your orders."}
                  </p>
                </div>

                <div>
                  <h3 className="font-semibold text-[var(--text-primary)]">
                    {isAr
                      ? "ج. بيانات إتمام الطلب والشحن (Checkout & Orders)"
                      : "c. Order Checkout & Delivery Information"}
                  </h3>
                  <p className="mt-1">
                    {isAr
                      ? "عند تقديم طلب، نجمع المحافظة، عنوان الشحن التفصيلي، رقم الهاتف/الواتساب، ملاحظات التوصيل الاختيارية، تفاصيل المنتجات (المقاس، اللون، الكمية)، وطريقة الدفع المختارة (تحويل 100% عبر فودافون كاش أو إنستاباي مع صورة إيصال التحويل ورقم المحوّل/المرجع الاختياري، أو الدفع 100% كاش عند الاستلام)."
                      : "When you place an order, we collect your delivery governorate, full street address, contact phone/WhatsApp number, optional delivery notes, ordered items (product, size, color, quantity), payment option (100% Transfer via Vodafone Cash or InstaPay, or 100% Cash on Delivery), and—when paying by transfer—your uploaded receipt screenshot and optional sender phone or transaction reference."}
                  </p>
                </div>
              </div>
            </section>

            {/* Section 2 */}
            <section className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-page)] p-5 sm:p-6">
              <h2 className="font-display text-base font-bold uppercase tracking-wide text-[var(--text-primary)] sm:text-lg">
                {isAr
                  ? "2. كيف نستخدم بياناتك"
                  : "2. How We Use Your Information"}
              </h2>
              <ul className="mt-3 list-disc space-y-2 ps-5 text-sm leading-relaxed text-[var(--text-secondary)]">
                <li>
                  {isAr
                    ? "إنشاء حسابك والتحقق من هويتك وإدارة جلسة تسجيل الدخول بأمان."
                    : "To authenticate your account, verify your email/OAuth identity, and maintain your active session."}
                </li>
                <li>
                  {isAr
                    ? "تجهيز الطلبات والتحقق من إيصالات التحويل المرفوعة والتواصل معك لتأكيد الطلب وتكلفة الشحن وتفاصيل التوصيل."
                    : "To process orders, verify uploaded payment receipts, and contact you via phone or WhatsApp to confirm shipping fees and delivery details."}
                </li>
                <li>
                  {isAr
                    ? "إرسال الرسائل الخدمية الضرورية فقط مثل رموز التحقق (OTP) وروابط استعادة كلمة المرور وتحديثات حالة الطلب."
                    : "To send essential transactional messages such as verification codes, password recovery emails, and order status updates."}
                </li>
                <li>
                  {isAr
                    ? "حماية المتجر من الاحتيال والطلبات الوهمية وتطبيق حدود الحماية الأمنية (Rate Limiting)."
                    : "To prevent fraud, unauthorized access, and abuse using rate limiting and server-side validation."}
                </li>
                <li>
                  {isAr
                    ? "نحن لا نبيع ولا نؤجر ولا نشارك بياناتك الشخصية مع أي جهات إعلانية أو أطراف ثالثة لأغراض تسويقية."
                    : "We never sell, rent, or trade your personal data to third parties for advertising or marketing purposes."}
                </li>
              </ul>
            </section>

            {/* Section 3 */}
            <section className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-page)] p-5 sm:p-6">
              <h2 className="font-display text-base font-bold uppercase tracking-wide text-[var(--text-primary)] sm:text-lg">
                {isAr
                  ? "3. التخزين والحماية ومزودو الخدمة (Supabase · Vercel · Resend)"
                  : "3. Data Storage, Infrastructure & Security"}
              </h2>
              <div className="mt-3 space-y-2.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                <p>
                  {isAr
                    ? "نعتمد على بنية تحتية موثوقة وتشفير كامل لنقل البيانات (HTTPS/TLS) مع ضوابط وصول صارمة:"
                    : "All data is transmitted over HTTPS/TLS encryption and protected by strict server-side access controls across our trusted infrastructure partners:"}
                </p>
                <ul className="list-disc space-y-2 ps-5">
                  <li>
                    <strong className="text-[var(--text-primary)]">Supabase:</strong>{" "}
                    {isAr
                      ? "تُستخدم لإدارة المصادقة (بما في ذلك Google OAuth ورموز OTP)، وقاعدة بيانات PostgreSQL المحمية بسياسات أمان على مستوى الصفوف (Row-Level Security - RLS) بحيث لا يطّلع كل عميل إلا على ملفه الشخصي وطلباته فقط، بالإضافة إلى حاوية تخزين خاصة ومحمية لإيصالات الدفع لا تُفتح إلا بروابط موقّتة."
                      : "Provides user authentication (including Google OAuth and OTP verification), PostgreSQL data storage protected by strict Row-Level Security (RLS) policies ensuring customers only access their own profiles and orders, and private encrypted storage buckets for payment receipts accessed exclusively via signed, time-limited URLs."}
                  </li>
                  <li>
                    <strong className="text-[var(--text-primary)]">Vercel:</strong>{" "}
                    {isAr
                      ? "تُستخدم لاستضافة المتجر الإلكتروني وتشغيل واجهات البرمجة الخادمة (Serverless APIs) مع عزل بيئات التشغيل وحماية الشبكة."
                      : "Hosts the storefront and serverless API routes over encrypted HTTPS endpoints with edge security protections."}
                  </li>
                  <li>
                    <strong className="text-[var(--text-primary)]">Resend:</strong>{" "}
                    {isAr
                      ? "تُستخدم لإرسال رسائل البريد الإلكتروني الخدمية مثل رموز التحقق واستعادة كلمة المرور بكفاءة وأمان."
                      : "Delivers transactional authentication emails (verification codes and password reset links) reliably and securely."}
                  </li>
                  <li>
                    <strong className="text-[var(--text-primary)]">
                      {isAr ? "تنبيهات التشغيل الداخلية:" : "Internal Order Dispatch:"}
                    </strong>{" "}
                    {isAr
                      ? "تُرسل بيانات الطلب (رقم الطلب، المنتجات، بيانات التواصل والعنوان) إلى قناة العمليات الداخلية لدينا لتأكيد الطلب وتجهيز الشحن فوراً."
                      : "Order summaries (order ID, items, shipping/contact info, and temporary signed receipt links when applicable) are forwarded to our internal fulfillment channel solely to verify and ship your order."}
                  </li>
                </ul>
              </div>
            </section>

            {/* Section 4 */}
            <section className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-page)] p-5 sm:p-6">
              <h2 className="font-display text-base font-bold uppercase tracking-wide text-[var(--text-primary)] sm:text-lg">
                {isAr
                  ? "4. ملفات تعريف الارتباط وإدارة الجلسات (Cookies & Sessions)"
                  : "4. Cookies & Session Usage"}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
                {isAr
                  ? "نستخدم فقط ملفات تعريف الارتباط وتخزين المتصفح الضروريين لتشغيل المتجر: ملفات جلسة المصادقة الخاصة بـ Supabase (للحفاظ على تسجيل دخولك بأمان وإتمام تسجيل الدخول عبر Google OAuth)، وتفضيلات اللغة (ultimate_locale) والمظهر (ultimate_theme)، وسلة التسوق المحلية. لا نستخدم ملفات تتبع إعلانية من أطراف ثالثة."
                  : "We use strictly essential cookies and browser storage required for core store functionality: Supabase session cookies (to securely maintain your authenticated session and complete Google OAuth PKCE exchanges), language preference (ultimate_locale), theme preference (ultimate_theme), local shopping bag state, and temporary verification flow state. We do not deploy third-party advertising or cross-site tracking cookies."}
              </p>
            </section>

            {/* Section 5 */}
            <section className="rounded-xl border border-[#D4AF37]/40 bg-[#D4AF37]/5 p-5 sm:p-6">
              <h2 className="font-display text-base font-bold uppercase tracking-wide text-[var(--text-primary)] sm:text-lg">
                {isAr
                  ? "5. حقوقك وطلب حذف الحساب أو البيانات والتواصل معنا"
                  : "5. Account Deletion, Your Rights & Contact Support"}
              </h2>
              <div className="mt-3 space-y-2.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                <p>
                  {isAr
                    ? "يحق لك في أي وقت طلب الاطلاع على بياناتك الشخصية أو تحديثها أو طلب الحذف الدائم لحسابك وملفك الشخصي (مع الاحتفاظ فقط بسجلات الطلبات الأساسية المطلوبة للوفاء بالطلبات الجارية أو الالتزامات القانونية والمحاسبية)."
                    : "You may request access to, correction of, or permanent deletion of your account and personal profile data at any time (subject to retaining minimal order records strictly required for active deliveries or legal/accounting compliance)."}
                </p>
                <p>
                  {isAr
                    ? `لطلب حذف الحساب/البيانات أو لأي استفسار يتعلق بالخصوصية أو الدعم الفني، يرجى مراسلتنا عبر البريد الإلكتروني:`
                    : `To submit an account or data deletion request, or for any privacy or support inquiry, please email us from your registered email address at:`}
                </p>
                <div className="pt-1">
                  <a
                    href={`mailto:${SUPPORT_EMAIL}?subject=${encodeURIComponent(
                      "ULTIMATE Privacy / Data Deletion Request"
                    )}`}
                    className="inline-flex items-center gap-2 rounded-xl border border-[#D4AF37]/60 bg-[var(--bg-surface)] px-4 py-2.5 font-mono text-xs font-semibold text-[var(--accent-gold-ink)] transition-colors hover:bg-[#D4AF37] hover:text-[#09090B]"
                  >
                    <Mail className="h-4 w-4" />
                    <span>{SUPPORT_EMAIL}</span>
                  </a>
                </div>
                <p className="text-xs text-[var(--text-muted)]">
                  {isAr
                    ? "يرجى ذكر البريد الإلكتروني المسجل ورقم الطلب (إن وجد) في رسالتك، وسيتم تنفيذ الطلب والرد عليك في أقرب وقت."
                    : "Please include your registered email address (and order code, if applicable) in your message so our team can verify your identity and complete your request promptly."}
                </p>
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
              href="/terms"
              className="font-semibold text-[var(--accent-gold-ink)] hover:underline"
            >
              {isAr ? "اقرأ شروط الاستخدام ←" : "Read Terms of Service →"}
            </Link>
          </div>
        </article>
      </main>

      <Footer />
    </div>
  );
}
