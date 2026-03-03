function maskSensitiveContent() {

  const emailRegex = /\b[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Z]{2,}\b/i;
  const cardRegex = /\b\d{16}\b/;

  // 1️⃣ Replace in normal text nodes
  const walker = document.createTreeWalker(
    document.body,
    NodeFilter.SHOW_TEXT,
    null,
    false
  );

  let node;
  while (node = walker.nextNode()) {
    if (!node.nodeValue.trim()) continue;

    let text = node.nodeValue;
    let modified = false;

    if (emailRegex.test(text)) {
      text = text.replace(emailRegex, "****@****.com");
      modified = true;
    }

    if (cardRegex.test(text)) {
      text = text.replace(cardRegex, "**** **** **** ****");
      modified = true;
    }

    if (modified) {
      node.nodeValue = text;
    }
  }

  // 2️⃣ Replace in input & textarea
  document.querySelectorAll("input, textarea").forEach(field => {
    if (!field.value) return;

    if (emailRegex.test(field.value)) {
      field.value = field.value.replace(emailRegex, "****@****.com");
    }

    if (cardRegex.test(field.value)) {
      field.value = field.value.replace(cardRegex, "**** **** **** ****");
    }
  });

}

// Run once on load
maskSensitiveContent();