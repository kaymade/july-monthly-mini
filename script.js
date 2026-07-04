const getIdeaButton = document.getElementById("get-idea-button");
const randomIdeaCard = document.getElementById("random-idea-card");
const randomIdeaTitle = randomIdeaCard.querySelector("h3");
const randomIdeaText = randomIdeaCard.querySelector("p");

const projectIdeas = [
    {
        title: "Character Counter",
        description: "Build a tiny tool that counts characters, words, or sentences from user input."
    },
    {
        title: "Tip Calculator",
        description: "Build a small tool that calculates tip amount and total bill from a user's input."
    },
    {
        title: "Habit Tracker",
        description: "Build a tiny tool that lets users mark off one simple habit each day."
    },
    {
        title: "Study Timer",
        description: "Create a simple timer for focused study or coding sessions."
    },
    {
        title: "Color Palette Generator",
        description: "Generate a small color palette for websites, themes, or design projects."
    },
    {
        title: "Markdown Preview Card",
        description: "Let users type simple markdown-style text and preview how it might look."
    },
    {
        title: "Bug Tracker",
        description: "Create a small board for logging bugs, fixes, and project notes."
    },
    {
        title: "Theme Preview Card",
        description: "Build a preview card that lets users test colors, fonts, and button styles."
    },
    {
        title: "Code Snippet Organizer",
        description: "Create a tool for storing small code snippets by language or topic."
    },
    {
        title: "Habit Analytics Dashboard",
        description: "Create a dashboard that tracks habit streaks, completions, and simple progress insights over time."
    },
    {
        title: "Tiny API Project",
        description: "Build a small API that provides basic functionality for a specific task."
    },
    {
        title: "Discord Bot Command Planner",
        description: "Create a planner for designing small Discord bot commands."
    }
];

let lastIdeaIndex = -1;

function showRandomIdea() {
    let randomIndex;

    do {
        randomIndex = Math.floor(Math.random() * projectIdeas.length);
    } while (randomIndex === lastIdeaIndex && projectIdeas.length > 1);

    const randomIdea = projectIdeas[randomIndex];

    randomIdeaTitle.textContent = randomIdea.title;
    randomIdeaText.textContent = randomIdea.description;

    localStorage.setItem("savedIdeaTitle", randomIdea.title);
    localStorage.setItem("savedIdeaDescription", randomIdea.description);

    lastIdeaIndex = randomIndex;
};

getIdeaButton.addEventListener("click", showRandomIdea);

const savedIdeaTitle = localStorage.getItem("savedIdeaTitle");
const savedIdeaDescription = localStorage.getItem("savedIdeaDescription");

if (savedIdeaTitle && savedIdeaDescription) {
    randomIdeaTitle.textContent = savedIdeaTitle;
    randomIdeaText.textContent = savedIdeaDescription;

    const savedIdeaIndex = projectIdeas.findIndex((idea) => idea.title === savedIdeaTitle);

    if (savedIdeaIndex !== -1) {
        lastIdeaIndex = savedIdeaIndex;
    }
}

const filterButtons = document.querySelectorAll(".filter-buttons button");
const projectCards = document.querySelectorAll(".project-card");

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const selectedFilter = button.dataset.filter;

    localStorage.setItem("selectedFilter", selectedFilter);
    applyFilter(selectedFilter);
  });
});

const checklistInputs = document.querySelectorAll('.checklist input[type="checkbox"]');

checklistInputs.forEach((checkbox) => {
    const savedState = localStorage.getItem(checkbox.id);

    if (savedState === "true") {
        checkbox.checked = true;
    }
});

checklistInputs.forEach((checkbox) => {
    checkbox.addEventListener("change", () => {
        localStorage.setItem(checkbox.id, checkbox.checked);
    });
});

const countdownNumber = document.getElementById("countdown-number");

function updateCountdown() {
    const deadline = new Date("2026-07-31T23:59:59");
    const today = new Date();

    const timeDifference = deadline - today;
    const daysLeft = Math.ceil(timeDifference / (1000 * 60 * 60 * 24));

    if (daysLeft >= 0) {
        countdownNumber.textContent = daysLeft;
    } else {
        countdownNumber.textContent = "0";
    }
}

function applyFilter(selectedFilter) {
  filterButtons.forEach((button) => {
    button.classList.remove("is-active");

    if (button.dataset.filter === selectedFilter) {
      button.classList.add("is-active");
    }
  });

  projectCards.forEach((card) => {
    const cardDifficulty = card.dataset.difficulty;

    if (selectedFilter === "all" || cardDifficulty === selectedFilter) {
      card.style.display = "block";
    } else {
      card.style.display = "none";
    }
  });
}

const savedFilter = localStorage.getItem("selectedFilter") || "all";
applyFilter(savedFilter);

updateCountdown();
