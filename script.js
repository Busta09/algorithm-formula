function getTriangleArea(){
    let triBase = Number(document.getElementById("triangleBase").value);
    let triHeight = Number(document.getElementById("triangleHeight").value);
    let area = .5 * triBase * triHeight;
    let finalAnswer = document.getElementById("triAnswer");
    finalAnswer.innerHTML = area + "cm²";
}

function getSquareArea(){
    let squareLength = Number(document.getElementById("sqrLength").value)
    let area = squareLength * squareLength
    let finalAnswer = document.getElementById("sqrAnswer")
    finalAnswer.innerHTML = area + "cm²"
}

function getCircleArea(){
    let circleRadius = Number(document.getElementById("cirRadius").value);
    let area = 3.142 * circleRadius * circleRadius;
    let finalAnswer = document.getElementById("cirAnswer");
    finalAnswer.innerHTML = area + "cm²"
}

function getQuadrilateralArea(){
    let heightOne = Number(document.getElementById("heightA").value);
    let heightTwo = Number(document.getElementById("heightB").value);
    let addedHeight = heightOne + heightTwo;
    let diagonalLength = Number(document.getElementById("diagonalSide").value);
    let area = .5 * diagonalLength * addedHeight;
    let finalAnswer = document.getElementById("quadAnswer");
    finalAnswer.innerHTML = area + "cm²";
    
}

function getRhombusArea(){
    let diagonalOne = Number(document.getElementById("diagonalA").value);
    let diagonalTwo = Number(document.getElementById("diagonalB").value);
    let area = .5 * diagonalOne * diagonalTwo
    let finalAnswer = document.getElementById("rhomAnswer");
    finalAnswer.innerHTML = area + "cm²";
}

function getTrapeziumArea(){
    let sideA = Number(document.getElementById("sideOne").value);
    let sideB = Number(document.getElementById("sideTwo").value);
    let addedSide = sideA + sideB;
    let heightOne = Number(document.getElementById("heightSide").value);
    let area = .5 * addedSide * heightOne
    let finalAnswer = document.getElementById("trapAnswer");
    finalAnswer.innerHTML = area + "cm²";
}

function getParallelogramArea(){
    let baseLength = Number(document.getElementById("baseSide").value);
    let heightLength = Number(document.getElementById("heightSide").value);
    let area = baseLength * heightLength
    let finalAnswer = document.getElementById("paraAnswer");
    finalAnswer.innerHTML = area + "cm²";
}

function getBodyMassIndex(){
    let weightMass = Number(document.getElementById("weightSize").value);
    let heightMtrs = Number(document.getElementById("heightLength").value);
    let BMI = weightMass / heightMtrs;
    let finalAnswer = document.getElementById('bmiAnswer')
    finalAnswer.innerHTML = BMI + "kgm"
}