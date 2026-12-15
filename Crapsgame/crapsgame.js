
const crapsUsernameInput = "craps-username-input"
const crapsGameRegistrationPane = "craps-game-registration-pane"
const crapsMainSection = "craps-main-section"


function RegisterCrapsPlayer() {
    let crapsUsername = document.getElementById(crapsUsernameInput).value

    let firstCharIsDigitRegex = /^[0-9]|[^a-zA-Z0-9_]/g
    if (crapsUsername.length < 5 || firstCharIsDigitRegex.test(crapsUsername)) {
        alert("username must be at least 5 characters long alphanumeric and underscore only, no spaces, and cannot start with a number")
    } else {
        RemoveRegistrationPane()
        showMainGameSection()
    }
}

    function RemoveRegistrationPane() {
        document.getElementById("craps-game-registration-pane").style.display = "none"
        ShowGameMainSection()

    }

    function ShowGameMainSection() {
        document.getElementById("craps-main-section").style.display = "block"
    }
