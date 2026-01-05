import { GitHubCalendar } from "react-github-calendar";

export default function GithubContribution() {
  return (
    <div className="flex flex-col justify-center p-10">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-2xl font-bold text-left">Github Contribution</h1>
        <div className="flex flex-col justify-center items-center mt-4">
          <GitHubCalendar username="shreyansh-singh74" />
        </div>
      </div>
    </div>
  );
}
