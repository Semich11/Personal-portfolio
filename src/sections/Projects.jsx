import { ArrowUpRight, Github } from "lucide-react";
import { AnimatedBorderButton } from "@/components/AnimatedBorderButton";
const projects = [
  {
    title: "JSM Headphones Next.js + Sanity E-Commerce Store",
    description:
      "Developed a headless e-commerce storefront using Next.js (React) and Sanity CMS as the content backend. The application showcases dynamic data fetching, structured content from Sanity, component-based architecture, and responsive UI design. This project demonstrates my ability to build scalable, modern web applications with real-world capabilities such as product listing, content management integration, and production deployment.",
    image: "/jsm_phone.png",
    tags: ["Next.js", "Sanity", "Headless-CMS", "E-commerce", "CMS-integration"],
    link: "https://ecommerce-nextjs-sanity-one.vercel.app/",
    github: "https://github.com/Christopher04grit/ecommerce_next.js_sanity",
  },
  {
    title: "Finance Cap – Gamified Financial Inclusion Platform for Kids",
    description:"Developed a gamified financial inclusion platform aimed at introducing children to foundational financial literacy concepts such as saving, budgeting, and responsible spending. The system leverages interactive UI patterns and game mechanics to increase engagement and understanding.\nThis project reflects my interest in using technology to bridge the financial literacy gap among young users, especially in emerging markets.",
    
    image: "/projects/Finance_cap.png",
    tags: ["Next.js", "Authentication", "React-Dashboard", "Typescript", "Tailwind", "Progress tracking"],
    link: "https://finance-cap.vercel.app/",
    github: "https://github.com/Semich11/finance-cap",
  },
  {
    title: "React Word Puzzle Game (Assembly Endgame)",
    description:
      "Built a word puzzle game using React and Vite, focusing on dynamic UI updates, user interaction, and game logic. The application showcases practical skills in component organization, state handling with React hooks, and front-end development best practices.",
    image: "/projects/Assemly_Endgame.png",
    tags: ["Interactive UI", "State Management", "React Hooks", "Component-Based Architecture", "Conditional Rendering", "Event Handling"],
    link: "https://assembly-endgame-deployment.vercel.app/",
    github: "https://github.com/Semich11/Assembly_Endgame_Deployment",
  },
  {
    title: "Tenzies – Interactive Dice Game (React + Vite)",
    description:
      "Developed an interactive dice game using React and Vite, focusing on efficient state management and component reusability. Implemented dynamic rendering logic to track game state, win conditions, and user interactions. The project demonstrates practical understanding of React hooks, immutable state updates, and UI-driven logic.",
    image: "/projects/tenzies_game.png",
    tags: ["React", "State_management", "Hooks"],
    link: "https://deployed-tenzies.vercel.app/",
    github: "https://github.com/Semich11/Deployed_Tenzies",
  },
  
];

export const Projects = () => {
  return (
    <section id="projects" className="py-32 relative overflow-hidden">
      {/* Bg glows */}
      <div className="absolute top-1/4 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 left-0 w-64 h-64 bg-highlight/5 rounded-full blur-3xl" />
      <div className="container mx-auto px-6 relative z-10">
        {/* Section Header */}
        <div className="text-center mx-auto max-w-3xl mb-16">
          <span className="text-secondary-foreground text-sm font-medium tracking-wider uppercase animate-fade-in">
            Featured Work
          </span>
          <h2 className="text-4xl md:text-5xl font-bold mt-4 mb-6 animate-fade-in animation-delay-100 text-secondary-foreground">
            Projects that
            <span className="font-serif italic font-normal text-white">
              {" "}
              make an impact.
            </span>
          </h2>
          <p className="text-muted-foreground animate-fade-in animation-delay-200">
            A selection of my recent work, from complex web applications to
            innovative tools that solve real-world problems.
          </p>
        </div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project, idx) => (
            <div
              key={idx}
              className="group glass rounded-2xl overflow-hidden animate-fade-in md:row-span-1"
              style={{ animationDelay: `${(idx + 1) * 100}ms` }}
            >
              {/* Image */}
              <div className="relative overflow-hidden aspect-video">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div
                  className="absolute inset-0 
                bg-gradient-to-t from-card via-card/50
                 to-transparent opacity-60"
                />
                {/* Overlay Links */}
                <div className="absolute inset-0 flex items-center justify-center gap-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <a
                    href={project.link}
                    className="p-3 rounded-full glass hover:bg-primary hover:text-primary-foreground transition-all"
                  >
                    <ArrowUpRight className="w-5 h-5" />
                  </a>
                  <a
                    href={project.github}
                    className="p-3 rounded-full glass hover:bg-primary hover:text-primary-foreground transition-all"
                  >
                    <Github className="w-5 h-5" />
                  </a>
                </div>
              </div>

              {/* Content */}
              <div className="p-6 space-y-4">
                <div className="flex items-start justify-between">
                  <a href={project.link}>
                  <h3 className="text-xl font-semibold group-hover:text-primary transition-colors">
                    {project.title}
                  </h3>
                  </a>
                  
                  <a href={project.link}>
                  <ArrowUpRight
                    className="w-5 h-5 
                  text-muted-foreground group-hover:text-primary
                   group-hover:translate-x-1 
                   group-hover:-translate-y-1 transition-all"
                  />
                  </a>
                </div>
                <p className="text-muted-foreground text-sm" style={{ whiteSpace: "pre-line" }}>
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag, tagIdx) => (
                    <span
                      key={tagIdx}
                      className="px-4 py-1.5 rounded-full bg-surface text-xs font-medium border border-border/50 text-muted-foreground hover:border-primary/50 hover:text-primary transition-all duration-300"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* View All CTA */}
        {/* <div className="text-center mt-12 animate-fade-in animation-delay-500">
          <AnimatedBorderButton>
            View All Projects
            <ArrowUpRight className="w-5 h-5" />
          </AnimatedBorderButton>
        </div> */}
      </div>
    </section>
  );
};
