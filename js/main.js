/* ==========================================================================
   GROUP M — DIGITAL PORTFOLIO (Web Technology 1 · CAT 2)
   File: js/main.js

   WHY THIS FILE EXISTS:
   This is a pure HTML assignment. HTML, links, tables, images and the iframe
   all work WITHOUT JavaScript. This small script only adds three helpful
   enhancements:
     1. A collapsible navigation menu on mobile phones.
     2. Automatic current year in the footer.
     3. Instant on-page feedback when someone submits the contact form or the
        GET poll (because a static HTML site has no backend database).
   Loaded in every page's <head> with: <script src="js/main.js" defer></script>
   ========================================================================== */

// Tell the CSS that JavaScript is available (used for the mobile menu).
document.documentElement.classList.add("js");

document.addEventListener("DOMContentLoaded", function () {
  /* ------------------------------------------------------------------------
     1. MOBILE NAVIGATION TOGGLE
     ------------------------------------------------------------------------ */
  const navToggle = document.getElementById("nav-toggle");
  const siteNav = document.getElementById("site-nav");

  if (navToggle && siteNav) {
    navToggle.addEventListener("click", function () {
      const isOpen = siteNav.classList.toggle("is-open");
      navToggle.setAttribute("aria-expanded", String(isOpen));
      navToggle.textContent = isOpen ? "Close ✕" : "Menu ☰";
    });
  }

  /* ------------------------------------------------------------------------
     2. FOOTER YEAR
     ------------------------------------------------------------------------ */
  const yearSlots = document.querySelectorAll("[data-current-year]");
  const currentYear = new Date().getFullYear();
  yearSlots.forEach(function (slot) {
    slot.textContent = String(currentYear);
  });

  /* ------------------------------------------------------------------------
     3. CONTACT FORM (contact.html)
     HTML5 attributes (required, type="email", minlength) do the validation.
     This handler displays a summary on the page and builds a real mailto:
     link so the message can also be sent from the user's email app.
     ------------------------------------------------------------------------ */
  const contactForm = document.getElementById("contact-form");
  const formResult = document.getElementById("form-result");

  if (contactForm && formResult) {
    contactForm.addEventListener("submit", function (event) {
      event.preventDefault();

      if (!contactForm.checkValidity()) {
        contactForm.reportValidity();
        return;
      }

      const data = new FormData(contactForm);
      const fullName = String(data.get("full_name") || "").trim();
      const email = String(data.get("email") || "").trim();
      const phone = String(data.get("phone") || "").trim();
      const preferredDate = String(data.get("preferred_date") || "").trim();
      const recipientSelect = contactForm.elements.namedItem("recipient");
      const recipientValue = String(data.get("recipient") || "group");
      const recipientLabel =
        recipientSelect instanceof HTMLSelectElement
          ? recipientSelect.options[recipientSelect.selectedIndex].text
          : recipientValue;
      const senderType = String(data.get("sender_type") || "Not specified");
      const interests = data.getAll("interests");
      const message = String(data.get("message") || "").trim();

      // Fill the confirmation panel using textContent (safe against HTML injection).
      document.getElementById("result-name").textContent = fullName;
      document.getElementById("result-email").textContent =
        email + (phone ? " · " + phone : "");
      document.getElementById("result-recipient").textContent = recipientLabel;
      document.getElementById("result-type").textContent =
        senderType + (preferredDate ? " · Preferred date: " + preferredDate : "");
      document.getElementById("result-interests").textContent =
        interests.length > 0 ? interests.join(", ") : "None selected";
      document.getElementById("result-message").textContent = message;

      // Build a working email link with the form contents pre-filled.
      const targetAddress =
        recipientValue === "group" ? "groupm.webtech@example.com" : recipientValue;
      const subject = "[Group M Portfolio] Message from " + fullName;
      const bodyLines = [
        "Hello " + recipientLabel + ",",
        "",
        message,
        "",
        "Sender: " + fullName + " (" + senderType + ")",
        "Email: " + email,
        phone ? "Phone: " + phone : "",
        preferredDate ? "Preferred meeting date: " + preferredDate : "",
        interests.length ? "Interests: " + interests.join(", ") : "",
      ].filter(Boolean);

      const mailtoLink = document.getElementById("mailto-link");
      if (mailtoLink) {
        mailtoLink.href =
          "mailto:" +
          encodeURIComponent(targetAddress) +
          "?subject=" +
          encodeURIComponent(subject) +
          "&body=" +
          encodeURIComponent(bodyLines.join("\n"));
      }

      formResult.hidden = false;
      formResult.scrollIntoView({ behavior: "smooth", block: "nearest" });
      formResult.focus();
    });

    contactForm.addEventListener("reset", function () {
      formResult.hidden = true;
    });
  }

  /* ------------------------------------------------------------------------
     4. QUICK POLL — DEMONSTRATES method="get" (contact.html)
     The poll form uses GET, so the browser puts the answers in the URL after
     a question mark, e.g. contact.html?next_topic=JavaScript&voter_name=Ali
     Here we read those URL parameters and show a thank-you note.
     ------------------------------------------------------------------------ */
  const pollResult = document.getElementById("poll-result");
  if (pollResult && window.location.search) {
    const params = new URLSearchParams(window.location.search);
    const topic = params.get("next_topic");
    const voter = params.get("voter_name");

    if (topic) {
      const voterText = voter ? voter.trim() + ", your" : "Your";
      document.getElementById("poll-message").textContent =
        "Thank you! " +
        voterText.charAt(0).toUpperCase() +
        voterText.slice(1) +
        ' vote for "' +
        topic +
        '" was submitted with method="get". Look at your browser address bar — ' +
        "the form answers are visible right after the ? symbol!";
      pollResult.hidden = false;
    }
  }
});
