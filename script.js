const questionInput = document.getElementById("question");
const askBtn = document.getElementById("askBtn");
const answer = document.getElementById("answer");
const clearBtn = document.getElementById("clearBtn");

askBtn.addEventListener("click", async () => {

    const question = questionInput.value.trim();

    if (question === "") {
        answer.textContent = "Please enter your question.";
        return;
    }

    answer.textContent = "Thinking...";

    try {
        // Line 20: Localhost ki jagah Render backend URL update kiya gaya hai
        const response = await fetch("https://ask-gemini-d9ti.onrender.com/ask", {
            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify({
                question: question
            })
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.answer || "Something went wrong");
        }

        answer.textContent = data.answer;

    } catch (error) {

        answer.textContent = "Something went wrong. Please try again.";

        console.log(error);

    }

});


// Clear Button Feature

clearBtn.addEventListener("click", function () {

    questionInput.value = "";

    answer.textContent = "Your answer will appear here...";

});