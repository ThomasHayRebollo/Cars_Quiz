function checkQuiz() {
  var score = 0;
  var theForm = document.getElementById("quiz");

  if (theForm.elements[0].value.trim().toLowerCase() == "lightning mcqueen") {
    score = score + 1;
  }

  if (theForm.elements[1].value.trim().toLowerCase() == "owen wilson") {
    score = score + 1;
  }

  if (theForm.elements[2].value.trim().toLowerCase() == "dinoco") {
    score = score + 1;
  }

  if (theForm.elements[3].value.trim().toLowerCase().includes("pixar")) {
    score = score + 1;
  }

  if (theForm.elements[4].value.trim().toLowerCase() == "mater") {
    score = score + 1;
  }

  if (theForm.elements[5].value.trim().toLowerCase() == "rust-eze") {
    score = score + 1;
  }

  if (theForm.elements[6].value.trim().toLowerCase() == "sally carrera") {
    score = score + 1;
  }

  if (theForm.elements[7].value.trim().toLowerCase() == "doc hudson") {
    score = score + 1;
  }

  if (theForm.elements[8].value.trim().toLowerCase().includes("ferrari")) {
    score = score + 1;
  }

  if (theForm.elements[9].value.trim() == "2006") {
    score = score + 1;
  }

  document.getElementById("results").innerHTML = "Well done! You scored: " + score + " / 10";
}
