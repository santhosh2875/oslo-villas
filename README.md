# Calle Oslo · Satori Villa and Zen Villa

A one-page site for two neighbouring villas in Nueva Andalucía, Marbella. Pick a villa and the whole
page follows it — pictures, plans and numbers. Choose a level (ground floor or basement) and a room,
and the plan moves to that room and shows its size and a render; a gallery below shows the rooms.

Plain HTML, CSS and JavaScript. No build step and no dependencies.

## Run it
```bash
python -m http.server 5202
```
Then open http://localhost:5202. Add `?demo` to the address for the auto-play demo.

## Edit it
Everything the site says is in `config.js`: the two villas with their rooms, sizes, descriptions and
pictures. Positions are in percent of the picture they sit on; open the site with `?place` at the end
of the address and click on a plan to read a position.

## Files
```
index.html                 the page
styles.css                 all styles
config.js                  all the content
app.js                     villa picker, plans and room gallery
demo.js, demo-steps.js     the auto-play demo (?demo)
assets/plans/              the floor plans and their renders
assets/img/                the room pictures, large and small
```
