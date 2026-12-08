
// Scene navigation

let currentScene = 1;
let breathTimer;

function showScene(number) {
    document.getElementById("scene" + currentScene)
        .classList.remove("active");

    clearInterval(breathTimer);

    document.getElementById("breathCircle")
        .classList.remove("breathing");

    currentScene = number;

    document.getElementById("scene" + currentScene)
        .classList.add("active");

    document.getElementById("progress").textContent =
        "0" + currentScene + " / 06";

    window.scrollTo(0, 0);

    if (currentScene === 6) {
        document.getElementById("skipButton")
            .classList.add("hidden");
    }
}


// Scene 1: The Thought

document.getElementById("begin")
    .addEventListener("click", function () {
        showScene(2);
    });


// Scene 2: Overthinking

let thoughtCount = 0;

let worries = [
    "What if I fail?",
    "What if I'm not good enough?",
    "What if they judge me?",
    "What if I make the wrong choice?",
    "What if things never get better?",
    "What if I disappoint someone?",
    "What if I'm running out of time?",
    "What if I can't handle it?"
];

document.getElementById("whatIf")
    .addEventListener("click", function () {

        if (thoughtCount < worries.length) {

            let thought = document.createElement("span");

            thought.textContent = worries[thoughtCount];
            thought.classList.add("thought");

            document.getElementById("thoughts")
                .appendChild(thought);

            thoughtCount++;
        }

        if (thoughtCount >= 4) {
            document.getElementById("thoughtMessage")
                .textContent = "The thoughts are getting louder.";
        }

        if (thoughtCount === worries.length) {
            document.getElementById("thoughtMessage")
                .textContent =
                "Sometimes, thinking more doesn't bring us closer to an answer.";

            document.getElementById("whatIf").disabled = true;

            document.getElementById("next2")
                .classList.remove("hidden");
        }
    });

document.getElementById("next2")
    .addEventListener("click", function () {
        showScene(3);
    });


// Scene 3: Control

let controlCount = 0;

document.getElementById("controlButton")
    .addEventListener("click", function () {

        controlCount++;

        if (controlCount === 1) {
            this.style.top = "10%";
            this.style.left = "35%";
        } else if (controlCount === 2) {
            this.style.top = "65%";
            this.style.left = "60%";
        } else if (controlCount === 3) {
            this.style.top = "15%";
            this.style.left = "60%";
        } else {
            this.style.top = "65%";
            this.style.left = "40%";

            this.disabled = true;
            this.textContent = "Not everything.";

            document.getElementById("controlMessage")
                .textContent =
                "You don't have to control every outcome.";
        }
    });

document.getElementById("next3")
    .addEventListener("click", function () {
        showScene(4);
    });


// Scene 4: Breathe

let breathingStarted = false;
let breathingIn = true;

document.getElementById("breathCircle")
    .addEventListener("click", function () {

        if (breathingStarted === false) {

            breathingStarted = true;

            this.classList.add("breathing");
            this.textContent = "Breathe";

            document.getElementById("breathText")
                .textContent = "Breathe in gently.";

            breathTimer = setInterval(function () {

                if (breathingIn === true) {
                    document.getElementById("breathText")
                        .textContent = "Breathe out gently.";

                    breathingIn = false;
                } else {
                    document.getElementById("breathText")
                        .textContent = "Breathe in gently.";

                    breathingIn = true;
                }

            }, 4000);
        }
    });

document.getElementById("next4")
    .addEventListener("click", function () {
        showScene(5);
    });


// Scene 5: Letting Go

let releasedCount = 0;

let worryButtons = document.querySelectorAll(".worry");

worryButtons.forEach(function (button) {

    button.addEventListener("click", function () {

        if (button.dataset.control === "no") {

            button.classList.add("released");
            button.disabled = true;

            releasedCount++;

            document.getElementById("releaseMessage")
                .textContent =
                "You have let go of " + releasedCount +
                " out of 3 things.";

        } else {

            button.classList.add("keep");

            document.getElementById("releaseMessage")
                .textContent =
                "This is something you can focus on.";
        }

        if (releasedCount === 3) {

            document.getElementById("releaseMessage")
                .textContent =
                "Focus on what you can influence. Let the rest go.";

            document.getElementById("next5")
                .classList.remove("hidden");
        }
    });
});

document.getElementById("next5")
    .addEventListener("click", function () {
        showScene(6);
    });


// Scene 6: Restart the experience

document.getElementById("restart")
    .addEventListener("click", function () {
        location.reload();
    });


// Allow users to skip uncomfortable scenes

document.getElementById("skipButton")
    .addEventListener("click", function () {

        if (currentScene < 6) {
            showScene(currentScene + 1);
        }
    });
