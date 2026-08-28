import ResumeView from "./resume-view";
import { config } from "@/data/config";

export const metadata = {
  title: `Resume | ${config.author}`,
  description: `${config.author}'s resume, experience, education, and projects.`,
};

export default function ResumePage() {
  return <ResumeView />;
}
