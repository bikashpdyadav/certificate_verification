"use client";

import Image from "next/image";

export type Certificate = {
  name: string;
  certificateId: string;
  eventName: string;
  startDate: string;
  endDate: string;
  certificateType: string;
  eventType: string;
  organization: string;
};

type CertificateCardProps = {
  certificate: Certificate;
  isDarkMode?: boolean;
};

const DetailItem = ({
  label,
  value,
  isDarkMode = false,
}: {
  label: string;
  value: string;
  isDarkMode?: boolean;
}) => {
  return (
    <div>
      <p
        className={`flex items-center gap-2 text-base font-semibold leading-none sm:text-[19px] ${
          isDarkMode ? "text-sky-400" : "text-sky-600"
        }`}
      >
        <span
          className={`inline-block h-2 w-2 rounded-full sm:h-2.5 sm:w-2.5 ${
            isDarkMode ? "bg-sky-400" : "bg-sky-600"
          }`}
        />
        {label}
      </p>
      <p
        className={`mt-2 text-sm leading-6 sm:mt-3 sm:text-[15px] ${
          isDarkMode ? "text-slate-300" : "text-slate-700"
        }`}
      >
        {value}
      </p>
    </div>
  );
};

export default function CertificateCard({
  certificate,
  isDarkMode = false,
}: CertificateCardProps) {
  return (
    <article
      className={`w-full max-w-[940px] rounded-md border px-4 py-5 shadow-sm sm:px-6 sm:py-6 md:px-8 md:py-7 ${
        isDarkMode
          ? "border-slate-700 bg-slate-800"
          : "border-slate-200 bg-white"
      }`}
    >
      <header
        className={`flex items-start gap-2 border-b pb-4 sm:gap-3 ${
          isDarkMode ? "border-slate-700" : "border-slate-200"
        }`}
      >
        <Image
          src="/social/logo.png"
          alt="Organization logo"
          width={167}
          height={86}
          className="h-8 w-auto object-contain sm:h-9"
        />
        <h1
          className={`pt-0.5 text-xl font-bold tracking-tight sm:text-3xl md:text-[42px] ${
            isDarkMode ? "text-slate-100" : "text-slate-800"
          }`}
        >
          CONNECT 4 SOCIETY
        </h1>
      </header>

      <div className="mt-7 flex flex-col items-center">
        <div className="flex h-14 w-14 items-center justify-center rounded-full bg-emerald-100">
          <svg
            viewBox="0 0 24 24"
            className="h-8 w-8 text-emerald-500"
            fill="currentColor"
            aria-hidden="true"
          >
            <path d="M9.55 17.17 4.93 12.55l1.42-1.41 3.2 3.2 8.1-8.1 1.41 1.42z" />
          </svg>
        </div>
        <p className="mt-1 text-xs font-semibold tracking-wide text-slate-400">
          verified
        </p>
      </div>

      <section className="mt-7 grid grid-cols-1 gap-x-14 gap-y-7 sm:mt-8 sm:gap-y-8 md:grid-cols-2">
        <div className="space-y-7 sm:space-y-8">
          <DetailItem
            label="Name"
            value={`${certificate.name} [${certificate.certificateId}]`}
            isDarkMode={isDarkMode}
          />
          <DetailItem
            label="Event Name"
            value={certificate.eventName}
            isDarkMode={isDarkMode}
          />
          <DetailItem
            label="Start Date"
            value={certificate.startDate}
            isDarkMode={isDarkMode}
          />
          <DetailItem
            label="About Organization"
            value={certificate.organization}
            isDarkMode={isDarkMode}
          />
        </div>

        <div className="space-y-7 sm:space-y-8">
          <DetailItem
            label="Certificate Type"
            value={certificate.certificateType}
            isDarkMode={isDarkMode}
          />
          <DetailItem
            label="Event Type"
            value={certificate.eventType}
            isDarkMode={isDarkMode}
          />
          <DetailItem
            label="End Date"
            value={certificate.endDate}
            isDarkMode={isDarkMode}
          />
        </div>
      </section>

      <footer
        className={`mt-7 border-t pt-4 text-center ${
          isDarkMode ? "border-slate-700" : "border-slate-200"
        }`}
      >
        <p className={`text-sm ${isDarkMode ? "text-slate-400" : "text-slate-500"}`}>
          Follow us at
        </p>
        <div className="mx-auto mt-2 flex h-7 w-7 items-center justify-center rounded bg-orange-500 text-white shadow-sm">
          <span className="text-xs font-bold">IG</span>
        </div>

        <div
          className={`mt-6 flex flex-wrap items-center justify-center gap-2 text-[11px] md:justify-end ${
            isDarkMode ? "text-slate-500" : "text-slate-400"
          }`}
        >
          <span>Powered By : Give My Certificate</span>
          <span className="text-sky-500">in</span>
          <span className="text-sky-500">t</span>
          <span className="text-sky-500">f</span>
        </div>
      </footer>
    </article>
  );
}
