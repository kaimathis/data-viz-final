document.addEventListener("DOMContentLoaded", () => {
  const filterButtons = document.querySelectorAll(".filter-button");
  const timelineItems = document.querySelectorAll(".timeline-item");
  const filterStatus = document.querySelector("#filter-status");

  if (filterButtons.length === 0 || timelineItems.length === 0) {
    return;
  }

  filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const selectedFilter = button.dataset.filter;

      filterButtons.forEach((filterButton) => {
        const isSelected = filterButton === button;

        filterButton.classList.toggle("is-active", isSelected);
        filterButton.setAttribute("aria-pressed", String(isSelected));
      });

      let visibleItems = 0;

      timelineItems.forEach((item) => {
        const matchesFilter =
          selectedFilter === "all" ||
          item.dataset.stage === selectedFilter;

        item.hidden = !matchesFilter;

        if (matchesFilter) {
          visibleItems += 1;
        }
      });

      if (filterStatus) {
        const filterLabel =
          selectedFilter === "all" ? "all stages" : selectedFilter;

        filterStatus.textContent =
          `Showing ${visibleItems} timeline milestones for ${filterLabel}.`;
      }
    });
  });
});
