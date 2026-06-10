const input = document.getElementById("input")


function reversedWord(str){
    return str.split("").reverse().join("")
 

}
function check(){
    const word = input.value ;
    const lenght = word.lenght;
    const reversed = reversedWord(word)

    if(reversed === word){
        alert(`${word} is a Palindrome word ✔`)
    }
    else(
        alert(`${word} is not a Palindrome word ❌`)
    )
    
    
   
}