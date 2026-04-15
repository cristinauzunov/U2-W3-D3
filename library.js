const API_URL = "https://striveschool-api.herokuapp.com/books";

const loadingState = document.getElementById("loading-state");
const errorState = document.getElementById("error-state");
const booksGrid = document.getElementById("books-grid");
const emptyState = document.getElementById("empty-state");



function checkEmpty() {
  if (booksGrid.querySelectorAll(".col").length === 0) {
    booksGrid.classList.add("d-none");
    emptyState.classList.remove("d-none");
  }
}

