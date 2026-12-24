// The holiday wish list: sends the form to the game's server, which emails it to us (Server/WishBox.cs).
(() => {
  const form = document.getElementById("wish-form");
  if (!form) return;
  const button = form.querySelector("button"), say = document.getElementById("wish-say"), text = form.elements.wish, left = document.getElementById("wish-left");
  const mail = 'Email it to <a href="mailto:support@rainbowfudge.org?subject=1.4%20wish">support@rainbowfudge.org</a> instead.';
  const answers = {
    BadEmail: "That email doesn't look right. Check it and try again.",
    NoWish: "Write your wish first.",
    Already: "We already have a wish from this email. Got another? " + mail,
    Full: "The wish box is full for today. Try tomorrow, or email it to <a href=\"mailto:support@rainbowfudge.org?subject=1.4%20wish\">support@rainbowfudge.org</a>.",
    Down: "Your wish didn't send. " + mail,
  };
  const count = () => { left.textContent = `${text.value.length} / ${text.maxLength}`; };
  text.addEventListener("input", count);
  count();
  form.hidden = false;
  form.addEventListener("submit", async e => {
    e.preventDefault();
    if (button.disabled) return;
    button.disabled = true;
    button.textContent = "Sending…";
    say.textContent = "";
    let result = "Down";
    try {
      const f = form.elements;
      const reply = await fetch(form.action, {
        method: "POST", headers: { "Content-Type": "application/json" }, signal: AbortSignal.timeout(20000),
        body: JSON.stringify({ email: f.email.value, name: f.name.value, wish: text.value, website: f.website.value }),
      });
      if (reply.ok) result = (await reply.json()).result;
    } catch { /* offline, or the server is down */ }
    if (result === "Sent") {
      const done = document.getElementById("wish-done");
      form.hidden = true;
      done.hidden = false;
      done.focus();
      return;
    }
    // Only our own words above go in as HTML.
    say.innerHTML = answers[result] || answers.Down;
    button.disabled = false;
    button.textContent = "Send my wish";
  });
})();
