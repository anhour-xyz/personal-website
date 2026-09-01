import SlideShow from "@/components/slide-show";
import { Button } from "@/components/ui/button";
import { TypographyH3, TypographyP } from "@/components/ui/typography";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { ReactNode } from "react";
import { RiNextjsFill, RiNodejsFill, RiReactjsFill } from "react-icons/ri";
import {
  SiExpress,
  SiMongodb,
  SiPostgresql,
  SiPython,
  SiTailwindcss,
  SiTypescript,
} from "react-icons/si";

const ProjectsLinks = ({ live, repo }: { live: string; repo?: string }) => {
  return (
    <div className="flex flex-col md:flex-row items-center justify-start gap-3 my-3 mb-8">
      <Link
        className="font-mono underline flex gap-2"
        rel="noopener"
        target="_new"
        href={live}
      >
        <Button variant={"default"} size={"sm"}>
          Visit Website
          <ArrowUpRight className="ml-3 w-5 h-5" />
        </Button>
      </Link>
      {repo && (
        <Link
          className="font-mono underline flex gap-2"
          rel="noopener"
          target="_new"
          href={repo}
        >
          <Button variant={"default"} size={"sm"}>
            Github
            <ArrowUpRight className="ml-3 w-5 h-5" />
          </Button>
        </Link>
      )}
    </div>
  );
};

export type Skill = {
  title: string;
  bg: string;
  fg: string;
  icon: ReactNode;
};

export const PROJECT_SKILLS = {
  ts: {
    title: "TypeScript",
    bg: "black",
    fg: "white",
    icon: <SiTypescript />,
  },
  next: {
    title: "Next.js",
    bg: "black",
    fg: "white",
    icon: <RiNextjsFill />,
  },
  react: {
    title: "React.js",
    bg: "black",
    fg: "white",
    icon: <RiReactjsFill />,
  },
  tailwind: {
    title: "Tailwind",
    bg: "black",
    fg: "white",
    icon: <SiTailwindcss />,
  },
  node: {
    title: "Node.js",
    bg: "black",
    fg: "white",
    icon: <RiNodejsFill />,
  },
  express: {
    title: "Express",
    bg: "black",
    fg: "white",
    icon: <SiExpress />,
  },
  python: {
    title: "Python",
    bg: "black",
    fg: "white",
    icon: <SiPython />,
  },
  postgres: {
    title: "PostgreSQL",
    bg: "black",
    fg: "white",
    icon: <SiPostgresql />,
  },
  mongo: {
    title: "MongoDB",
    bg: "black",
    fg: "white",
    icon: <SiMongodb />,
  },
} satisfies Record<string, Skill>;

export type Project = {
  id: string;
  category: string;
  title: string;
  labels: string[];
  src: string;
  mediaType?: "image" | "video";
  screenshots: string[];
  skills: { frontend: Skill[]; backend: Skill[] };
  content: ReactNode;
  github?: string;
  live: string;
};

export const PROJECT_TEMPLATE: Project = {
  id: "new-project-id",
  category: "Project category",
  title: "New Project Title",
  labels: ["Project Type"],
  src: "/assets/projects/new-project/landing.png",
  screenshots: ["landing.png"],
  live: "https://example.com",
  github: "https://github.com/your-name/your-project",
  skills: {
    frontend: [
      PROJECT_SKILLS.ts,
      PROJECT_SKILLS.next,
      PROJECT_SKILLS.react,
      PROJECT_SKILLS.tailwind,
    ],
    backend: [
      PROJECT_SKILLS.node,
      PROJECT_SKILLS.express,
      PROJECT_SKILLS.postgres,
    ],
  },
  content: (
    <div>
      <TypographyP className="font-mono">
        Write a short overview of the project, the problem it solves, and the
        impact it had.
      </TypographyP>
      <ProjectsLinks
        live="https://example.com"
        repo="https://github.com/your-name/your-project"
      />
      <TypographyH3 className="my-4 mt-8">Feature Section</TypographyH3>
      <p className="font-mono mb-2">
        Describe an important feature, technical decision, or result.
      </p>
      <SlideShow images={["/assets/projects/new-project/landing.png"]} />
    </div>
  ),
};

