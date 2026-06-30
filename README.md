# QuizVibe - Frontend Mastery Assessment Platform

QuizVibe is an interactive, fully responsive Single Page Application (SPA) designed as a college exam project. Built with raw semantic HTML5, clean CSS3 typography layout, and vanilla JavaScript, it functions as an elegant examination client targeting frontend development skills (HTML, CSS, and JavaScript). 

The platform features an editorial, warm color palette ("Creamy Editorial Harmony") optimized for extended viewing comfort during testing, paired with an adaptive dark theme.

##  Key Features

*   **Single Page Application (SPA) Architecture:** Fluid view state transitions without browser reloads.
*   **Live Feedback System:** Instant visual answers reveal upon selecting an option (Green for Correct, Red for Incorrect) to encourage active learning.
*   **Dynamic Authentication Gateway:** Protects exam sessions by guiding unauthenticated users to a custom Sign-In screen.
*   **Thematic Design Schemes:** Two custom visual profiles tailored to protect brand hierarchy:
    *   **Light Profile:** Soft desert sand/cream hues (`#FAF8F5` / `#F7F4F0`).
    *   **Dark Profile:** Rich architectural espresso dark tones (`#1A1412` / `#221A15`).
*   **Dynamic UI Initial Avatar:** Reads the user's name upon registration and dynamically displays their capitalized first initial inside the header.
*   **Robust Core Question Engine:** Houses 4 completely distinct sets of 10 randomized, easy-to-medium difficulty frontend questions.
*   **Analytics Matrix Summary:** Compiles accurate performance tracking gauges including dynamic calculation of **Percentage Scores**, **Time Spent**, and explicit **Correct/Incorrect Counters**.

---

## 📂 File Architecture

The codebase is engineered cleanly across three simple, highly decoupled files to ensure high human readability and easy adjustments:

```text
├── index.html       # Dynamic SPA markup structures, modal inputs, and layout frames.
├── styles.css       # Unified style configurations, responsive metrics, and theme palettes.
└── script.js           # Question datasets, state managers, timer counters, and routing logic.
