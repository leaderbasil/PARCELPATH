import { LanguageIcon } from "@/components/common/Icons";
import { useI18n } from "@/i18n";
import { cn } from "@/utils/cn";

/** Labeled language switcher: Arabic is the default, English flips the app to LTR. */
export function LanguageToggle({ className }: { className?: string }) {
  const { locale, toggleLocale, ui } = useI18n();
  const switchingToEnglish = locale === "ar";
  const label = switchingToEnglish ? ui.common.switchToEnglish : ui.common.switchToArabic;
  const text = switchingToEnglish ? ui.common.languageEnglish : ui.common.languageArabic;

  return (
    <button
      type="button"
      onClick={toggleLocale}
      aria-label={label}
      title={label}
      className={cn(
        "inline-flex h-9 min-w-[92px] items-center justify-center gap-1.5 rounded-lg border border-border bg-surface px-2.5 text-xs font-semibold text-text-muted transition-colors hover:border-primary hover:bg-background hover:text-text",
        className
      )}
    >
      <LanguageIcon className="h-4 w-4" />
      <span dir="ltr">{text}</span>
    </button>
  );
}
