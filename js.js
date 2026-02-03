let count = 0;
let hasU1 = false;
let hasU2 = false;
let hasU3 = false;
let hasU4 = false;
let hasU5 = false;
let hasU6 = false;
let hasU7 = false;
let hasU8 = false;
let multiplier = 1;

function clicked(){
    count += multiplier;
    document.getElementById("status").innerHTML = count
    // if (multiplier == 1){
    //     pe = document.getElementById("plusEffect")
    //     pe.style.display = 'inline'
    // }
    // Part of a "plus-effect" that I couldn't get to work.
}

function buy(){
    if (count >=50 && hasU1 === false){
        count -= 5;
        document.getElementById("u1").innerHTML = "\"Better\" Button"
        f1 = document.getElementById("clicker")
        f1.style.border = '4px, cyan, outset'
        f1.style.padding = '6px'
        f1.style.fontVariant = 'small-caps'
        f1.style.color = 'darkgreen'
        f1.style.backgroundColor = 'pink'
        alert("You've purchased an upgrade.")
        multiplier = 2;
        hasU1 = true;
    }

    else if (count >=100 && hasU2 === false){
        count -= 10;
        document.getElementById("u2").innerHTML = "Clicker Slave"
        setInterval(function() {
            count ++
            document.getElementById("status").innerHTML = count;
        }, 1000);
        alert("You've purchased an upgrade.")
        hasU2 = true;
    }

    else if (count >=250 && hasU3 === false){
        count -= 25;
        document.getElementById("u3").innerHTML = "Easy Mode"
        multiplier = 3;
        alert("You've purchased an upgrade.")
        hasU3 = true;

    }

    else if (count >=390 && hasU4 === false){
        count -= 120;
        document.getElementById("u4").innerHTML = "Nothing useful"
        alert("You've purchased a downgrade.")
        f2 = document.getElementById("lv")
        f2.style.color = 'transparent'
        f2.style.backgroundImage = 'linear-gradient(to bottom, red, rgb(228, 149, 23))'
        f1 = document.getElementById("clicker")
        f1.style.border = '4px, black, outset'
        f1.style.borderRadius = '2px'
        f1.style.backgroundColor = 'white'
        hasU4 = true;
    }

    else if (count >=620 && hasU5 === false){
        count -= 250;
        document.getElementById("u5").innerHTML = "Free Gift"
        alert("You've purchased an opportunity.")
        window.open("https://www.linkedin.com/", "_blank")
        setInterval(function() {
            count ++
            document.getElementById("status").innerHTML = count;
        }, 900);
        hasU5 = true;
    }
    else if (count >=1000 && hasU6 === false){
        count -= 1000;
        document.getElementById("u6").innerHTML = "Mystery"
        alert("You've purchased something.")
        document.getElementById("lv").innerHTML = "Level: II"
        hasU6 = true;
        setInterval(function() {
            count += 2
            document.getElementById("status").innerHTML = count;
        }, 800);
        f2 = document.getElementById("lv")
        f2.style.backgroundImage = 'linear-gradient(to right, purple, darkblue)'
    }
    else if (count >=1800 && hasU7 === false){
        count -= 1400;
        document.getElementById("u6").innerHTML = "Mystery (2)"
        alert("You've purchased an upgrade.")
        document.getElementById("lv").innerHTML = "Level: II.5"
        f2 = document.getElementById("lv")
        f2.style.backgroundImage = 'linear-gradient(to right, rgba(79, 0, 164, 1), rgb(56, 56, 245))'
        hasU7 = true;
        multiplier = 4;
        document.getElementById("job").innerHTML = "<mark><i>Get a job.</i></mark>"
    }
    else if (count >=3000){
        alert("Hop off.")
    }
    else{
        alert("Too broke to get a new upgrade.")
    }
}