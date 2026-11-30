type PhotoCreditDetails = {
  title: string;
  author: string;
  license: string;
  licenseUrl: string;
  sourceUrl: string;
};

export function PhotoCredit({ credit }: { credit: PhotoCreditDetails }) {
  return (
    <p className="border-t border-slate-100 px-5 py-2 text-xs leading-5 text-slate-500">
      Photo « {credit.title} » : {credit.author} ·{" "}
      <a
        href={credit.sourceUrl}
        target="_blank"
        rel="noreferrer"
        className="underline underline-offset-2"
      >
        Wikimedia Commons
      </a>
      {" · Licence "}
      <a
        href={credit.licenseUrl}
        target="_blank"
        rel="noreferrer"
        className="underline underline-offset-2"
      >
        {credit.license}
      </a>
    </p>
  );
}
