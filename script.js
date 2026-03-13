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

searchForm.addEventListener("submit", async function (event) {
  event.preventDefault();

  const username = usernameInput.value.trim();

  if (username === "") {
    showMessage("Please enter a GitHub username.");
    return;
  }

  showMessage("Searching user...");
  profileSection.classList.add("hidden");
  reposList.innerHTML = "";

  try {
    const userResponse = await fetch(`https://api.github.com/users/${username}`);

    if (!userResponse.ok) {
      throw new Error("User not found");
    }

    const userData = await userResponse.json();

    const reposResponse = await fetch(userData.repos_url);
    const reposData = await reposResponse.json();

    displayProfile(userData);
    displayRepositories(reposData);

    showMessage("User found successfully.");
    profileSection.classList.remove("hidden");
  } catch (error) {
    showMessage("The user was not found. Please try another username.");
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

  repositories.slice(0, 6).forEach(function (repo) {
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