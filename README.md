# Embroidery Stitch Path Planner

Arrange counted stitches on a grid, preview the reverse-side path, and estimate thread length by color.

[Open the browser app](https://surfingcoder.com/apps/embroidery-stitch-path-planner/)

![Browser capture of the working app](docs/demo.webp)

Start with the bundled pattern or edit cells on the eight-by-six grid. Tab to a cell and press Space or Enter to edit from the keyboard. Switch views to compare the visible stitches with the actual travel model.

## Run locally

From the repository root, run `python -m http.server 8000` and open [localhost:8000](http://localhost:8000/). All inputs are processed in the browser.

Use Nearest next cross to compare a local travel heuristic per color with the order in which you placed crosses. The design stays the same and the thread estimate reflects the selected route.

## Verify

Run `node --test` with Node.js 22 or newer.
