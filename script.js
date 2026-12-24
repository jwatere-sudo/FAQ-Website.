
const questions = document.querySelectorAll(".faq-question");

questions.forEach((question) => {
    question.addEventListener("click", () => {

        const currentItem = question.parentElement;
        const isOpen = currentItem.classList.contains("active");

        // Close all FAQ answers
        document.querySelectorAll(".faq-item").forEach((item) => {
            item.classList.remove("active");

            const button = item.querySelector(".faq-question");
            button.setAttribute("aria-expanded", "false");
            button.querySelector("span").textContent = "+";
        });

        // Open the selected answer
        if (!isOpen) {
            currentItem.classList.add("active");
            question.setAttribute("aria-expanded", "true");
            question.querySelector("span").textContent = "−";
        }
    });
});
