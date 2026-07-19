import ResumeView from "./resume-view";
import { config } from "@/data/config";

export const metadata = {
  title: `Resume | ${config.author}`,
  description: `${config.author}'s resume is being updated.`,
};

export default function ResumePage() {
  return <ResumeView />;
}
