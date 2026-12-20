function checkQuiz(){

event.preventDefault();
var score = 0;
var theForm = document.getElementById("quiz")

if (theForm.elements[0].value == "Lightning Mcqueen") {

  score = score + 1;
  console.log("1 working")
}

if (theForm.elements[1].value == "Owen Wilson") {

  score = score +1;
  console.log("2 working")
}

if (theForm.elements[2].value == "Dinoco") {
  score = score +1;
  console.log("3 working")
}

if (theForm.elements[3].value == "The year Pixar released it's first film") {
  score = score +1;
  console.log("4 working")
}

if (theForm.elements[4].value == "Mater") {
  score = score +1;
  console.log("5 working")
}

  if (theForm.elements[5].value == "Rust-Eze") {
    score = score +1;
    console.log("6 working")
  }

  if (theForm.elements[6].value == "Sally Carrera") {
    score = score +1;
    console.log("7 working")
  }

  if (theForm.elements[7].value == "Doc Hudson") {
    score = score +1;
    console.log("8 working")
  }

  if (theForm.elements[8].value == "A Ferrari") {
    score = score +1;
    console.log("9 working")
  }

  if (theForm.elements[9].value == "2006") {
    score = score +1;
    console.log("10 working")
  }

  console.log(score)
  document.getElementById("results").innerHTML = "Well done you scored: " +score; // this appends your score to the end paragraph elements
 }