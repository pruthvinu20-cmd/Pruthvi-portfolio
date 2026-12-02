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

        card.innerHTML = `
            <h3>${project.title}</h3>

            <p>${project.description}</p>

            <a href="${project.link}">View Project</a>
        `;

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
