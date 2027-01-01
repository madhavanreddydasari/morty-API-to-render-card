
const characterList = document.getElementById("characterList");
const searchInput = document.getElementById("searchInput");
const message = document.getElementById("message");

// Function to get characters from API
async function searchCharacter() {

    const name = searchInput.value.trim();

    // Check empty input
    if (name === "") {
        message.innerText = "Please enter a character name!";
        characterList.innerHTML = "";
        return;
    }

    characterList.innerHTML = "";
    message.innerText = "Loading characters...";

    try {

        const response = await fetch(
            `https://rickandmortyapi.com/api/character/?name=${encodeURIComponent(name)}`
        );

        const data = await response.json();

        // Check if character is not found
        if (!response.ok) {
            throw new Error("Character not found! Try another name.");
        }

        message.innerText = "";

        // Display characters
        data.results.forEach(character => {

            const card = document.createElement("div");

            card.className = "card";

            card.innerHTML = `
                <img src="${character.image}" alt="${character.name}">

                <div class="card-info">
                    <h2>${character.name}</h2>
                    <p>Status: ${character.status}</p>
                    <p>Species: ${character.species}</p>
                    <p>Gender: ${character.gender}</p>
                    <p>Location: ${character.location.name}</p>
                </div>
            `;

            characterList.appendChild(card);

        });

    } catch (error) {

        message.innerText = error.message;
        characterList.innerHTML = "";

    }
}

// Load characters when page opens
async function loadCharacters() {

    searchInput.value = "";

    try {

        message.innerText = "Loading characters...";

        const response = await fetch(
            "https://rickandmortyapi.com/api/character"
        );

        if (!response.ok) {
            throw new Error("Unable to load characters!");
        }

        const data = await response.json();

        message.innerText = "";

        data.results.forEach(character => {

            const card = document.createElement("div");

            card.className = "card";

            card.innerHTML = `
                <img src="${character.image}" alt="${character.name}">

                <div class="card-info">
                    <h2>${character.name}</h2>
                    <p>Status: ${character.status}</p>
                    <p>Species: ${character.species}</p>
                    <p>Gender: ${character.gender}</p>
                    <p>Location: ${character.location.name}</p>
                </div>
            `;

            characterList.appendChild(card);

        });

    } catch (error) {

        message.innerText = error.message;

    }
}

loadCharacters();
