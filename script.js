const APPLY_FORM_URL =
  "https://docs.google.com/forms/d/e/1FAIpQLSdVuieIZJqvapPKh1HGWwkLv6lFyeTy3ucUGSj47ThllNF8Zg/viewform?pli=1";

const sections = [
  {
    heading: "",
    links: [
      {
        label: "Apply Here - Submit Request",
        href: "#apply",
        action: "open-apply-modal",
        type: "apply",
        logo: "./apply-logo.png",
      },
    ],
  },
  {
    heading: "🔷 Official Contact Links 🔷",
    links: [
      {
        label: "Chat on WhatsApp - Fast Replies",
        href: "https://wa.me/12495898843",
        subLabel: "Business Account · +1 (249) 589-8843",
        type: "whatsapp",
        logo: "./whatsapp-logo.png",
      },
      {
        label: "Send an Email",
        href: "mailto:lindagarciaaa65200@gmail.com",
        subLabel: "Email · lindagarciaaa65200@gmail.com",
        type: "email",
        newTab: false,
        logo: "./email-logo.png",
      },
    ],
  },
  {
    heading: "🔷 Read Client Stories 🔷",
    links: [
      {
        label: "See What My Clients Say (Reviews)",
        href: "https://rhondahopkinsreviews.carrd.co",
        type: "reviews",
        subLabel: "Real move-in day experiences",
        logo: "./reviews-logo.png",
      },
    ],
    detail:
      "Real move-in day experiences from renters and rent-to-own clients who successfully secured housing opportunities through a guided and structured process based on availability and qualification factors.",
  },
];

const linksContainer = document.getElementById("linksContainer");
const statusMessage = document.getElementById("statusMessage");
const applyModal = document.getElementById("applyModal");
const closeApplyModalButton = document.getElementById("closeApplyModalButton");
const submitRentalRequestButton = document.getElementById("submitRentalRequestButton");
const shareApplyModalButton = document.getElementById("shareApplyModalButton");

function getLinkLeftIcon(type) {
  const iconMap = {
    apply: "fa-solid fa-file-signature",
    whatsapp: "fa-brands fa-whatsapp",
    email: "fa-solid fa-envelope",
    reviews: "fa-solid fa-star",
  };

  return iconMap[type] || "fa-solid fa-link";
}

function getLinkRightIcon(type) {
  const iconMap = {
    apply: "fa-solid fa-clipboard-check",
    whatsapp: "fa-brands fa-whatsapp",
    email: "fa-solid fa-paper-plane",
    reviews: "fa-solid fa-star",
  };

  return iconMap[type] || "fa-solid fa-arrow-up-right-from-square";
}

function getLinkAttributes(link) {
  const isActionLink = Boolean(link.action);
  if (isActionLink) return "";

  const openInNewTab = link.newTab !== false;
  return openInNewTab ? 'target="_blank" rel="noopener noreferrer"' : "";
}

function getLinkBadgeMarkup(link) {
  if (link.logo) {
    return `
      <span class="link-pill-icon link-pill-icon--image" aria-hidden="true">
        <img class="link-pill-logo" src="${link.logo}" alt="" />
      </span>
    `;
  }

  return `
    <span class="link-pill-icon" aria-hidden="true">
      <i class="${getLinkLeftIcon(link.type)}"></i>
    </span>
  `;
}

function renderPrimaryLinks() {
  const cards = sections
    .map((section) => {
      const heading = section.heading
        ? `<h2 class="section-heading">${section.heading}</h2>`
        : "";
      const links = section.links
        .map(
          (link) => `
            <a
              class="link-card link-card--${link.type || "default"}"
              href="${link.href}"
              ${link.action ? `data-action="${link.action}"` : ""}
              ${getLinkAttributes(link)}
            >
              ${getLinkBadgeMarkup(link)}
              <span class="link-copy">
                <span class="link-title">${link.label}</span>
                ${
                  link.subLabel
                    ? `<span class="link-subtitle">${link.subLabel}</span>`
                    : ""
                }
              </span>
              <i class="${getLinkRightIcon(link.type)} link-icon" aria-hidden="true"></i>
            </a>
          `
        )
        .join("");
      const detail = section.detail
        ? `<p class="section-detail">${section.detail}</p>`
        : "";

      return `
        <section class="link-section">
          ${heading}
          ${links}
          ${detail}
        </section>
      `;
    })
    .join("");

  linksContainer.innerHTML = cards;
}

function showStatus(text, timeoutMs = 2000) {
  statusMessage.textContent = text;
  if (!timeoutMs) return;
  setTimeout(() => {
    if (statusMessage.textContent === text) {
      statusMessage.textContent = "";
    }
  }, timeoutMs);
}

async function copyText(text) {
  if (navigator.clipboard && window.isSecureContext) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch (error) {
      // Continue to legacy fallback.
    }
  }

  const textArea = document.createElement("textarea");
  textArea.value = text;
  textArea.setAttribute("readonly", "");
  textArea.style.position = "absolute";
  textArea.style.left = "-9999px";
  document.body.appendChild(textArea);
  textArea.select();

  try {
    const copied = document.execCommand("copy");
    document.body.removeChild(textArea);
    return copied;
  } catch (error) {
    document.body.removeChild(textArea);
    return false;
  }
}

function openApplyModal() {
  applyModal.classList.add("is-open");
  applyModal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
}

function closeApplyModal() {
  applyModal.classList.remove("is-open");
  applyModal.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
}

async function shareApplyFormLink() {
  const shareData = {
    title: "Rental Request Form",
    text: "Submit your rental request form here.",
    url: APPLY_FORM_URL,
  };

  if (navigator.share) {
    try {
      await navigator.share(shareData);
      return;
    } catch (error) {
      if (error && error.name === "AbortError") return;
    }
  }

  const copied = await copyText(APPLY_FORM_URL);
  if (copied) {
    showStatus("Apply form link copied.");
    return;
  }

  window.prompt("Copy this apply form link:", APPLY_FORM_URL);
  showStatus("Apply link opened.");
}

function handleLinkActions(event) {
  const clickedLink = event.target.closest(".link-card");
  if (!clickedLink) return;

  if (clickedLink.dataset.action === "open-apply-modal") {
    event.preventDefault();
    openApplyModal();
  }
}

submitRentalRequestButton.href = APPLY_FORM_URL;
linksContainer.addEventListener("click", handleLinkActions);
closeApplyModalButton.addEventListener("click", closeApplyModal);
shareApplyModalButton.addEventListener("click", shareApplyFormLink);
applyModal.addEventListener("click", (event) => {
  if (event.target === applyModal) closeApplyModal();
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && applyModal.classList.contains("is-open")) {
    closeApplyModal();
  }
});
renderPrimaryLinks();
