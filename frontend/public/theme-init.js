try {
  if (localStorage.getItem("nostrom.theme") === "dark") {
    document.documentElement.dataset.theme = "dark";
    document.querySelector('meta[name="theme-color"]').content = "#08090a";
  }
} catch {
  // The default theme still works when browser storage is unavailable.
}
