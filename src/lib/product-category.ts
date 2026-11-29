import type { Locale, Product } from "@/types";

const PANTS_KEYWORD_REGEX =
  /\b(pants?|pantes|sweatpants?|joggers?|trousers?|cargo)\b|بنطلون|بناطيل|سويت\s*بانتس/i;
const HOODIE_KEYWORD_REGEX =
  /\b(hoodie|hoodies|zip|pullover|fleece|sweatshirt)\b|هودي|سويت\s*شيرت/i;
const PANTS_BADGE_REGEX = /\b(pants?|pantes)\b|بنطلون|بناطيل/i;

export function normalizeSectionTypography(label: string): string {
  return label.replace(/\bpantes\b/gi, "PANTS");
}

export function isActualPantsProduct(
  product: Pick<Product, "title_en" | "title_ar" | "slug">
): boolean {
  const haystack = `${product.title_en} ${product.title_ar} ${product.slug}`;
  return PANTS_KEYWORD_REGEX.test(haystack);
}

export function isActualHoodieProduct(
  product: Pick<Product, "title_en" | "title_ar" | "slug">
): boolean {
  if (isActualPantsProduct(product)) return false;
  const haystack = `${product.title_en} ${product.title_ar} ${product.slug}`;
  return HOODIE_KEYWORD_REGEX.test(haystack);
}

export function resolveProductBadgeLabel({
  product,
  categoryLabel,
  categoriesDict,
  locale,
}: {
  product: Pick<Product, "category" | "title_en" | "title_ar" | "slug">;
  categoryLabel?: string;
  categoriesDict: Record<string, string>;
  locale: Locale;
}): string {
  const raw =
    categoryLabel || categoriesDict[product.category] || product.category;
  const cleaned = normalizeSectionTypography(raw);

  const isPantsBadge =
    PANTS_BADGE_REGEX.test(cleaned) ||
    PANTS_BADGE_REGEX.test(product.category);

  if (isPantsBadge && isActualHoodieProduct(product)) {
    return (
      categoriesDict.heavyweight ||
      (locale === "ar" ? "ثقيل 520GSM" : "Heavyweight")
    );
  }

  return cleaned;
}
