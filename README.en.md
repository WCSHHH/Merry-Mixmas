[![Merry Mixmas · A Christmas drink picker](docs/assets/cover.jpg)](https://wcshhh.github.io/Merry-Mixmas/)

# Merry Mixmas

**[Find a drink ↗](https://wcshhh.github.io/Merry-Mixmas/)** · [Interactive design notes in Chinese](https://wcshhh.github.io/Merry-Mixmas/story.html) · [中文](README.md) · [Credits and use](NOTICE.md)

Turn on the Christmas lights and twist a strip of orange peel over the ice. Choose a flavor, a strength and an occasion, then mix a drink with what you have on hand. Save a recipe card for next time or send a holiday wish to a friend.

The app runs in Chinese. Choose **开始调酒** to start, **无酒精** for a zero-proof drink, then **生成我的配方** to reveal it. Scroll past the instructions to **保存明信片** to make a card. No sign-in required.

| A night in | Friends are coming over | A half-open bottle of red |
| --- | --- | --- |
| [Spiced apple, zero proof](https://wcshhh.github.io/Merry-Mixmas/?flavor=spice&level=zero&scene=solo&version=original#recipe-panel) | [Cranberry fizz, convenience store](https://wcshhh.github.io/Merry-Mixmas/?flavor=fruit&level=light&scene=friends&version=store#recipe-panel) | [Pomegranate tonic, home pantry](https://wcshhh.github.io/Merry-Mixmas/?flavor=fruit&level=light&scene=solo&version=home#recipe-panel) |

## Design case study · Christmas in a Glass

<table>
<tr><td width="33%"><img src="portfolio/home.jpg" alt="Christmas landing screen"></td><td width="33%"><img src="portfolio/drink.jpg" alt="Pomegranate tonic recipe"></td><td width="33%"><img src="portfolio/wish.jpg" alt="Postcard editor"></td></tr>
<tr><td>Start with a single invitation</td><td>Find a drink for the moment</td><td>Write a message</td></tr>
</table>

<details>
<summary>Watch the mobile walkthrough</summary>

<img width="320" src="portfolio/demo.gif" alt="Picking a drink, comparing three ingredient lists and writing a postcard">

</details>

### Make the occasion matter

An early version sometimes suggested the same drink after a change of scene. Four flavors, four strengths and four occasions now lead to **64 distinct drinks**, including 16 zero-proof choices. The first screen keeps the result a surprise.

### Rebuild the flavor with ingredients at hand

Sweet vermouth contributes a wine base, botanical aromas and sweetness. In the home version of the pomegranate tonic, dry red wine, orange peel tea and brown sugar syrup take on those roles. Each drink has an original, home and convenience-store version with its own measurements and estimated strength. That gives 192 ingredient lists. Packaging and ingredient availability vary. The recipes have not all been taste-tested.

[![Christmas in a Glass · Open the interactive design notes](portfolio/story.jpg)](https://wcshhh.github.io/Merry-Mixmas/story.html)

[Try the four occasions in the design notes](https://wcshhh.github.io/Merry-Mixmas/story.html#choice). Keep the flavor fruity and the alcohol light. For a quiet film night, twist an orange peel over a pomegranate tonic. For a party, wait until everyone arrives to top the pineapple rum drinks with soda. The illustration, mixing tip and recipe link change together.

### Keep a taste of Christmas

Save the measurements and steps for the next batch, or write a few lines of your own on an illustrated postcard.

## Implementation

The [web app](docs/) uses HTML, CSS and vanilla JavaScript. [Recipe matching](docs/catalog.js) runs locally. [Canvas](docs/postcards.js) renders the PNG cards. Favorites stay in browser storage. Recipe links carry selection parameters and leave out personal messages.

Release checks cover all 64 combinations, 192 versions, 128 illustrations and 384 simulated card renders. Browser tests also exercise both PNG downloads. To preview with Python 3, run `python -m http.server 8080 --bind 127.0.0.1 --directory docs` from the repository root, then open `http://127.0.0.1:8080/`.

[<img src="docs/assets/qr.png" width="150" alt="Scan to try Merry Mixmas">](https://wcshhh.github.io/Merry-Mixmas/)

Product concept and art direction by [WCSHHH](https://github.com/WCSHHH). AI generated the illustrations and portions of the copy and assisted with development and testing. See [credits and usage](NOTICE.md#english).

For adults of legal drinking age. Never drink and drive.
