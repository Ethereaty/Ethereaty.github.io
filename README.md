# Qi Zhong

[Explore the two projects](https://ethereaty.github.io/) · [Nutus](https://github.com/Ethereaty/Nutus) · [Arkhe](https://github.com/Ethereaty/Arkhe)

This site presents two examples from public research software. The plots work locally without a server. Open `index.html` in a browser.

## Nutus

The frame control uses arena 1, source frames 46–134, from the [synthetic recording](https://github.com/Ethereaty/Nutus/blob/f2ff0f6/docs/figure-notes.md). Run the [bundled project](https://github.com/Ethereaty/Nutus/tree/f2ff0f6#try-it-on-the-two-dish-recording). In `example-results/DSC_demo/axes/arena_01.npz`, use `center` for positions, `v2` for the displayed path and columns 0 and 2 of `measures` for the original arc length and ratio. The native path is measured before resampling. Measuring the 50-point display path again in Studio gives slightly different ratios. A half-pixel offset aligns the contour and midline coordinates with the pixel centers used for centroids. The contour is simplified by at most 0.62 source pixels for display. The calibration is 0.01 mm per pixel. There is no study footage on this site.

## Arkhe

The diagrams show [two five-taxon trees](https://github.com/Ethereaty/Arkhe/blob/39b5fab/docs/readme-example/README.md#compare-the-two-runs) from public records. They preserve the branching order and internal support values. Line lengths are for layout. Neither run resolves the disputed branch.

The Nutus and Arkhe marks are from their respective repositories. The self-hosted fonts are Bitter and Source Sans 3. Their license files are in `fonts/`.
