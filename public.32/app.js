function getValue(params) {
    const input = document.getElementById("inputresult");
    input.value += params;
}
function ClearAll() {
    const input = document.getElementById("inputresult");
    input.value = "";
}
function Backspace() {
    const input = document.getElementById("inputresult");
    input.value = input.value.slice(0, -1);
}
function Enter(){
    const input = document.getElementById("inputresult");
    let expression = input.value;

    try {
        let openBrackets = (expression.match(/\(/g) || []).length;
        let closeBrackets = (expression.match(/\)/g) || []).length;
        while (openBrackets > closeBrackets) {
            expression += ")";
            closeBrackets++;
        }

        expression = expression.replace(/(\d)\(/g, "$1*(");
        expression = expression.replace(/\)(\d)/g, ")*$1");

        let finalExpression = expression
            .replace(/sin\(/g, "Math.sin(")
            .replace(/cos\(/g, "Math.cos(")
            .replace(/tan\(/g, "Math.tan(")
            .replace(/log\(/g, "Math.log(");

        input.value = eval(finalExpression);
    } catch (error) {
        input.value = "Error";
        console.log(error);
    }
}


function sin() {
    var input = document.getElementById("inputresult");
    if (input.value) {
        input.value = Math.sin(eval(input.value) * Math.PI / 180);
    }
}
function cos() {
    var input = document.getElementById("inputresult");
    if (input.value) {
        input.value = Math.cos(eval(input.value) * Math.PI / 180);
    }
}
function tan() {
    var input = document.getElementById("inputresult");
    if (input.value) {
        input.value = Math.tan(eval(input.value) * Math.PI / 180);
    }
}
function squareRoot() {
    var input = document.getElementById("inputresult");
    if (input.value !== "") {
        input.value = Math.sqrt(Number(input.value));
    }
}

function square() {
    var input = document.getElementById("inputresult");
    if (input.value !== "") {
        input.value = Number(input.value) * Number(input.value);
    }
}

function expfunction() {
    var input = document.getElementById("inputresult");
    if (input.value !== "") {
        input.value = Math.exp(Number(input.value));
    }
}


