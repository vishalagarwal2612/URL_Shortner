const GetShortLinks = async () => {
    try {
        const response = await fetch("/GetLinks");
        const Links = await response.json();
        const container = document.getElementById("linksList");
        container.innerHTML = "";
        if (Links.data.length == 0) {
            container.innerHTML = `<p class="no-links">No links found</p>`;
        } else {
            let index = 1;
            for (const Elem of Links.data) {
                const div = document.createElement("div");
                div.className = "link-item";
                const shortUrl = `${location.origin}/${Elem.ShortCode}`;
                const originalUrl = Elem.URL;
                div.innerHTML = `
                    <div class="link-row">
                        <div class="link-text">
                            <p><strong>${index}.</strong> <strong>Short:</strong> <a href="${originalUrl}" target="_blank">${shortUrl}</a></p>
                            <p><strong>Original:</strong> <a href="${originalUrl}" target="_blank">${originalUrl}</a></p>
                        </div>
                        <div class="action-buttons">
                            <button class="delete-btn" onclick="CopyLink('${shortUrl}')">📋</button>
                            <button class="delete-btn" onclick="window.location.href='/edit/${Elem.ShortCode}'">✏️</button>
                            <button class="delete-btn" onclick="DeleteLink('${Elem.ShortCode.replace(/'/g, "\\'")}')">🗑️</button>
                        </div>
                    </div>
                    <hr/>
                `;
                container.appendChild(div);
                index++;
            }
        }
    } catch (error) {
        const container = document.getElementById("linksList");
        container.innerHTML = `<p class="no-links">Error loading links.</p>`;
    }
};

const DeleteLink = async (shortcode) => {
    try {
        const response = await fetch("/DeleteLink", {
            method: "POST",
            headers: { "Content-type": "application/json" },
            body: JSON.stringify({ shortcode })
        });
        if (response.ok) await GetShortLinks();
    } catch (error) {
        console.log(error);
    }
};

const CopyLink = async (shortUrl) => {
    try {
        await navigator.clipboard.writeText(shortUrl);
        alert("Short link copied to clipboard!");
    } catch (err) {
        console.error("Failed to copy: ", err);
    }
};


const CheckAuth = async () => {
    const response = await fetch("/CheckAuth");
    const data = await response.json();
    if (!data.isLoggedIn) {
        const Elem = document.getElementById("logout");
        if (Elem) Elem.remove();
    } else {
        const Elem1 = document.getElementById("register");
        const Elem2 = document.getElementById("login");
        if (Elem1) Elem1.remove();
        if (Elem2) Elem2.remove();
    }
};

CheckAuth();
document.addEventListener("DOMContentLoaded", GetShortLinks);
