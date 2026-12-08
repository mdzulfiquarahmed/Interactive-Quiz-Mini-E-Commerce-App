# Project choice and totals

I chose the **mini e-commerce app** option and built Little Margin, a fictional stationery shop. The catalogue has eight products stored in a JavaScript array. Each has an ID, a name, a category, a numeric price in INR, and a product image description.

The cart stores quantities by product ID. For each item, its line amount is the unit price multiplied by the quantity. JavaScript adds the line amounts to get the subtotal. Delivery is ₹49 for a non-empty order below ₹750 and free from ₹750. The grand total is the subtotal plus delivery. An empty cart has no delivery fee.

For example, two ₹250 notebooks and one ₹150 pen pack have a subtotal of ₹650. With ₹49 delivery, the total is **₹699**. A ₹630 lamp and ₹120 sticky notes total **₹750** with free delivery.

The checkout dialog previews these amounts. It collects no payment or personal details.
