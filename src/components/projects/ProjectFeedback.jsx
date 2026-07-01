import { useEffect, useState } from "react";

const reactions = ["Interesting", "Clean Design", "Useful Project", "Great Idea"];
const storageKey = "portfolioProjectFeedback";

function readFeedback() {
  try {
    return JSON.parse(localStorage.getItem(storageKey)) || {};
  } catch {
    return {};
  }
}

export default function ProjectFeedback({ projectId }) {
  const [selected, setSelected] = useState("");

  useEffect(() => {
    setSelected(readFeedback()[projectId] || "");
  }, [projectId]);

  const chooseReaction = (reaction) => {
    const nextFeedback = readFeedback();
    const nextReaction = selected === reaction ? "" : reaction;

    if (nextReaction) {
      nextFeedback[projectId] = nextReaction;
    } else {
      delete nextFeedback[projectId];
    }

    localStorage.setItem(storageKey, JSON.stringify(nextFeedback));
    setSelected(nextReaction);
  };

  return (
    <div className="project-feedback" aria-label="Project feedback">
      {reactions.map((reaction) => (
        <button
          key={reaction}
          type="button"
          className={selected === reaction ? "active" : ""}
          onClick={() => chooseReaction(reaction)}
          aria-pressed={selected === reaction}
        >
          {reaction}
        </button>
      ))}
    </div>
  );
}
