
let progress = 0;
let selectedCourse = "";

function startCourse(course) {
    selectedCourse = course;
    alert("You started " + course);
}

function completeLesson() {
    if (progress < 100) {
        progress += 20;
    }

    document.getElementById("bar").value = progress;

    document.getElementById("progressText").innerHTML =
        progress + "% Completed";
}

function getCertificate() {
    if (progress == 100 && selectedCourse != "") {
        alert("Congratulations! Your " +
        selectedCourse + " certificate is ready!");
        window.print();
    } else {
        alert("Please complete your course first!");
    }
}
