export type Product = {
  name: string;
  method: string;
  farm: string;
  packSize: string;
  unit: string;
  price: number;
  sku: string;
  category: string;
};

export const products: Product[] = [
  { category: "Seasonal Specialty Items", name: "Dried Apples, Golden Delicious", method: "CONV, GAP", farm: "Deal Orchards", packSize: "3.25oz", unit: "Bag", price: 4.75, sku: "90303" },
  { category: "Seasonal Specialty Items", name: "Dried Apples, Granny Smith", method: "CONV, GAP", farm: "Deal Orchards", packSize: "3.25oz", unit: "Bag", price: 4.75, sku: "90301" },
  { category: "Seasonal Specialty Items", name: "Dried Apples, Pink Lady", method: "CONV, GAP", farm: "Deal Orchards", packSize: "3.25oz", unit: "Bag", price: 4.75, sku: "90302" },
  { category: "Vegetables", name: "Beets, Bulk", method: "CONV, GAP", farm: "Burch", packSize: "25#", unit: "Bulk", price: 18.00, sku: "20042" },
  { category: "Vegetables", name: "Cabbage, Green SD", method: "CONV, GAP", farm: "Moore's Produce Family Farm", packSize: "45#", unit: "Approx", price: 36.00, sku: "20008 - SD" },
  { category: "Vegetables", name: "Cabbage, Green", method: "CONV, GAP", farm: "Wise/ Fresh Pik / Burch", packSize: "45#", unit: "Approx", price: 20.00, sku: "20008" },
  { category: "Vegetables", name: "Cabbage, Red", method: "CONV, GAP", farm: "Burch/ Wise", packSize: "45#", unit: "Approx", price: 32.50, sku: "20011" },
  { category: "Vegetables", name: "Carrots, Topped SD", method: "CONV, GAP", farm: "Moore's Produce Family Farm", packSize: "1/2 Bushel", unit: "Case", price: 31.50, sku: "80010" },
  { category: "Vegetables", name: "Carrots, Mixed Color Bunch ORGANIC", method: "Cert Organic", farm: "Cottle Organics", packSize: "12ct", unit: "Bunch", price: 31.50, sku: "80030" },
  { category: "Vegetables", name: "Cucumber, English", method: "CONV, GAP", farm: "Fresh Pik", packSize: "24ct", unit: "Case", price: 71.00, sku: "20018" },
  { category: "Vegetables", name: "Greens, Collards- SD", method: "CONV, GAP", farm: "Moore's Produce Family Farm", packSize: "12ct", unit: "Bunch", price: 35.50, sku: "22012 - SD" },
  { category: "Vegetables", name: "Greens, Collards", method: "CONV, GAP", farm: "Wise/ Burch", packSize: "12ct", unit: "Bunch", price: 21.00, sku: "21101" },
  { category: "Vegetables", name: "Greens, Kale, Green Curly", method: "CONV, GAP", farm: "Fresh Pik", packSize: "18ct", unit: "Case", price: 21.00, sku: "21100" },
  { category: "Vegetables", name: "Greens, Kale Red ORGANIC", method: "Cert Organic", farm: "Cottle Organics / Rouse Farm", packSize: "24ct", unit: "Case", price: 36.50, sku: "80202" },
  { category: "Vegetables", name: "Greens, Mustard", method: "CONV, GAP", farm: "Burch", packSize: "18ct", unit: "Case", price: 24.00, sku: "21111" },
  { category: "Vegetables", name: "Greens, Turnip", method: "CONV, GAP", farm: "Burch", packSize: "20ct", unit: "Case", price: 24.00, sku: "21112" },
  { category: "Vegetables", name: "Lettuce, Living Bibb", method: "Hydro", farm: "Peak City Farm / Evergreen Farm", packSize: "12ct", unit: "Clam", price: 28.00, sku: "21020 - SF" },
  { category: "Vegetables", name: "Lettuce, Living Mixed Blend No Clamshells", method: "Hydro", farm: "Peak City Farm", packSize: "12ct", unit: "Heads", price: 30.50, sku: "21021 - SF" },
  { category: "Vegetables", name: "Onion, Green", method: "Cert Organic", farm: "Cottle Organics", packSize: "12ct", unit: "Bunch", price: 32.00, sku: "80250" },
  { category: "Vegetables", name: "Onion, Red", method: "CONV, GAP", farm: "L&M", packSize: "25#", unit: "Bulk", price: 28.50, sku: "24083" },
  { category: "Vegetables", name: "Onion, Yellow Medium", method: "CONV, GAP", farm: "L&M", packSize: "50#", unit: "Bulk", price: 25.50, sku: "24084" },
  { category: "Vegetables", name: "Potatoes, Red - SD", method: "CONV", farm: "Moore's Produce Family Farm", packSize: "50#", unit: "Case", price: 50.00, sku: "22025- SD" },
  { category: "Vegetables", name: "Potatoes, Red", method: "CONV, GAP", farm: "Nature's Way", packSize: "50#", unit: "Bulk", price: 27.00, sku: "22025" },
  { category: "Vegetables", name: "Potato, Fingerling", method: "CONV, GAP", farm: "Nature's Way", packSize: "50#", unit: "Case", price: 85.00, sku: "80102" },
  { category: "Vegetables", name: "Potatoes, Russet- SD", method: "CONV, GAP", farm: "Moore's Produce Family Farm", packSize: "50#", unit: "Case", price: 50.00, sku: "22011 - SD" },
  { category: "Vegetables", name: "Potatoes, Russet", method: "CONV, GAP", farm: "Nature's Way", packSize: "60ct", unit: "Case", price: 31.50, sku: "20625" },
  { category: "Vegetables", name: "Potatoes, Yukon Gold", method: "CONV, GAP", farm: "Nature's Way", packSize: "50#", unit: "Bulk", price: 27.00, sku: "20031" },
  { category: "Vegetables", name: "Rutabaga", method: "CONV, GAP", farm: "Wise Farm", packSize: "25#", unit: "Bulk", price: 23.50, sku: "20035" },
  { category: "Vegetables", name: "Squash, Acorn", method: "CONV, GAP", farm: "Fresh Pik", packSize: "1 1/9th Bushel", unit: "Case", price: 48.00, sku: "20001" },
  { category: "Vegetables", name: "Sweet Potatoes, Jumbo", method: "CONV, GAP", farm: "Wise Farm / Burch / Farm Fresh", packSize: "1 Bushel (40lb)", unit: "Case", price: 17.00, sku: "20016" },
  { category: "Vegetables", name: "Sweet Potatoes, Medium (50-60) ORGANIC", method: "Cert Organic", farm: "Nature's Way", packSize: "40#", unit: "Case", price: 42.50, sku: "80666" },
  { category: "Vegetables", name: "Sweet Potatoes, #2 ORGANIC", method: "Cert Organic", farm: "Nature's Way", packSize: "40#", unit: "Case", price: 29.25, sku: "20021" },
  { category: "Vegetables", name: "Sweet Potatoes, Medium (50-60) - SD", method: "CONV, GAP", farm: "Moore's Produce Family Farm", packSize: "40#", unit: "Case", price: 36.50, sku: "20014 - SD" },
  { category: "Vegetables", name: "Sweet Potatoes, Medium (50-60)", method: "CONV, GAP", farm: "Wise Farm", packSize: "1 Bushel (40lb)", unit: "Case", price: 26.00, sku: "20014" },
  { category: "Vegetables", name: "Sweet Potatoes, White", method: "CONV, GAP", farm: "Nature's Way", packSize: "20#", unit: "Bulk", price: 27.00, sku: "20146" },
  { category: "Vegetables", name: "Sweet Potatoes, Purple", method: "CONV, GAP", farm: "Nature's Way", packSize: "40#", unit: "Bulk", price: 46.50, sku: "20145" },
  { category: "Vegetables", name: "Sweet Potatoes, #2", method: "CONV, GAP", farm: "Nature's Way", packSize: "40#", unit: "Bulk", price: 11.00, sku: "20020" },
  { category: "Vegetables", name: "Tomatoes, Grape/Cherry Red", method: "CONV, GAP", farm: "Fresh Pik", packSize: "12ct", unit: "Pints", price: 32.50, sku: "20209" },
  { category: "Vegetables", name: "Turnip, Purple Topped Bulk ORGANIC", method: "Cert Organic", farm: "Cottle Organics", packSize: "25#", unit: "Bulk", price: 36.50, sku: "80233" },
  { category: "Vegetables", name: "Turnip, Purple Topped", method: "CONV, GAP", farm: "Burch", packSize: "25#", unit: "Bulk", price: 18.00, sku: "20033" },
  { category: "Mushrooms", name: "Mushroom, Lions Mane", method: "CONV", farm: "Gill & Spore/Feast Fungi", packSize: "1#", unit: "Bulk", price: 13.00, sku: "16903-SF" },
  { category: "Mushrooms", name: "Mushroom, Oyster", method: "CONV", farm: "Gill & Spore/Feast Fungi", packSize: "1#", unit: "Bulk", price: 13.00, sku: "16908- SF" },
  { category: "Fruit", name: "Apple, Fuji", method: "CONV, GAP", farm: "Lively Orchards/Deal Orchards", packSize: "1 Bushel", unit: "Case", price: 32.50, sku: "15007" },
  { category: "Fruit", name: "Apple, Pink Lady | ECO-CERTIFIED", method: "ECO CERTIFIED", farm: "Deal Orchards", packSize: "1 Bushel", unit: "Case", price: 39.00, sku: "15023-ECO" },
  { category: "Fruit", name: "Apple, Pink Lady", method: "CONV, GAP", farm: "Lively Orchards/Deal Orchards", packSize: "1 Bushel", unit: "Case", price: 32.50, sku: "15023" },
  { category: "Fruit", name: "Apple, Red Delicious", method: "CONV, GAP", farm: "Lively Orchards/Deal Orchards", packSize: "1 Bushel", unit: "Case", price: 32.50, sku: "15023" },
  { category: "Fruit", name: "Apple, Golden Delicious", method: "CONV, GAP", farm: "Lively Orchards/Deal Orchards", packSize: "1 Bushel", unit: "Case", price: 32.50, sku: "15011" },
  { category: "Fruit", name: "Apple, Granny Smith | ECO-CERTIFIED", method: "ECO CERTIFIED", farm: "Deal Orchards", packSize: "1 Bushel", unit: "Case", price: 39.00, sku: "15014" },
  { category: "Fruit", name: "Apple, Granny Smith", method: "CONV, GAP", farm: "Lively Orchards/Deal Orchards", packSize: "1 Bushel", unit: "Case", price: 32.50, sku: "15013" },
  { category: "Fruit", name: "Apple, Stayman", method: "CONV, GAP", farm: "Lively Orchards/Deal Orchards", packSize: "1 Bushel", unit: "Case", price: 32.50, sku: "15019" },
  { category: "Fruit", name: "Berry, Strawberry, Winterberry", method: "CONV, GAP", farm: "Whitfield Nursery", packSize: "8ct", unit: "Quart", price: 42.00, sku: "16010" },
  { category: "Eggs", name: "Eggs, Extra Large Brown", method: "CONV", farm: "Latta's Egg Ranch", packSize: "1", unit: "Dozen", price: 4.00, sku: "13000" },
  { category: "Eggs", name: "Eggs, Extra Large Brown Tray Packed", method: "CONV", farm: "Latta's Egg Ranch", packSize: "30", unit: "Dozen (Bulk)", price: 120.00, sku: "13001 - Tray" },
  { category: "Grain", name: "Rice, Carolina Gold, Brown", method: "CONV", farm: "Tidewater Grain Co", packSize: "40x1 cup", unit: "Case", price: 131.00, sku: "40002" }
];
