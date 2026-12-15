import { notFound } from "next/navigation";
import { config } from "@/data/config";
import ResumeView from "./resume-view";

export const metadata = {
  title: `Résumé | ${config.author}`,
  description: `Résumé of ${config.author} — Java back-end engineer and Master MIAGE student. View online or download the PDF.`,
};

export default function ResumePage() {
  // no PDF configured -> no page (see config.resumePdf)
  if (!config.resumePdf) notFound();
  return <ResumeView src={config.resumePdf} />;
}
