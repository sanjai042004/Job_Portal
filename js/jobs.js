const jobs = [
  {
    id: 1,
    title: "Frontend Developer",
    company: "Tech Solutions",
    location: "Chennai",
    salary: "$15,000 - $30,000",
    type: "Full-time",
    benefits: ["Paid Sick Leave"],
  },
  {
    id: 2,
    title: "Backend Developer",
    company: "Code Labs",
    location: "Coimbatore",
    salary: "$20,000 - $60,000",
    type: "Full-time",
    benefits: ["Health Insurance"],
  },
  {
    id: 3,
    title: "React Developer",
    company: "Cynosure Tech",
    location: "Chennai",
    salary: "$15,000 - $30,000",
    type: "Fresher",
    benefits: ["Provident Fund"],
  },
  {
    id: 4,
    title: "React Developer",
    company: "Innovate Tech",
    location: "Bangalore",
    salary: "$25,000 - $30,000",
    type: "Fresher",
    benefits: ["Provident Fund"],
  },
  {
    id: 5,
    title: "FullStack Developer",
    company: "Deloitte",
    location: "Hyderabad",
    salary: "$20,000 - $50,000",
    type: "Full-time",
    benefits: ["Provident Fund"],
  },
  {
    id: 6,
    title: "FullStack Developer (MERN)",
    company: "Cubernet Tech",
    location: "Chennai",
    salary: "$15,000 - $50,000",
    type: "Full-time",
    benefits: ["Paid Leave"],
  },
  {
    id: 7,
    title: "Python Developer",
    company: "Timing",
    location: "Hyderabad",
    salary: "$18,000 - $40,000",
    type: "Full-time",
    benefits: ["Provident Fund"],
  },
];

const jobsContainer = document.getElementById("jobs-container");
const jobDetails = document.getElementById("job-details");
const jobsLayout = document.querySelector(".jobs-layout");

function renderJobs(jobArray) {
  jobsContainer.innerHTML = "";
  jobsLayout.classList.remove("no-jobs");

  if (jobArray.length === 0) {
    jobsContainer.innerHTML = `
      <div class="no-results">
        <h3>No Jobs Found</h3>
        <p>Try changing your search keyword.</p>
      </div>
    `;
    jobDetails.innerHTML = "";
    jobsLayout.classList.add("no-jobs");
    return;
  }

  jobArray.forEach((job, index) => {
    const card = document.createElement("div");
    card.classList.add("job-card");

    card.innerHTML = `
      <div class="job-header">
        <div class="job-info">
          <div class="job-title">${job.title}</div>
          <div class="job-company">${job.company}</div>
          <div class="job-location">${job.location}</div>
        </div>
        <i class="fa-regular fa-bookmark save-icon"></i>
      </div>

      <div class="job-badges">
        <span class="badge salary">${job.salary}</span>
        <span class="badge">${job.type}</span>
        ${job.benefits.map(b => `<span class="badge">${b}</span>`).join("")}
      </div>
    `;

    card.addEventListener("click", () => {
      document
        .querySelectorAll(".job-card")
        .forEach(c => c.classList.remove("active"));

      card.classList.add("active");
      showJobDetails(job);
    });

    jobsContainer.appendChild(card);

    if (index === 0) {
      card.classList.add("active");
      showJobDetails(job);
    }
  });
}

function showJobDetails(job) {
  jobDetails.innerHTML = `
    <div class="details-header">
      <h2 class="details-title">${job.title}</h2>
      <p class="details-company">${job.company}</p>
      <p class="details-location">${job.location}</p>
    </div>

    <div class="details-meta">
      <span class="details-salary">${job.salary}</span>
      <span class="details-type">${job.type}</span>
    </div>

    <div class="details-benefits">
      ${job.benefits.map(b => `<span class="badge">${b}</span>`).join("")}
    </div>

    <button class="apply-btn">Apply Now</button>

    <hr class="details-divider" />

    <div class="details-description">
      <h3>Job Description</h3>
      <p>
        We are looking for a passionate developer who can work on modern web
        technologies and collaborate with cross-functional teams.
      </p>
    </div>
  `;
}

renderJobs(jobs);