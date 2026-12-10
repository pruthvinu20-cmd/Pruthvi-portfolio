// -------------------- YOUR PROJECT CARDS --------------------

const projects = [
    {
        title: "CarbonWise-AI",
        description: "An AI-based environmental project.",
        tags: ["JavaScript"],
        link: "#"
    },
    {
        title: "Find Your People",
        description: "A platform to connect people by their interests.",
        tags: ["HTML/CSS"],
        link: "#"
    },
    {
        title: "Hospital Management System",
        description: "A Java and MySQL based project.",
        tags: ["Java", "MySQL"],
        link: "#"
    }
];

const projectList = document.querySelector("#project-list");

function renderProjects(filter = "All") {
    projectList.innerHTML = "";

    const filteredProjects = projects.filter(function(project) {
        return filter === "All" || project.tags.includes(filter);
    });

    filteredProjects.forEach(function(project) {
        const card = document.createElement("div");
        card.classList.add("card");

        const title = document.createElement("h3");
        title.textContent = project.title;

        const description = document.createElement("p");
        description.textContent = project.description;

        const link = document.createElement("a");
        link.href = project.link;
        link.textContent = "View Project";

        card.append(title, description, link);
        projectList.appendChild(card);
    });
}

renderProjects();

const filterButtons = document.querySelectorAll(".filter-btn");

filterButtons.forEach(function(button) {
    button.addEventListener("click", function() {
        const selectedFilter = button.dataset.filter;
        renderProjects(selectedFilter);

        filterButtons.forEach(function(btn) {
            btn.classList.remove("active");
        });

        button.classList.add("active");
    });
});

// -------------------- HAMBURGER MENU --------------------

const menuButton = document.querySelector("#menu-btn");
const navMenu = document.querySelector("#nav-menu");

menuButton.addEventListener("click", function() {
    navMenu.classList.toggle("open");

    const isOpen = navMenu.classList.contains("open");
    menuButton.setAttribute("aria-expanded", isOpen);
});

const navLinks = document.querySelectorAll("#nav-menu a");

navLinks.forEach(function(link) {
    link.addEventListener("click", function() {
        navMenu.classList.remove("open");
        menuButton.setAttribute("aria-expanded", "false");
    });
});

// -------------------- DARK MODE AND LIGHT MODE --------------------

const themeButton = document.querySelector("#theme-toggle");

function applyTheme(theme) {
    if (theme === "light") {
        document.body.classList.add("light");
        themeButton.textContent = "🌙 Dark Mode";
        themeButton.setAttribute("aria-label", "Switch to dark mode");
    } else {
        document.body.classList.remove("light");
        themeButton.textContent = "☀️ Light Mode";
        themeButton.setAttribute("aria-label", "Switch to light mode");
    }
}

// Read the saved theme. If no theme is saved, use dark mode.
const savedTheme = localStorage.getItem("portfolioTheme") || "dark";
applyTheme(savedTheme);

themeButton.addEventListener("click", function() {
    const isLight = document.body.classList.contains("light");
    const newTheme = isLight ? "dark" : "light";

    applyTheme(newTheme);
    localStorage.setItem("portfolioTheme", newTheme);
});

// -------------------- LIVE GITHUB REPOSITORIES --------------------

const githubUsername = "pruthvinu20-cmd";
const repoList = document.querySelector("#repo-list");
const repoStatus = document.querySelector("#repo-status");
const languageFilter = document.querySelector("#language-filter");

let githubRepos = [];

async function loadRepos() {
    repoStatus.textContent = "Loading...";
    repoList.innerHTML = "";

    try {
        const response = await fetch(
            `https://api.github.com/users/${githubUsername}/repos?sort=updated&per_page=100`
        );

        if (!response.ok) {
            throw new Error("GitHub could not provide repository data.");
        }

        const repos = await response.json();

        // Keep public repositories and show the most recently updated first.
        githubRepos = repos
            .filter(function(repo) {
                return !repo.fork;
            })
            .sort(function(a, b) {
                return new Date(b.updated_at) - new Date(a.updated_at);
            });

        if (githubRepos.length === 0) {
            repoStatus.textContent = "No public repositories were found.";
            return;
        }

        fillLanguageFilter(githubRepos);
        renderRepos();

        repoStatus.textContent = `Showing ${githubRepos.length} public repositories.`;
    } catch (error) {
        repoStatus.textContent =
            "Sorry, repositories could not be loaded. Please try again later.";
        console.error("GitHub API error:", error);
    }
}

function fillLanguageFilter(repos) {
    const languages = [];

    repos.forEach(function(repo) {
        if (repo.language && !languages.includes(repo.language)) {
            languages.push(repo.language);
        }
    });

    languages.sort();

    languages.forEach(function(language) {
        const option = document.createElement("option");
        option.value = language;
        option.textContent = language;
        languageFilter.appendChild(option);
    });
}

function renderRepos() {
    const selectedLanguage = languageFilter.value;

    const filteredRepos = githubRepos.filter(function(repo) {
        return selectedLanguage === "All" ||
            repo.language === selectedLanguage;
    });

    repoList.innerHTML = "";

    if (filteredRepos.length === 0) {
        repoStatus.textContent = "No repositories found for this language.";
        return;
    }

    repoStatus.textContent = `Showing ${filteredRepos.length} repositories.`;

    filteredRepos.forEach(function(repo) {
        const card = document.createElement("article");
        card.classList.add("repo-card");

        const title = document.createElement("h3");
        title.textContent = repo.name;

        const description = document.createElement("p");
        description.textContent = repo.description || "No description yet.";

        const details = document.createElement("div");
        details.classList.add("repo-details");

        const language = repo.language || "Not specified";
        details.textContent = `Language: ${language} | ⭐ Stars: ${repo.stargazers_count}`;

        const link = document.createElement("a");
        link.href = repo.html_url;
        link.textContent = "View on GitHub";
        link.target = "_blank";
        link.rel = "noopener noreferrer";

        card.append(title, description, details, link);
        repoList.appendChild(card);
    });
}

languageFilter.addEventListener("change", renderRepos);

// Start loading repositories when the page opens.
loadRepos();
