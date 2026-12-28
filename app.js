// JavaScript DOM Manipulation
// Chapter 08: 25 Practical Questions
// Each solution is kept in its own function so it can be tested independently.

// A. Changing HTML content and attributes

// Question 1
function question1() {
    document.getElementById("mainTitle").innerText = "Welcome to JavaScript DOM";
}

// Question 2
function question2() {
    document.getElementById("introText").textContent = "Practice DOM manipulation today.";
}

// Question 3
function question3() {
    document.getElementById("messageBox").innerHTML =
        "<strong>Learning JavaScript is fun!</strong>";
}

// Question 4
function question4() {
    document.getElementById("learnLink").setAttribute("class", "highlight");
}

// Question 5
function question5() {
    const link = document.getElementById("learnLink");
    document.getElementById("linkText").textContent = link.getAttribute("href");
}

// B. Changing CSS styles

// Question 6
function question6() {
    document.getElementById("aboutText").style.color = "blue";
}

// Question 7
function question7() {
    document.getElementById("noticeBox").style.backgroundColor = "lightgreen";
}

// Question 8
function question8() {
    const cards = document.getElementsByClassName("card");
    for (let i = 0; i < cards.length; i++) {
        cards[i].style.border = "3px dashed black";
    }
}

// Question 9
function question9() {
    const headings = document.getElementsByTagName("h2");
    for (let i = 0; i < headings.length; i++) {
        headings[i].style.fontStyle = "italic";
    }
}

// Question 10
function question10() {
    document.querySelector(".skill").style.color = "red";
}

// Question 11
function question11() {
    const skills = document.querySelectorAll(".skill");
    skills.forEach(function (skill) {
        skill.style.margin = "10px";
    });
}

// C. Adding, removing and replacing elements

// Question 12
function question12() {
    const newSkill = document.createElement("li");
    newSkill.textContent = "Python";
    document.getElementById("skillList").appendChild(newSkill);
}

// Question 13
function question13() {
    const noteBox = document.getElementById("noteBox");
    const oldNote = document.getElementById("oldNote");
    if (noteBox && oldNote) {
        noteBox.removeChild(oldNote);
    }
}

// Question 14
function question14() {
    const updateBox = document.getElementById("updateBox");
    const oldMessage = document.getElementById("oldMessage");

    if (updateBox && oldMessage) {
        const newMessage = document.createElement("p");
        newMessage.textContent = "Registration is now open.";
        updateBox.replaceChild(newMessage, oldMessage);
    }
}

// Question 15
function question15() {
    const skillList = document.getElementById("skillList");
    const cssSkill = document.getElementById("cssSkill");

    if (skillList && cssSkill) {
        const gitSkill = document.createElement("li");
        gitSkill.textContent = "Git";
        skillList.insertBefore(gitSkill, cssSkill);
    }
}

// D. Additional DOM practice

// Question 16
function question16() {
    const messageHTML = document.getElementById("messageBox").innerHTML;
    document.getElementById("linkText").textContent = messageHTML;
}

// Question 17
function question17() {
    document.getElementById("learnLink").style.textDecoration = "none";
}

// Question 18
function question18() {
    document.querySelector("p").textContent = "Welcome, web developers!";
}

// Question 19
function question19() {
    const cards = document.querySelectorAll("div.card");
    cards.forEach(function (card) {
        card.style.backgroundColor = "lightblue";
    });
}

// Question 20
function question20() {
    const paragraphs = document.getElementsByTagName("p");
    for (let i = 0; i < paragraphs.length; i++) {
        paragraphs[i].style.margin = "10px";
    }
}

// Question 21
function question21() {
    const aboutSection = document.getElementById("aboutSection");
    const paragraph = document.createElement("p");
    paragraph.textContent = "We offer beginner-friendly courses.";
    aboutSection.appendChild(paragraph);
}

// Question 22
function question22() {
    const jsSkill = document.getElementById("jsSkill");
    if (jsSkill) {
        jsSkill.remove();
    }
}

// Question 23
function question23() {
    const firstCard = document.querySelector("div.card");
    if (firstCard) {
        firstCard.remove();
    }
}

// Question 24
function question24() {
    const skillList = document.getElementById("skillList");
    const htmlSkill = document.getElementById("htmlSkill");

    if (skillList && htmlSkill) {
        const newSkill = document.createElement("li");
        newSkill.textContent = "Web Design";
        skillList.replaceChild(newSkill, htmlSkill);
    }
}

// Question 25
function question25() {
    const updateBox = document.getElementById("updateBox");
    const oldMessage = document.getElementById("oldMessage");

    if (updateBox && oldMessage) {
        const newMessage = document.createElement("p");
        newMessage.textContent = "Important update!";
        updateBox.insertBefore(newMessage, oldMessage);
    }
}

/*
Run all 25 questions in the original document.
Some questions intentionally target the same element, so their order matters:
- Q25 runs before Q14 because Q14 replaces #oldMessage.
- Q18 runs after Q2, so its paragraph text becomes the final visible text.
- Q16 runs after Q3, so it displays the HTML created in Q3 as plain text.
*/
function runAllQuestions() {
    question1();
    question2();
    question3();
    question4();
    question5();
    question6();
    question7();
    question8();
    question9();
    question10();
    question11();
    question12();
    question13();
    question15();
    question16();
    question17();
    question18();
    question19();
    question20();
    question21();
    question22();
    question23();
    question24();
    question25();
    question14();
}

// Execute the complete set when the page has loaded.
if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", runAllQuestions);
} else {
    runAllQuestions();
}
