interface CohortMember {
  name: string;
  location: string;
  goals: string[];
  githubUrl?: string;
}

const me: CohortMember = {
  name: "Mohamed Gacal",
  location: "Your City, Your Country",
  goals: [
    "Master TypeScript and modern JavaScript",
    "Build and deploy a full-stack application",
    "Work confidently with Git, GitHub, and code reviews"
  ],
  githubUrl: "https://github.com/mohamedgacal77-gif"
};

function introduce(member: CohortMember): string {
  return `Hi, I'm ${member.name} from ${member.location}, and I'm learning full-stack engineering to ${member.goals.join(", ")}.`;
}

console.log(introduce(me));
