# Little Margin | Mini E-Commerce App

**InternCircle · Fullstack Web Development · Project 05**

Little Margin is a fictional stationery shop with eight products. Browse by category, add items, change quantities, remove them, and preview an order. The checkout is a demonstration and collects no payment or personal details.

## Open the app

Extract the ZIP and open `index.html` in Chrome or Edge. For the same storage behavior as the published site, open the extracted folder with VS Code and run `index.html` using the Live Server extension. No package installation, API keys, or backend is required.

## Try the cart

1. Add a notebook twice and a pack of pens once. The subtotal should be ₹650, delivery ₹49, and total ₹699.
2. Add sticky notes. The subtotal and total should both be ₹770 because delivery is free from ₹750.
3. Open **Preview checkout**, verify the amounts, then close it with **Back to cart** or Escape.
4. Reload the same page. The quantities should still be present. Use **Remove** or reduce a quantity to zero to see the empty cart again.

## Files

| File | Contents |
| --- | --- |
| `index.html` | Page layout, cart table, and checkout dialog |
| `style.css` | Layout, mobile styles, and focus states |
| `app.js` | Eight products, category filters, cart, totals, checkout, and browser storage |
| `desk-editorial.png`, `product-catalogue.png` | Original generated demo product imagery |
| `TOTALS_NOTE.md` | Project choice and totals explanation for submission |
| `Shop_Desktop.png`, `Shop_Mobile.png`, `Shop_Checkout.png` | Browser screenshots |
| `Project_05_Report.pdf` | Summary, verification, and screenshots |

The cart uses product IDs as keys. Line totals and quantities are summed with `reduce`, and currency is formatted for INR. The checkout uses a native HTML dialog. [MDN Array.reduce](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/reduce) · [MDN dialog](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/dialog)

## Publish and submit

1. Upload the extracted files to a GitHub repository. Keep the HTML, CSS, JavaScript, and both product image files together at the root.
2. In **Settings → Pages**, choose **Deploy from a branch**, select the branch with your files and **/(root)**, then save. [GitHub Pages guide](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)
3. Open the published site and try one cart action. Submit the live app URL, GitHub repository URL, and the short note in `TOTALS_NOTE.md`.

<details>
<summary>Product image credits and prompts</summary>

Both images were generated for this demo using built-in image generation.

**Product catalogue**

> Use case: product-mockup. Asset: a single 4-column by 2-row contact sheet of eight fictional stationery product photos for a shop demo. Wide landscape format, preferably 2:1. Divide the picture into exactly 8 equal square or nearly square cells with perfectly straight invisible boundaries at x=25%,50%,75% and y=50%. No margins, gutters, text, logos, labels or borders. Each cell is its own color-blocked photo, with one centered product contained fully inside the central 68% of that cell, upper three-quarter view photographed at an identical angle and scale with crisp directional studio lighting and soft shadows. Top row left to right: (1) a closed lilac linen pocket notebook with rounded corners and a contrasting dark elastic strap, on a dusty lilac tabletop; (2) three red-orange capped gel pens neatly parallel and slightly diagonal, on pale cantaloupe; (3) a muted lime square sticky-note pad with one curled corner, on pale chartreuse; (4) a small amber-orange metal adjustable desk lamp against warm ivory. Bottom row left to right: (5) a tan cork pencil tray, a shallow rectangular tray with two grooves, on sandy beige; (6) two moss-green rolls of patterned washi tape, on muted pale sage; (7) a rust-red canvas pencil pouch with a brass zipper, on pink clay; (8) a thick sky-blue weekly planning pad with blank ruled columns without text, on light blue. Realistic editorial product photography for a boutique stationery brand, tactile materials, archive-quality composition.

**Desk editorial**

> Use case: product-mockup. Asset: wide editorial hero photograph for the right half of an online stationery demo. Top-down flat lay of a lavender linen pocket notebook with dark elastic, three red-orange gel pens, two patterned muted green washi rolls, and a lime square sticky-note pad on a saturated pale lilac desk. Use a visually art-directed composition, products angle across the frame with room between them, deliberately off-center diagonal arrangement, stylish soft shadows to lower right, late-morning studio sunlight, real textured materials, believable boutique retail photography, no people, no text or logos, no graphics or borders. 3:2 landscape. The entire panel is photographic, no large blank region needed.

</details>
