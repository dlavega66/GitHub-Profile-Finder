
// Obtener elementos del DOM necesarios para la búsqueda
const searchForm = document.getElementById("searchForm");
const usernameInput = document.getElementById("usernameInput");
const message = document.getElementById("message");
const profileSection = document.getElementById("profileSection");

const avatar = document.getElementById("avatar");
const nameElement = document.getElementById("name");
const loginElement = document.getElementById("login");
const bioElement = document.getElementById("bio");
const followersElement = document.getElementById("followers");
const followingElement = document.getElementById("following");
const reposCountElement = document.getElementById("reposCount");
const profileLink = document.getElementById("profileLink");
const reposList = document.getElementById("reposList");

// Evento que se ejecuta cuando el usuario envía el formulari
searchForm.addEventListener("submit", async function (event) {
  event.preventDefault();

  // Se obtiene el nombre de usuario escrito en el input
  const username = usernameInput.value.trim();

  if (username === "") {
    showMessage("Please enter a GitHub username.");
    return;
  }

  showMessage("Searching profile...");
  profileSection.classList.add("hidden");
  reposList.innerHTML = "";

  try {
    // Petición a la API de GitHub para obtener los datos del usuario
    const userResponse = await fetch(`https://api.github.com/users/${username}`);

    if (!userResponse.ok) {
      throw new Error("User not found");
    }

    const userData = await userResponse.json();

    const reposResponse = await fetch(
      `https://api.github.com/users/${username}/repos?sort=updated&per_page=6`
    );

    if (!reposResponse.ok) {
      throw new Error("Repositories not found");
    }

    const reposData = await reposResponse.json();

    // Mostrar la información del perfil en la interfaz
    // Mostrar algunos repositorios del usuario encontrado
    displayProfile(userData);
    displayRepositories(reposData);

    showMessage("Profile loaded successfully.");
    profileSection.classList.remove("hidden");
  } catch (error) {
    showMessage("User not found. Try another GitHub username.");
    profileSection.classList.add("hidden");
  }
});

function displayProfile(user) {
  avatar.src = user.avatar_url;
  avatar.alt = `${user.login} avatar`;
  nameElement.textContent = user.name || "No name available";
  loginElement.textContent = `@${user.login}`;
  bioElement.textContent = user.bio || "This user has no bio available.";
  followersElement.textContent = user.followers;
  followingElement.textContent = user.following;
  reposCountElement.textContent = user.public_repos;
  profileLink.href = user.html_url;
}

function displayRepositories(repositories) {
  reposList.innerHTML = "";

  if (repositories.length === 0) {
    reposList.innerHTML = "<p>This user has no public repositories.</p>";
    return;
  }

  repositories.forEach(function (repo) {
    const repoItem = document.createElement("div");
    repoItem.classList.add("repo-item");

    repoItem.innerHTML = `
      <a href="${repo.html_url}" target="_blank">${repo.name}</a>
      <p>${repo.description || "No description available."}</p>
    `;

    reposList.appendChild(repoItem);
  });
}

function showMessage(text) {
  message.textContent = text;
}

const bgVideo = document.getElementById("bgVideo");

if (bgVideo) {
  bgVideo.playbackRate = 0.4;
}