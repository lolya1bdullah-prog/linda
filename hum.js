function myfunction()
{
    var x=document.getElementById("mymenu");
    if (x.className==="menu"){
        x.className+="responsive";
    } else{
        x.className="menu";
    }
}