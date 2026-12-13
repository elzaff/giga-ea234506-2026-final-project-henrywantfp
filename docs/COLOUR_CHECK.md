# Colour check · M3

The colours are in `css/tokens.css`. The target is at least 3:1 for graphical objects and 4.5:1 for text.

## Vehicle types

| Type | Colour | Contrast on white | Contrast on the page background |
|---|---|---|---|
| Motorcycles | `#137e63` | 5.01:1 | 4.76:1 |
| Passenger cars | `#863709` | 8.19:1 | 7.78:1 |
| Trucks | `#909108` | 3.37:1 | 3.20:1 |
| Buses | `#cf48ab` | 4.06:1 | 3.86:1 |

In Assignment 2 trucks had 2.53:1 and buses 1.52:1 on white, and all four types were steps of one blue ramp.

## Text and other marks

| Token | Contrast on white |
|---|---|
| `--text-muted` | 7.11:1 |
| `--highlight` | 11.09:1 |
| `--map-line`, `--control-border` | 4.54:1 |

The two lightest map classes are below 3:1 on white by themselves. Every province therefore has a `--map-line` border.

## Colour blindness and greyscale

Distance between each pair of vehicle colours (OKLab distance × 100; higher is easier to tell apart). The target is 15 for normal vision and 8 for simulated colour blindness. The last column is the contrast ratio between the two colours, which is what remains in greyscale.

| Pair | Normal | Protanopia | Deuteranopia | Tritanopia | Greyscale |
|---|---|---|---|---|---|
| Motorcycles and passenger cars | 21.6 | 18.3 | 11.3 | 25.7 | 1.63:1 |
| Motorcycles and trucks | 16.1 | 12.5 | 16.2 | 15.5 | 1.49:1 |
| Motorcycles and buses | 31.2 | 13.3 | 11.3 | 28.7 | 1.23:1 |
| Passenger cars and trucks | 24.0 | 25.3 | 19.5 | 23.0 | 2.43:1 |
| Passenger cars and buses | 25.7 | 24.5 | 22.4 | 18.3 | 2.02:1 |
| Trucks and buses | 30.7 | 24.7 | 17.9 | 16.1 | 1.21:1 |

In greyscale, trucks and buses (1.21:1) and motorcycles and buses (1.23:1) are close. Colour is not the only cue: a 2 px gap separates the segments, their order is fixed, and every share is printed above its bar.

![Map, island groups and trend in normal vision, protanopia, deuteranopia, tritanopia and greyscale](colour-check.png)

**How it was made:** the page was rendered in Microsoft Edge with a colour matrix filter (Machado et al. 2009, full severity; relative luminance for greyscale). The header, ranking, detail panel and data table are hidden in the image. The map and trend come from the M2 branch, with the colours of this branch. This is a simulation; no person with colour blindness has tested the page yet.
