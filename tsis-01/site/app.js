(function () {
  "use strict";

  var dictionaries = window.PORTFOLIO_TRANSLATIONS;
  var languageButtons = document.querySelectorAll("[data-language]");
  var messageInput = document.getElementById("message-input");
  var validateButton = document.getElementById("validate-message");
  var feedback = document.getElementById("demo-feedback");
  var count = document.getElementById("message-count");
  var description = document.querySelector('meta[name="description"]');
  var runtimeFallback = document.getElementById("runtime-fallback");
  var currentLanguage = "en";
  var feedbackKey = "";

  if (!dictionaries) {
    languageButtons.forEach(function (button) {
      button.disabled = true;
    });
    if (messageInput) {
      messageInput.disabled = true;
    }
    if (validateButton) {
      validateButton.disabled = true;
    }
    if (runtimeFallback) {
      runtimeFallback.hidden = false;
    }
    return;
  }

  if (!messageInput || !validateButton || !feedback || !count || !description) {
    return;
  }

  function characterCount(value) {
    return Array.from(value).length;
  }

  function updateCount(dictionary) {
    count.textContent = dictionary.countTemplate.replace("{count}", String(characterCount(messageInput.value)));
  }

  function updateLocalizedElements(keyAttribute, dictionary, updateElement) {
    document.querySelectorAll("[" + keyAttribute + "]").forEach(function (element) {
      var key = element.getAttribute(keyAttribute);
      if (Object.prototype.hasOwnProperty.call(dictionary, key)) {
        updateElement(element, dictionary[key]);
      }
    });
  }

  function setLanguage(language) {
    var dictionary = dictionaries[language];
    if (!dictionary) {
      return;
    }

    currentLanguage = language;
    document.documentElement.lang = language;
    document.title = dictionary.pageTitle;
    description.content = dictionary.pageDescription;

    updateLocalizedElements("data-i18n", dictionary, function (element, value) {
      element.textContent = value;
    });

    updateLocalizedElements("data-i18n-aria", dictionary, function (element, value) {
      element.setAttribute("aria-label", value);
    });

    updateLocalizedElements("data-i18n-placeholder", dictionary, function (element, value) {
      element.setAttribute("placeholder", value);
    });

    languageButtons.forEach(function (button) {
      button.setAttribute("aria-pressed", String(button.getAttribute("data-language") === language));
    });

    updateCount(dictionary);
    if (feedbackKey) {
      feedback.textContent = dictionary[feedbackKey];
    }
  }

  languageButtons.forEach(function (button) {
    button.addEventListener("click", function () {
      setLanguage(button.getAttribute("data-language"));
    });
  });

  messageInput.addEventListener("input", function () {
    updateCount(dictionaries[currentLanguage]);
    feedback.textContent = "";
    feedback.classList.remove("is-error");
    feedbackKey = "";
    messageInput.removeAttribute("aria-invalid");
  });

  validateButton.addEventListener("click", function () {
    var length = characterCount(messageInput.value);
    if (!messageInput.value.trim()) {
      feedbackKey = "feedbackEmpty";
    } else if (length > 500) {
      feedbackKey = "feedbackTooLong";
    } else {
      feedbackKey = "feedbackValid";
    }

    var isInvalid = feedbackKey !== "feedbackValid";
    messageInput.setAttribute("aria-invalid", String(isInvalid));
    feedback.classList.toggle("is-error", isInvalid);
    feedback.textContent = dictionaries[currentLanguage][feedbackKey];
  });

  setLanguage("en");
}());
