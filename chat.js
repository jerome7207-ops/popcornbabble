/* Popcorn Babble demo chat. Scripted: buttons only, plus a callback form that opens the visitor's own email app. This page saves and sends nothing itself. */
(function () {
  "use strict";

  var EMAIL = "mailto:jw@popcornbabble.com?subject=I%20want%20a%20chat%20assistant%20on%20my%20website";

  // Each kind of business: a made-up example company and the questions its customers often ask.
  var TRADES = [
    {
      id: "fence", label: "Fences", company: "an example fence company",
      qa: [
        ["Do you fix gates that won't latch?", "Yes, gate repairs are one of our services. I can't quote a price in chat, but I can pass your name and number to the owner for a callback."],
        ["How much is a new fence?", "I can't give a price here, because it depends on the yard and the material. The owner gives you the price after seeing it. Want me to pass along a request?"],
        ["Do you build cedar and metal fences?", "Yes, both are on our list of services. If you tell me which one you're thinking about, I'll include it in your request."],
        ["Can someone come out this week?", "I can't promise a day. I can send your request to the owner now, and they'll call you about timing."]
      ]
    },
    {
      id: "plumb", label: "Plumbing", company: "an example plumbing company",
      qa: [
        ["My water heater is leaking. Can you help?", "Yes, we work on water heaters. If water is on the floor, turn off the valve on the cold line going into the heater. I'll send your request to the owner now."],
        ["Do you do after-hours calls?", "The office is closed right now. I can't promise someone tonight, but I can pass your number to the owner as urgent."],
        ["How much to unclog a drain?", "I can't quote a price in chat. The owner will go over cost when they call. What's the best number to reach you?"],
        ["Are you licensed?", "Yes. The license number is listed on our About page, and I can send you the link."]
      ]
    },
    {
      id: "hvac", label: "Air conditioning and heat", company: "an example air conditioning company",
      qa: [
        ["My AC is blowing warm air.", "Sorry about that. We do AC repair. I can't tell you what's wrong from here, but I can get your request to the owner right away."],
        ["Do you service my brand?", "We work on most major brands. Tell me the brand and I'll add it to your request so the owner knows before calling."],
        ["Do you offer a yearly tune-up?", "Yes, tune-ups are one of our services. I can pass along a request and the owner will go over what's included."],
        ["Can I get a quote for a new unit?", "I can't quote in chat, because it depends on the house. The owner gives quotes after a visit. Want me to send a request?"]
      ]
    },
    {
      id: "auto", label: "Auto repair", company: "an example auto repair shop",
      qa: [
        ["Do you do state inspections?", "Yes, inspections are on our list of services. I can't book a time for you, but I can pass your request to the shop."],
        ["My check engine light is on.", "We can look at that. I can't diagnose it in chat. Leave your name, number and the car's year and model, and the shop will call you."],
        ["What are your hours?", "We're open Monday to Friday, 8 to 5:30. We're closed right now, so I'll take a message if you'd like a call back."],
        ["How much are brakes?", "I can't quote a price here, because it depends on the car. The shop will give you a price before any work starts."]
      ]
    },
    {
      id: "roof", label: "Roofing", company: "an example roofing company",
      qa: [
        ["I have a leak after the storm.", "Sorry to hear that. We do leak repairs. I can't promise a time, but I'll mark your request as urgent for the owner."],
        ["Do you work with insurance claims?", "Yes, we help customers through the claim. The owner can explain how that works when they call."],
        ["Do you do free inspections?", "Roof inspections are one of our services. The owner will confirm the details when they call you back."],
        ["How long does a new roof take?", "It depends on the size of the roof and the weather, so I can't give you a number. The owner will tell you after seeing it."]
      ]
    },
    {
      id: "handy", label: "Handyman", company: "an example handyman business",
      qa: [
        ["Do you hang TVs and shelves?", "Yes, both are on our list of services. Tell me what you need hung and I'll add it to your request."],
        ["Can you fix a door that sticks?", "Yes, door repairs are something we do. I'll pass along your request and the owner will call you."],
        ["Is there a minimum charge?", "I can't give prices in chat. The owner will go over cost before any work starts."],
        ["Do you do small jobs?", "Yes. Send me a short list of what you need and I'll get it to the owner."]
      ]
    },
    {
      id: "dent", label: "Dentist", company: "an example dental office",
      qa: [
        ["Are you taking new patients?", "Yes, we welcome new patients. I can't book the visit myself, but I can pass your request to the front desk."],
        ["Do you take my insurance?", "We work with many plans. Tell me the name of yours and the front desk will confirm when they call."],
        ["I have a toothache. Can I be seen today?", "I'm sorry you're hurting. I can't promise a time, but I'll mark your request as urgent for the front desk. If you have swelling in your face or trouble breathing, go to an emergency room."],
        ["What are your hours?", "We're open Monday to Thursday, 8 to 5. The office is closed right now, so I'll take a message."]
      ]
    },
    {
      id: "groom", label: "Dog grooming", company: "an example dog groomer",
      qa: [
        ["Do you groom large dogs?", "Yes, we groom dogs of all sizes. Tell me the breed and I'll add it to your request."],
        ["What shots does my dog need?", "We ask for a current rabies shot. The groomer will go over anything else when they call."],
        ["How much is a bath and trim?", "I can't quote a price in chat, because it depends on the dog's size and coat. The groomer will give you the price before the visit."],
        ["Can I drop off Saturday?", "I can't confirm a day for you. I can pass your request along and the groomer will call about openings."]
      ]
    },
    {
      id: "builder", label: "Home builder", company: "an example home builder",
      qa: [
        ["Do you build on a lot I already own?", "Yes, building on your own lot is one of the options on our site. I can pass your details to the sales office so they can talk it through with you."],
        ["What does this floor plan cost?", "I can't give a price in chat, because it changes with the lot and the options you pick. The sales office will go over pricing with you."],
        ["Can I tour a model home?", "Model home hours are listed on our Visit page. I can't book a tour for you, but I can send your request to the sales office."],
        ["How long does a build take?", "It depends on the plan and the season, so I can't give you a number. The sales office can tell you what to expect."]
      ]
    },
    {
      id: "rental", label: "Rental listing", company: "an example rental property",
      qa: [
        ["Is this home still available?", "I can't confirm availability in chat. I can pass your name and number to the leasing office, and they'll tell you where it stands."],
        ["Are pets allowed?", "The pet policy is on the listing page, and I can send you the link. The leasing office can answer anything it doesn't cover."],
        ["How do I apply?", "The application link is on the listing page. I can't approve or review an application, but I can point you to the first step."],
        ["Can I see it this Saturday?", "I can't confirm a showing time. I'll send your request to the leasing office and they'll call you about openings."]
      ]
    },
    {
      id: "law", label: "Law office", company: "an example law office",
      qa: [
        ["Do you handle divorce cases?", "Yes, family law is one of the practice areas listed on our site. I can't give legal advice in chat, but I can pass your details to the office."],
        ["Do I have a case?", "I'm not able to give legal advice or tell you whether you have a case. Someone from the office would need to talk with you first. Want me to pass along a request?"],
        ["How much is a consultation?", "I can't quote fees in chat. The office will go over cost when they call you."],
        ["I have a court date this week.", "I can't promise a time, but I'll mark your request as urgent for the office. Please don't send private case details through this chat."]
      ]
    },
    {
      id: "coach", label: "Coaching", company: "an example coaching practice",
      qa: [
        ["What kind of coaching do you offer?", "The coaching programs are listed on our Services page, and I can send you the link. Tell me what you're looking for and I'll include it in your request."],
        ["How much is a session?", "I can't give prices in chat. The coach goes over programs and cost on a first call."],
        ["Can I book a first call?", "I can't confirm a time for you. I can pass your name and email to the coach, who will reply with openings."],
        ["Is coaching done online?", "Yes, online sessions are listed on our site. The coach can tell you how they work when you talk."]
      ]
    },
    {
      id: "nonprofit", label: "Nonprofit", company: "an example nonprofit",
      qa: [
        ["How can I volunteer?", "Thank you for asking. Volunteer options are on our Get Involved page. I can also pass your name and email to the volunteer lead."],
        ["How do I donate?", "The Donate page has the ways to give. I can't take a payment in chat, but I can send you the link."],
        ["When is your next event?", "Upcoming events are on our Events page. I can't confirm seats or sign you up, but I can point you to the page."],
        ["Who do I talk to about partnering?", "I can pass your request to the director. Leave your name, your organization and the best way to reach you."]
      ]
    }
  ];

  var ABOUT = [
    ["What does Popcorn Babble do?", "Two things. I check small-business websites for problems that cost you customers, and I set up a chat assistant like this one for your site."],
    ["Is this demo a real assistant?", "No. This demo is scripted, so it only knows the buttons you see. An assistant set up for a business answers from the information that business approves."],
    ["How much does it cost?", "Every site is different, so Jerome quotes each job. You'll know the price before any work starts."],
    ["What do you need from me?", "Just your web address. No logins and no passwords."]
  ];

  var root, panel, log, opts, launcher, open = false, started = false;

  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text) n.textContent = text;
    return n;
  }

  function say(who, text) {
    var row = el("div", "pbc-row pbc-" + who);
    row.appendChild(el("p", "pbc-bubble", text));
    log.appendChild(row);
    log.scrollTop = log.scrollHeight;
  }

  function note(text) {
    log.appendChild(el("p", "pbc-note", text));
    log.scrollTop = log.scrollHeight;
  }

  function setOptions(list) {
    opts.textContent = "";
    list.forEach(function (o) {
      var b;
      if (o.href) {
        b = el("a", "pbc-opt pbc-opt-strong", o.label);
        b.href = o.href;
      } else {
        b = el("button", "pbc-opt" + (o.quiet ? " pbc-opt-quiet" : "") + (o.strong ? " pbc-opt-strong" : ""), o.label);
        b.type = "button";
        b.addEventListener("click", o.go);
      }
      opts.appendChild(b);
    });
    var first = opts.querySelector("button, a");
    if (first && open) first.focus();
  }

  function home(first) {
    if (!first) say("bot", "Pick another kind of business, or ask about Popcorn Babble.");
    var list = TRADES.map(function (t) {
      return { label: t.label, go: function () { pickTrade(t); } };
    });
    list.push({ label: "About Popcorn Babble", go: pickAbout });
    list.push({ label: "Ask Jerome for a callback", strong: true, go: callback });
    setOptions(list);
  }

  function pickTrade(t) {
    say("user", t.label);
    say("bot", "Pretend this chat is on the website of " + t.company + ". These are questions its customers often ask. Tap one to see how the assistant answers.");
    note("Example business. The answers are samples, not real prices or hours.");
    tradeOptions(t);
  }

  function tradeOptions(t) {
    var list = t.qa.map(function (pair) {
      return { label: pair[0], go: function () { say("user", pair[0]); say("bot", pair[1]); tradeOptions(t); } };
    });
    list.push({ label: "I want this on my website", go: wantIt });
    list.push({ label: "Back to business types", quiet: true, go: function () { home(false); } });
    setOptions(list);
  }

  function pickAbout() {
    say("user", "About Popcorn Babble");
    say("bot", "Sure. What would you like to know?");
    aboutOptions();
  }

  function aboutOptions() {
    var list = ABOUT.map(function (pair) {
      return { label: pair[0], go: function () { say("user", pair[0]); say("bot", pair[1]); aboutOptions(); } };
    });
    list.push({ label: "I want this on my website", go: wantIt });
    list.push({ label: "Back to business types", quiet: true, go: function () { home(false); } });
    setOptions(list);
  }

  function wantIt() {
    say("user", "I want this on my website");
    say("bot", "Good. Email Jerome your web address and one line about your business, or leave a number and he'll call you. He replies himself.");
    setOptions([
      { label: "Ask Jerome for a callback", strong: true, go: callback },
      { label: "Email Jerome", href: EMAIL },
      { label: "Back to business types", quiet: true, go: function () { home(false); } }
    ]);
  }

  function field(form, id, label, type, auto, required) {
    var wrap = el("div", "pbc-field");
    var lab = el("label", "pbc-label", label);
    lab.htmlFor = id;
    var inp = el("input", "pbc-input");
    inp.id = id; inp.name = id; inp.type = type;
    if (auto) inp.autocomplete = auto;
    if (required) inp.required = true;
    wrap.appendChild(lab); wrap.appendChild(inp); form.appendChild(wrap);
    return inp;
  }

  function callback() {
    say("user", "Ask Jerome for a callback");
    say("bot", "Sure. Put in your name and the best number to reach you. Your web address helps too, but you can leave it blank.");
    opts.textContent = "";
    var form = el("form", "pbc-form");
    form.noValidate = true;
    var name = field(form, "pbc-name", "Your name", "text", "name", true);
    var phone = field(form, "pbc-phone", "Callback number", "tel", "tel", true);
    var site = field(form, "pbc-site", "Your web address (optional)", "text", "url", false);
    var err = el("p", "pbc-err");
    err.setAttribute("role", "alert");
    form.appendChild(err);
    form.appendChild(el("p", "pbc-note", "This opens your own email app with these details filled in. Nothing is sent until you press send there."));
    var send = el("button", "pbc-opt pbc-opt-strong", "Open my email to send it");
    send.type = "submit";
    form.appendChild(send);
    var back = el("button", "pbc-opt pbc-opt-quiet", "Back to business types");
    back.type = "button";
    back.addEventListener("click", function () { home(false); });
    form.appendChild(back);
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var n = name.value.trim(), ph = phone.value.trim(), w = site.value.trim();
      if (!n) { err.textContent = "Please put in your name."; name.focus(); return; }
      if (ph.replace(/\D/g, "").length < 7) { err.textContent = "Please put in a phone number with the area code."; phone.focus(); return; }
      err.textContent = "";
      var body = "Please call me back.\n\nName: " + n + "\nCallback number: " + ph + (w ? "\nWebsite: " + w : "") + "\n\nSent from the chat on popcornbabble.com";
      var link = "mailto:jw@popcornbabble.com?subject=" + encodeURIComponent("Callback request from " + n) + "&body=" + encodeURIComponent(body);
      say("user", "Name: " + n + ". Number: " + ph + ".");
      say("bot", "Your email app should open now with the message ready. Press send and Jerome will call you. If nothing opens, email jw@popcornbabble.com with your number.");
      setOptions([
        { label: "Open my email again", href: link },
        { label: "Back to business types", quiet: true, go: function () { home(false); } }
      ]);
      window.location.href = link;
    });
    opts.appendChild(form);
    if (open) name.focus();
  }

  function toggle(show) {
    open = show;
    panel.hidden = !show;
    launcher.setAttribute("aria-expanded", show ? "true" : "false");
    launcher.textContent = show ? "Close demo chat" : "Try the demo chat";
    if (show) {
      if (!started) {
        started = true;
        say("bot", "Hi. I'm a demo of the chat assistant Jerome sets up for local businesses. Pick a kind of business and I'll show you the questions it can answer.");
        home(true);
      }
      var first = opts.querySelector("button, a");
      if (first) first.focus();
    } else {
      launcher.focus();
    }
  }

  function build() {
    root = el("div", "pbc");

    panel = el("section", "pbc-panel");
    panel.id = "pbc-panel";
    panel.hidden = true;
    panel.setAttribute("role", "dialog");
    panel.setAttribute("aria-label", "Popcorn Babble demo chat");

    var head = el("div", "pbc-head");
    var titles = el("div", "pbc-titles");
    titles.appendChild(el("p", "pbc-title", "Popcorn Babble demo chat"));
    titles.appendChild(el("p", "pbc-sub", "Scripted demo. Tap a button to try it. Nothing you tap is saved."));
    var x = el("button", "pbc-x", "Close");
    x.type = "button";
    x.addEventListener("click", function () { toggle(false); });
    head.appendChild(titles);
    head.appendChild(x);

    log = el("div", "pbc-log");
    log.setAttribute("role", "log");
    log.setAttribute("aria-live", "polite");
    log.setAttribute("aria-label", "Conversation");
    log.tabIndex = 0;

    opts = el("div", "pbc-opts");
    opts.setAttribute("role", "group");
    opts.setAttribute("aria-label", "Choices");

    panel.appendChild(head);
    panel.appendChild(log);
    panel.appendChild(opts);

    launcher = el("button", "pbc-launch", "Try the demo chat");
    launcher.type = "button";
    launcher.setAttribute("aria-expanded", "false");
    launcher.setAttribute("aria-controls", "pbc-panel");
    launcher.addEventListener("click", function () { toggle(!open); });

    root.appendChild(panel);
    root.appendChild(launcher);
    document.body.appendChild(root);

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && open) toggle(false);
    });
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", build);
  else build();
})();
