"use strict";
class DevCardManager {
    constructor(data) {
        this.data = data;
    }
    createCard(user) {
        return `
      <div class="card">
        <img src="${user.pictureUrl}" alt="${user.username}" width="100">
        <h2>${user.username}</h2>
        <p><strong>Experience:</strong> ${user.yearsExperience} years</p>
        <p><strong>Active:</strong> ${user.isActive ? "Yes" : "No"}</p>
        <p><strong>Email:</strong> <a href="${user.email}">${user.email.replace("mailto:", "")}</a></p>
        <p><strong>Phone:</strong> ${user.phone}</p>
        <p><strong>Skills:</strong></p>
        <ul>
          ${user.skills.map(skill => `<li>${skill}</li>`).join('')}
        </ul>
        <p><strong>Bio:</strong> ${user.bio}</p>
      </div>
    `;
    }
    displayCards() {
        const container = document.getElementById("display");
        if (container) {
            container.innerHTML = this.data.map(dev => this.createCard(dev)).join('');
        }
    }
}
// Fetch JSON file
fetch("devData.json")
    .then(response => response.json())
    .then(data => {
    const list = new DevCardManager(data);
    list.displayCards();
})
    .catch(error => console.error("Error loading JSON:", error));
