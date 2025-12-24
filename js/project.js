const projects = {
  portal1: {
    title: "Website Redesign",
    type: "UI/UX & Frontend",
    problem: "Website lama tidak responsive dan sulit digunakan oleh user.",
    solution: "Melakukan redesign UI dengan pendekatan user-centered design.",
    tech: "HTML, CSS, JavaScript, Figma",
    demo: "#",
    repo: "#"
  },
  portal2: {
    title: "UI/UX Case Study",
    type: "UX Research",
    problem: "User kesulitan menemukan fitur utama aplikasi.",
    solution: "Menyusun user flow, wireframe, dan usability testing.",
    tech: "Figma, FigJam",
    demo: "#",
    repo: "#"
  }
};

// ambil parameter URL
const params = new URLSearchParams(window.location.search);
const key = params.get("project");

const data = projects[key];

if (data) {
  document.getElementById("projectTitle").textContent = data.title;
  document.getElementById("projectType").textContent = data.type;
  document.getElementById("projectProblem").textContent = data.problem;
  document.getElementById("projectSolution").textContent = data.solution;
  document.getElementById("projectTech").textContent = data.tech;
  document.getElementById("demoLink").href = data.demo;
  document.getElementById("repoLink").href = data.repo;
}
