const searchBtn = document.getElementById("search-btn");
const searchTitle = document.getElementById("search-title");
const searchLocation = document.getElementById("search-location");

function handleSearch() {
  const titleValue = searchTitle.value.trim().toLowerCase();
  const locationValue = searchLocation.value.trim().toLowerCase();

  const filteredJobs = jobs.filter((job) => {
    return (
      job.title.toLowerCase().includes(titleValue) &&
      job.location.toLowerCase().includes(locationValue)
    );
  });

  renderJobs(filteredJobs);
}

searchBtn.addEventListener("click", handleSearch);

[searchTitle, searchLocation].forEach((input) => {
  input.addEventListener("keydown", (e) => {
    if (e.key === "Enter") handleSearch();
  });
});