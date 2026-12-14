# Colour check

The Atlas palette lives in [`css/tokens.css`](../css/tokens.css). We target at least 3:1 for meaningful graphical objects and 4.5:1 for normal text. The map uses the five-class [ColorBrewer Purples](https://colorbrewer2.org/#type=sequential&scheme=Purples&n=5) scale. The ranking uses a violet-grey fill. The bus-rate bars and bus category marks share the same colour.

## Vehicle types

| Type | Colour | Contrast on white | Contrast on the page background |
|---|---|---|---|
| Motorcycles | `#8e7ecf` | 3.48:1 | 3.21:1 |
| Passenger cars | `#55747f` | 5.01:1 | 4.63:1 |
| Trucks | `#b37b4b` | 3.59:1 | 3.31:1 |
| Buses | `#3e424c` | 10.06:1 | 9.29:1 |

In Assignment 2 trucks had 2.53:1 and buses 1.52:1 on white, and all four types were steps of one blue ramp.

## Text and other marks

| Token | Contrast on white |
|---|---|
| `--text-muted` | 7.55:1 |
| `--focus` | 8.47:1 |
| `--map-line` | 8.12:1 |
| `--control-border` | 5.00:1 |
| `--measure-bar` | 4.03:1 |

The three lightest map fills fall below 3:1 on white. A dark boundary marks the shape, and the ranking and table provide exact values. Map relative luminance decreases through all five bins (0.879, 0.600, 0.346, 0.175, 0.053). The class order also holds when shown in greyscale. Selection keeps the original fill on the chosen province and bar. Other active marks are desaturated without lowering opacity. Only the island filter fades provinces and removes them from the Tab order.

## Colour blindness and greyscale

Distance between each pair of vehicle colours (OKLab distance × 100; higher is easier to tell apart). The target is 15 for normal vision and 8 for simulated colour blindness. The last column is the contrast ratio between the two colours, which is what remains in greyscale.

| Pair | Normal | Protanopia | Deuteranopia | Tritanopia | Greyscale |
|---|---|---|---|---|---|
| Motorcycles and passenger cars | 15.2 | 12.8 | 12.6 | 10.9 | 1.44:1 |
| Motorcycles and trucks | 19.4 | 19.7 | 19.6 | 12.5 | 1.03:1 |
| Motorcycles and buses | 28.2 | 27.6 | 27.0 | 25.9 | 2.89:1 |
| Passenger cars and trucks | 16.1 | 10.9 | 15.4 | 18.5 | 1.40:1 |
| Passenger cars and buses | 16.3 | 17.1 | 15.9 | 16.4 | 2.01:1 |
| Trucks and buses | 27.4 | 23.5 | 28.0 | 28.1 | 2.80:1 |

Motorcycle and truck fills are close in greyscale (1.03:1). The composition bars have gaps, fixed segment order and printed shares. The map uses a solid selection ring and a dashed focus ring; the ranking uses a bold label and a side rule.

The table uses the Machado et al. (2009) matrices at full severity on linear sRGB, then measures separation in OKLab. Browser vision emulation checks the rendered view; these checks are not user testing with people who have colour vision deficiency. The [earlier colour-check image](colour-check.png) shows the previous palette.
