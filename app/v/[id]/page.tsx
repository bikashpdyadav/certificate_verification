"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import CertificateCard, { type Certificate } from "@/components/CertificateCard";

type CertificatesMap = Record<string, Certificate>;

type VerifyPageProps = {
  params: {
    id: string;
  };
};

export default function VerifyPage({ params }: VerifyPageProps) {
  const [certificate, setCertificate] = useState<Certificate | null>(null);
  const [loading, setLoading] = useState(true);
  const [isDarkMode, setIsDarkMode] = useState(false);

  const pageBackgroundClass = isDarkMode ? "bg-slate-950" : "bg-[#e9edf2]";
  const headerClass = isDarkMode
    ? "border-slate-700 bg-slate-900"
    : "border-slate-200 bg-white";
  const loadingTextClass = isDarkMode ? "text-slate-300" : "text-slate-500";

  useEffect(() => {
    let isMounted = true;

    const loadCertificate = async () => {
      try {
        const records = (await import("@/data/certificates.json")).default as CertificatesMap;
        const selected = records[params.id];
        if (isMounted) {
          setCertificate(selected ?? null);
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };

    loadCertificate();

    return () => {
      isMounted = false;
    };
  }, [params.id]);

  const toggleTheme = () => {
    setIsDarkMode((prev) => !prev);
  };

  const ThemeToggle = (
    <button
      type="button"
      onClick={toggleTheme}
      className={`flex h-8 w-8 items-center justify-center rounded-full border transition-colors ${
        isDarkMode
          ? "border-slate-600 bg-slate-800 text-amber-300"
          : "border-slate-300 bg-white text-slate-600"
      }`}
      aria-label={isDarkMode ? "Switch to light mode" : "Switch to dark mode"}
      title={isDarkMode ? "Switch to light mode" : "Switch to dark mode"}
    >
      {isDarkMode ? (
        <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden="true">
          <path d="M12 17.5a5.5 5.5 0 1 1 0-11 5.5 5.5 0 0 1 0 11Zm0-15a1 1 0 0 1 1 1v1.25a1 1 0 1 1-2 0V3.5a1 1 0 0 1 1-1Zm0 17.5a1 1 0 0 1 1 1v1.25a1 1 0 1 1-2 0V21a1 1 0 0 1 1-1Zm8.5-8.5a1 1 0 0 1 1 1 1 1 0 0 1-1 1h-1.25a1 1 0 1 1 0-2h1.25ZM4.75 11.5a1 1 0 1 1 0 2H3.5a1 1 0 1 1 0-2h1.25Zm11.19-5.94a1 1 0 0 1 1.41 0l.89.89a1 1 0 1 1-1.41 1.41l-.89-.89a1 1 0 0 1 0-1.41ZM6.17 15.33a1 1 0 0 1 1.41 0l.89.89a1 1 0 0 1-1.41 1.41l-.89-.89a1 1 0 0 1 0-1.41Zm0-8.88a1 1 0 0 1 1.41 0 1 1 0 0 1 0 1.41l-.89.89a1 1 0 1 1-1.41-1.41l.89-.89Zm9.77 9.77a1 1 0 0 1 1.41 0l.89.89a1 1 0 0 1-1.41 1.41l-.89-.89a1 1 0 0 1 0-1.41Z" />
        </svg>
      ) : (
        <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden="true">
          <path d="M20.742 13.045a1 1 0 0 0-1.193-.733A7.5 7.5 0 0 1 10.687 3.45a1 1 0 0 0-1.926-.46A9.5 9.5 0 1 0 21.2 14.238a1 1 0 0 0-.458-1.193Z" />
        </svg>
      )}
    </button>
  );

  const BrandTitle = (
    <div className="flex items-center gap-2">
      <Image
        src="/givemycert/icon.png"
        alt="Give My Certificate"
        width={1128}
        height={191}
        className="h-8 w-auto object-contain sm:h-9"
        priority
      />
    </div>
  );

  if (loading) {
    return (
      <div className={`min-h-screen ${pageBackgroundClass}`}>
        <header className={`flex h-12 items-center justify-between border-b px-4 sm:px-6 ${headerClass}`}>
          {BrandTitle}
          {ThemeToggle}
        </header>
        <main className="flex min-h-[calc(100vh-48px)] items-center justify-center px-4">
          <p className={`text-sm ${loadingTextClass}`}>Loading certificate...</p>
        </main>
      </div>
    );
  }

  if (!certificate) {
    return (
      <div className={`min-h-screen ${pageBackgroundClass}`}>
        <header className={`flex h-12 items-center justify-between border-b px-4 sm:px-6 ${headerClass}`}>
          {BrandTitle}
          {ThemeToggle}
        </header>
        <main className="flex min-h-[calc(100vh-48px)] items-center justify-center px-4">
          <div
            className={`rounded-md border px-8 py-6 text-center shadow-sm ${
              isDarkMode
                ? "border-slate-700 bg-slate-800"
                : "border-slate-200 bg-white"
            }`}
          >
            <h1
              className={`text-xl font-semibold ${
                isDarkMode ? "text-slate-100" : "text-slate-800"
              }`}
            >
              Certificate Not Found
            </h1>
            <p
              className={`mt-2 text-sm ${
                isDarkMode ? "text-slate-300" : "text-slate-500"
              }`}
            >
              Please check the URL and try again.
            </p>
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className={`min-h-screen ${pageBackgroundClass}`}>
      <header className={`flex h-12 items-center justify-between border-b px-4 sm:px-6 ${headerClass}`}>
        {BrandTitle}
        {ThemeToggle}
      </header>
      <main className="flex min-h-[calc(100vh-48px)] items-center justify-center px-4 py-8 md:px-6">
        <div className="w-full max-w-[940px]">
          <CertificateCard certificate={certificate} isDarkMode={isDarkMode} />
        </div>
      </main>
    </div>
  );
}
