export const scrollDown = () => {
  console.log("scrolling");
  const scrollableElement = document.querySelector("main"); // Replace with the correct selector
  console.log(scrollableElement);
  scrollableElement &&
    scrollableElement.scrollTo({
      top: scrollableElement.scrollHeight - 1200, // Almost bottom
      behavior: "smooth",
    });
};
