const filterButtons = document.querySelectorAll(".filter-button");
const timelineItems = document.querySelectorAll(".timeline-item");
const filterStatus = document.querySelector("#filter-status");

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const selectedFilter = button.dataset.filter;
    let visibleItems = 0;

    filterButtons.forEach((item) => {
      const isSelected = item === button;
      item.classList.toggle("is-active", isSelected);
      item.setAttribute("aria-pressed", String(isSelected));
    });

    timelineItems.forEach((item) => {
      const shouldShow =
        selectedFilter === "all" || item.dataset.stage === selectedFilter;

      item.hidden = !shouldShow;

      if (shouldShow) {
        visibleItems += 1;
      }
    });

    const label = selectedFilter === "all" ? "all stages" : selectedFilter;
    filterStatus.textContent =
      `Showing ${visibleItems} timeline milestones for ${label}.`;
  });
});
