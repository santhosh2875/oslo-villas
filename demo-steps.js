/* Calle Oslo: what each part of the page does when demo mode is on. Uses demo.js. */
(() => {
  "use strict";
  if (!window.Demo) return;
  const $ = (id) => document.getElementById(id);
  const all = (sel) => [...document.querySelectorAll(sel)];
  const Z = () => window.__oslo;

  Demo.add("hero", "Two villas: tap a name to switch. The whole page follows the villa you choose.", async (d) => {
    const names = all("#heroNames button");
    await d.click(names[1], 2600);
    await d.click(names[0], 2600);
  }, { stop() { Z().setVilla(0); } });

  Demo.add("pick", "Choose: tap a villa to open its card with the key numbers.", async (d) => {
    const cards = all(".pick-card");
    await d.click({ el: cards[1], fx: 0.5, fy: 0.3 }, 2400);
    await d.click({ el: cards[0], fx: 0.5, fy: 0.3 }, 2400);
  }, { stop() { Z().setVilla(0); } });

  Demo.add("plans", "Plans: pick a level, then a room. The plan moves to it and shows its size and a picture.", async (d) => {
    const z = Z();
    z.setLevel(0); z.selectRoom(-1);
    await d.wait(500);
    const room = (k) => all("#rooms button")[k];
    d.say("Plans: tap a room in the list.");
    await d.click(room(0), 2300);
    await d.click(room(1), 2300);
    d.say("Plans: or tap a dot on the drawing.");
    await d.click($("whole"), 900);
    await d.click(all("#dots .dot")[3], 2300);
    await d.click($("whole"), 700);
    d.say("Plans: switch to the basement.");
    await d.click(all("#levels button")[1], 1400);
    await d.click(room(0), 2200);
    await d.click(room(3), 2200);
    await d.click($("whole"), 800);
    await d.click(all("#levels button")[0], 900);
  }, { stop() { const z = Z(); z.setLevel(0); z.selectRoom(-1); } });

  Demo.add("gallery", "Rooms: pick a part of the house, then use the arrows or the small pictures.", async (d) => {
    const tabs = () => all("#galTabs button");
    await d.click(tabs()[0], 900);
    await d.click($("galNext"), 1700);
    await d.click($("galNext"), 1700);
    await d.click(tabs()[1], 1800);
    await d.click($("galNext"), 1700);
    await d.click(tabs()[3], 1800);
    const th = all("#galThumbs button");
    if (th[1]) await d.click(th[1], 1800);
    await d.click(tabs()[tabs().length - 1], 2000);
  }, { stop() { Z().setGroup(0); } });

  Demo.add("compare", "Numbers: the two villas side by side. Tap a name to switch.", async (d) => {
    const names = () => all("#cmpNames button");
    await d.wait(1600);
    await d.click(names()[1], 2600);
    await d.click(names()[0], 2200);
  }, { stop() { Z().setVilla(0); } });

  Demo.add("finishes", "Finishes: tap a line to see what is used, from floors to lighting.", async (d) => {
    const items = all("#finList .fin button");
    for (const k of [2, 3, 5, 6]) await d.click(items[k], 2000);
    await d.click(items[0], 1200);
  }, { stop() { const f = document.querySelector("#finList .fin"); if (f && !f.classList.contains("open")) f.firstElementChild.click(); } });

  Demo.add("location", "Place: Nueva Andalucía from above, the coast, and what is close by.");

  Demo.add("enquire", "Enquire: the buyer leaves their details and chooses a villa. The original PDFs are one tap away.", async (d) => {
    const f = $("form");
    f.reset(); $("formMsg").textContent = "";
    await d.type(f.first, "Anna");
    await d.type(f.last, "Lindqvist");
    await d.type(f.email, "anna@example.com", 40);
    await d.type(f.phone, "+46 70 000 00 00", 40);
    await d.click(f.villa, 300);
    f.villa.selectedIndex = 1; await d.wait(500);
    await d.click($("fButton"), 2600);
  }, { stop() { $("form").reset(); $("formMsg").textContent = ""; $("fVillaSel").selectedIndex = Z().S.v; } });
})();
