var input1 = document.getElementById("input1");
var input2 = document.getElementById("input2");
var area1 = document.getElementById("area1");
var area2 = document.getElementById("area2");

window.addEventListener('load', function() {
  input1.value = 0;
  input2.value = 0;
});

area1.addEventListener( "animationend",  function() {
      area1.classList.remove("flipX");    
});

area2.addEventListener( "animationend",  function() {
      area2.classList.remove("flipX");    
});

function changeArea1() {
	area1.classList.add("flipX");
	area1.innerHTML = getArea(input1.value) + '"&#178';
}

function changeArea2() {
	area2.classList.add("flipX");
	let indivArea = getArea(input2.value);
	let combinedArea = indivArea * 2;
	area2.innerHTML = combinedArea.toFixed(2) + '"&#178';
}

function getArea(diameter) {
	let radius = diameter / 2;
	let area = Math.PI * (radius * radius);
	return (area.toFixed(2));
}