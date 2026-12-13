const quotes = [
    "'I can't believe it's not React!'",
    "'Joe has a ahh website' -Unknown",
    "'I'm zurpin' it.'",
    "'Every little helps.'",
    "'Ei'ton' roifles!'",
    "'Did you get the car you've been looking for?'",
    "'I'm gonna explode.'",
    "sudo pacman -syu opsec",
    "SQL needs to perish.",
    "PHP needs to perish.",
    "PHP and SQL both equally need to perish.",
    "NOT Starstrucken.",
    "My name is Walter Hartwell White.",
    "I live at 308 Negra Arroyo Lane, Albuquerque.",
    "Marlon fooled ASW!!!"
]

document.addEventListener("DOMContentLoaded", function() {
    const quoteBox = document.getElementById("randomquote")
    const item = quotes[Math.floor(Math.random() * quotes.length)]
    quoteBox.innerHTML = item
})