const projects: Project[] = [
  {
    id: "distributed-kv-store",
    category: "Software Development",
    title: "Distributed KV Store",
    labels: ["Cloud", "Distributed Systems"],
    src: "/assets/projects/distributed-kv-store/cover.png",
    screenshots: [],
    live: "https://github.com/anhour-xyz/distributed-kv-store-with-raft-consensus",
    github: "https://github.com/anhour-xyz/distributed-kv-store-with-raft-consensus",
    skills: { frontend: [], backend: [] },
    content: (
      <div>
        <TypographyP className="font-mono">
          A distributed key-value store built around the Raft consensus
          algorithm for replicated, fault-tolerant state.
        </TypographyP>
        <ProjectsLinks
          live="https://github.com/anhour-xyz/distributed-kv-store-with-raft-consensus"
          repo="https://github.com/anhour-xyz/distributed-kv-store-with-raft-consensus"
        />
      </div>
    ),
  },
  {
    id: "ride-dispatch-system",
    category: "Software Development",
    title: "Ride Dispatch System",
    labels: ["Backend Service", "Frontend"],
    src: "/assets/projects/ride-dispatch/cover.png",
    screenshots: [],
    live: "https://github.com/anhour-xyz/microservice-ride-dispatch-system",
    github: "https://github.com/anhour-xyz/microservice-ride-dispatch-system",
    skills: { frontend: [], backend: [] },
    content: (
      <div>
        <TypographyP className="font-mono">
          A microservice-based dispatch system for coordinating ride requests,
          drivers, and trip assignments.
        </TypographyP>
        <ProjectsLinks
          live="https://github.com/anhour-xyz/microservice-ride-dispatch-system"
          repo="https://github.com/anhour-xyz/microservice-ride-dispatch-system"
        />
      </div>
    ),
  },
  {
    id: "event-ticketing-system",
    category: "Software Development",
    title: "Event Ticketing System",
    labels: ["Backend Service", "Frontend"],
    src: "/assets/projects/event-ticketing/cover.png",
    screenshots: [],
    live: "https://github.com/anhour-xyz/event-ticketing-management-system",
    github: "https://github.com/anhour-xyz/event-ticketing-management-system",
    skills: { frontend: [], backend: [] },
    content: (
      <div>
        <TypographyP className="font-mono">
          An event ticketing management system for publishing events and
          managing ticket availability and reservations.
        </TypographyP>
        <ProjectsLinks
          live="https://github.com/anhour-xyz/event-ticketing-management-system"
          repo="https://github.com/anhour-xyz/event-ticketing-management-system"
        />
      </div>
    ),
  },
  {
    id: "kubernetes-ec2-automator",
    category: "Software Development",
    title: "Kubernetes EC2 Automator",
    labels: ["Cloud", "DevOps", "Prometheus"],
    src: "/assets/projects/kubernetes-ec2-automator/cover.png",
    screenshots: [],
    live: "https://github.com/anhour-xyz/kubernetes-ec2-automator",
    github: "https://github.com/anhour-xyz/kubernetes-ec2-automator",
    skills: { frontend: [], backend: [] },
    content: (
      <div>
        <TypographyP className="font-mono">
          An automation project for running Kubernetes infrastructure on Amazon
          EC2.
        </TypographyP>
        <ProjectsLinks
          live="https://github.com/anhour-xyz/kubernetes-ec2-automator"
          repo="https://github.com/anhour-xyz/kubernetes-ec2-automator"
        />
      </div>
    ),
  },
  {
    id: "machine-learning",
    category: "Machine Learning/Deep Learning",
    title: "Machine Learning",
    labels: ["Supervised", "Unsupervised"],
    src: "/assets/projects/machine-learning/image.png",
    mediaType: "image",
    screenshots: [],
    live: "https://github.com/anhour-xyz/machine-learning",
    github: "https://github.com/anhour-xyz/machine-learning",
    skills: { frontend: [], backend: [] },
    content: (
      <div>
        <TypographyP className="font-mono">
          A machine learning project for supervised and unsupervised learning tasks.
        </TypographyP>
        <ProjectsLinks
          live="https://github.com/anhour-xyz/machine-learning"
          repo="https://github.com/anhour-xyz/machine-learning"
        />
      </div>
    ),
  },
  {
    id: "deep-learning",
    category: "Machine Learning/Deep Learning",
    title: "Deep Learning",
    labels: ["Neural Networks", "Transformer"],
    src: "/assets/projects/deep-learning/image.png",
    mediaType: "image",
    screenshots: [],
    live: "https://github.com/anhour-xyz/deep-learning",
    github: "https://github.com/anhour-xyz/deep-learning",
    skills: { frontend: [], backend: [] },
    content: (
      <div>
        <TypographyP className="font-mono">
          A deep learning project for training and evaluating neural networks.
        </TypographyP>
        <ProjectsLinks
          live="https://github.com/anhour-xyz/deep-learning"
          repo="https://github.com/anhour-xyz/deep-learning"
        />
      </div>
    ),
  },
  {
    id: "computer-vision",
    category: "Machine Learning/Deep Learning",
    title: "Computer Vision",
    labels: ["Detection", "Tracking"],
    src: "/assets/projects/ml-dl-project/cover.mov",
    mediaType: "video",
    screenshots: [],
    live: "https://github.com/anhour-xyz/vehicle-detection-tracking",
    github: "https://github.com/anhour-xyz/vehicle-detection-tracking",
    skills: { frontend: [], backend: [] },
    content: (
      <div>
        <TypographyP className="font-mono">
          A computer vision project for detecting and tracking multiple vehicles.
        </TypographyP>
        <ProjectsLinks
          live="https://github.com/anhour-xyz/vehicle-detection-tracking"
          repo="https://github.com/anhour-xyz/vehicle-detection-tracking"
        />
      </div>
    ),
  },
];

export default projects;
