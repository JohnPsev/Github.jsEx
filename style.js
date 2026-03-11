function idYes(){
    let input=prompt("Are you wearing your id? yes/no");
    let Tinput=input.toLowerCase;
    let msg="you can enter";
if (Tinput == 'yes'){
    
    document.getElementById("demo").innerHTML=msg;
}else{
    
}
document.getElementById("demo").innerHTML=msg;
}

function oldYah(){
    let stud=prompt("Are you a student? yes/no");
    let old=prompt("Are you a senior citizen? yes/no");
    fare="You get Discount";
    farer="You get Standard";
    if(stud=='yes'|| old=='yes'){
        document.getElementById("demo1").innerHTML=fare;
    }else{
        document.getElementById("demo").innerHTML=farer;
    }
}
function Quiz(){
    let score=prompt("Whats your score?")

    if(score>=90 && score<=100){
    text="Excellent";
    document.getElementById("demo2").innerHTML=text;
    }else if(score>=75 && score <=89){
    text="Good Job";
    document.getElementById("demo2").innerHTML=text;
    }else if(score>=60 && score <=74){
    text="You passed";
    document.getElementById("demo2").innerHTML=text;
    }else{
    text="You need to review";
    document.getElementById("demo2").innerHTML=text;
    }
}
function ddata(){
    let choice=prompt("What data plan do you want?A → 1GB for 1 day B → 5GB for 7 days C → 10GB for 30 days")
    let Choise=choice.toUpperCase;

    switch(Choise) {
  case A:
    say="yaya";
    document.getElementById("demo3").innerHTML=text;
    break;
  case B:
    say="yay";
    document.getElementById("demo3").innerHTML=text;
    break;
    case C:
    say="ya";
    document.getElementById("demo3").innerHTML=text;
    break;
  default:
    
}
}
    

window.onload=function() {
        idYes();
        oldYah();
        Quiz();
        ddata();
    }

    