// Select all squares
const squares = document.querySelectorAll(".square");

// Add event listeners for each square
squares.forEach((sq, index) => {
  
  sq.addEventListener("mouseenter", () => {
    squares.forEach((item, i) => {
      if (i !== index) {
        item.style.backgroundColor = "#6F4E37";   // Coffee color
      } else {
        item.style.backgroundColor = "#E6E6FA";   // Keep hovered one Lavender
      }
    });
  });

  sq.addEventListener("mouseleave", () => {
    // Reset all to Lavender
    squares.forEach(item => {
      item.style.backgroundColor = "#E6E6FA";
    });
  });

});
