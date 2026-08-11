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

        const response = await fetch("/ask", {
            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify({
                question: question
            })

        });

        const data = await response.json();

        answer.textContent = data.answer;

    } catch (error) {

        answer.textContent = "Something went wrong. Please try again.";

        console.log(error);

    }
   
});



// Clear Button Feature Start

clearBtn.addEventListener("click", function () {

    questionInput.value = "";

    answer.textContent = "Your answer will appear here...";

});

// Clear Button Feature End