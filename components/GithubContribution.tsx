import { GitHubCalendar } from "react-github-calendar";

export default function GithubContribution() {
  return (
    <section className="py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-2xl md:text-3xl font-bold text-left text-foreground">
          GitHub Contribution
        </h2>
        <div className="mt-4 flex flex-col items-center justify-center overflow-x-auto">
          <GitHubCalendar username="shreyansh-singh74" />
        </div>
      </div>
    </section>
  );
}
