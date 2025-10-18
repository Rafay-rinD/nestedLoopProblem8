for(var i=0; i<=3; i++){
    var num = "";
    for(var j=0; j<8; j++){
        if((i + j) % 2 === 0){
            num += "#";
        }else{
            num += ".";
        }
    }
    document.write(num + "<br>");
}