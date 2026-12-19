// THE JENQUIRER — Jenna's own "Denver & Beyond" guide (parsed from Colorado_Guide.pdf) plus a few extra favorites.
// [category, name, drive from home, description, address, phone, link]
const GUIDE_LINK = "https://drive.google.com/file/d/1-LFG1kcL5WhG2ro8ntcHjxzqLkTBi2o3/view";
const GUIDE = [
[
"Asian & International Markets",
"Great Wall Supermarket (GW Mart)",
"~2 min",
"Asian supermarket with a bakery, in the same plaza as the hot pot and dim sum spots, so one trip covers lunch and groceries.",
"2200 W Alameda Ave #2B, Denver, CO 80223",
"303-936-4845",
"https://www.google.com/maps/search/?api=1&query=Great+Wall+Supermarket+%28GW+Mart%29+2200+W+Alameda+Ave+%232B%2C+Denver%2C+CO+80223"
],
[
"Asian & International Markets",
"Little Saigon Market",
"~2 min",
"Vietnamese and Southeast Asian groceries, 4.2 stars, in the Far East Center.",
"375 S Federal Blvd, Denver, CO 80219",
"303-937-8860",
"https://www.google.com/maps/search/?api=1&query=Little+Saigon+Market+375+S+Federal+Blvd%2C+Denver%2C+CO+80219"
],
[
"Asian & International Markets",
"Far East Center",
"~2 min",
"Asian shopping center with markets, restaurants, and bakeries (and Lunar New Year celebrations). Good for browsing.",
"333/375 S Federal Blvd, Denver, CO 80219",
"303-936-5004",
"https://www.google.com/maps/search/?api=1&query=Far+East+Center+333%2F375+S+Federal+Blvd%2C+Denver%2C+CO+80219"
],
[
"Asian & International Markets",
"Saigon Supermarket",
"~5 min",
"Good produce selection and pantry staples per reviewers, though one reviewer had a bad bakery experience.",
"1076 S Federal Blvd, Denver, CO 80219",
"303-937-7271",
"https://www.google.com/maps/search/?api=1&query=Saigon+Supermarket+1076+S+Federal+Blvd%2C+Denver%2C+CO+80219"
],
[
"Asian & International Markets",
"Hau Giang Market",
"~5 min",
"Small market with a large seafood and butcher section and late hours. Only a few reviews, so go in with a short list.",
"1095 S Federal Blvd, Denver, CO 80219",
"303-936-7537",
"https://www.google.com/maps/search/?api=1&query=Hau+Giang+Market+1095+S+Federal+Blvd%2C+Denver%2C+CO+80219"
],
[
"Asian & International Markets",
"H Mart (Aurora)",
"~21 min",
"Big Korean/pan-Asian market (4.4 stars, 5,500+ reviews) with fresh prepared foods; farther but worth a trip.",
"2751 S Parker Rd, Aurora, CO 80014",
"303-745-4592",
"https://www.hmart.com/"
],
[
"Thrift & Vintage",
"arc Thrift Stores Outlet",
"~3 min",
"Closest thrift by far, open 8-6 daily, furniture and housewares. Staff have helped customers load big items. Some reviewers say prices have crept up.",
"255 S Hooker St, Denver, CO 80219",
"303-936-4371",
"https://www.arcthrift.org/"
],
[
"Thrift & Vintage",
"Broadway Bazaar Vintage",
"~7 min",
"4.9 stars; curated vintage clothing with local makers, $5 bin sales, and a connected record shop.",
"200 S Broadway, Denver, CO 80209",
"No phone listed",
"https://www.google.com/maps/search/?api=1&query=Broadway+Bazaar+Vintage+200+S+Broadway%2C+Denver%2C+CO+80209"
],
[
"Thrift & Vintage",
"The Digging Pit",
"~7 min",
"4.9 stars; vintage Denver sports, band tees; reviewers love the changing room.",
"56 S Broadway, Denver, CO 80209",
"303-925-1491",
"https://www.google.com/maps/search/?api=1&query=The+Digging+Pit+56+S+Broadway%2C+Denver%2C+CO+80209"
],
[
"Thrift & Vintage",
"The Common Collective",
"~9 min",
"Curated vintage and accessories, sewing classes; right next to Wax Trax and City O' City so it combines well in one trip.",
"613 E 13th Ave, Denver, CO 80203",
"No phone listed",
"https://www.google.com/maps/search/?api=1&query=The+Common+Collective+613+E+13th+Ave%2C+Denver%2C+CO+80203"
],
[
"Thrift & Vintage",
"arc Thrift Stores (S Broadway)",
"~10 min",
"Bigger selection, open 9-9, in the Broadway shopping corridor. Mixed reviews on book prices.",
"1515 S Broadway, Denver, CO 80210",
"303-777-3703",
"https://www.arcthrift.org/"
],
[
"Thrift & Vintage",
"Here In Heaven Vintage",
"~10 min",
"Art deco to '80s home decor, glass furniture, plant accessories. Limited hours (closed Mon/Wed).",
"15 E 11th Ave, Denver, CO 80203",
"No phone listed",
"https://www.google.com/maps/search/?api=1&query=Here+In+Heaven+Vintage+15+E+11th+Ave%2C+Denver%2C+CO+80203"
],
[
"Thrift & Vintage",
"arc Thrift Stores (W Colfax Ave)",
"~11 min",
"Lakewood. Large arc location right on Colfax, handy for furniture and housewares. About 3.7 stars across 680+ reviews, so quality varies by visit. Two other Lakewood arc stores are on Alameda Pkwy and Jewell Ave.",
"6791 W Colfax Ave, Lakewood, CO 80214",
"303-232-6066",
"https://www.google.com/maps/search/?api=1&query=arc+Thrift+Stores+%28W+Colfax+Ave%29+6791+W+Colfax+Ave%2C+Lakewood%2C+CO+80214"
],
[
"Thrift & Vintage",
"Timeless Relics & What-knots",
"~12 min",
"Lakewood. Antiques mall with a cozy, carefully displayed feel. Reviewers call it one of the better antique shops in the metro area, with reasonable prices and a helpful owner. Good for collectibles and one-of-a-kind decor.",
"1410 S Wadsworth Blvd, Lakewood, CO 80232",
"303-635-6715",
"https://www.google.com/maps/search/?api=1&query=Timeless+Relics+%26+What-knots+1410+S+Wadsworth+Blvd%2C+Lakewood%2C+CO+80232"
],
[
"Thrift & Vintage",
"Scavenged Goods",
"~13 min",
"4.9 stars; rock-and-roll-flavored vintage with oddities ('the clown room'). Prices often negotiable on bundles.",
"3229 E Colfax Ave, Denver, CO 80206",
"720-309-4300",
"https://www.google.com/maps/search/?api=1&query=Scavenged+Goods+3229+E+Colfax+Ave%2C+Denver%2C+CO+80206"
],
[
"Thrift & Vintage",
"Neighborhood Treasures Thrift Shop",
"~14 min",
"Englewood. Clean, neatly arranged shop with something for every age plus housewares. Mixed notes on greeting at the counter, but good finds for the price.",
"3360 S Broadway, Englewood, CO 80113",
"303-789-1443",
"https://www.google.com/maps/search/?api=1&query=Neighborhood+Treasures+Thrift+Shop+3360+S+Broadway%2C+Englewood%2C+CO+80113"
],
[
"Thrift & Vintage",
"Nostalgic Junkyard",
"~17 min",
"Lakewood. Hand-picked vintage clothing, mostly tees and band shirts, on the upstairs level of a Colfax building. It is a little hidden, so look for the stairs. Reviewers rave about quality, though one visitor found the stock thin.",
"9655 W Colfax Ave, Lakewood, CO 80215",
"720-923-9790",
"https://www.google.com/maps/search/?api=1&query=Nostalgic+Junkyard+9655+W+Colfax+Ave%2C+Lakewood%2C+CO+80215"
],
[
"Thrift & Vintage",
"Goodwill Store & Donation Center (S Broadway)",
"~17 min",
"Englewood. Standard Goodwill with a donation drop. Rated about 3.8 across 440+ reviews. A bargain-bin Goodwill Outlet is also in Englewood on S Platte River Dr.",
"4160 S Broadway, Englewood, CO 80110",
"303-781-8511",
"https://www.google.com/maps/search/?api=1&query=Goodwill+Store+%26+Donation+Center+%28S+Broadway%29+4160+S+Broadway%2C+Englewood%2C+CO+80110"
],
[
"Thrift & Vintage",
"Goodwill Outlet (bins)",
"~18 min",
"Bin-style outlet priced by weight, good for book/treasure hunting. Farther north.",
"6850 Federal Blvd, Denver, CO 80221",
"303-650-7700",
"https://www.goodwillcolorado.org/"
],
[
"Thrift & Vintage",
"arc Thrift Stores (W 58th Ave)",
"~19 min",
"Arvada. The nonprofit chain you already know from the Hooker St outlet. Big general selection of clothes, furniture and housewares. Rated about 4.0 across several hundred reviews.",
"9661 W 58th Ave, Arvada, CO 80002",
"303-420-0358",
"https://www.google.com/maps/search/?api=1&query=arc+Thrift+Stores+%28W+58th+Ave%29+9661+W+58th+Ave%2C+Arvada%2C+CO+80002"
],
[
"Thrift & Vintage",
"Soul Dog Rescue Thrift Store",
"~19 min",
"Englewood. Thrift shop that benefits a dog rescue. Women's clothing, home decor, jewelry, shoes, and even pet beds and supplies. Reviewers praise friendly volunteers and low prices, and a visitor drove in from San Diego.",
"4725 S Broadway, Englewood, CO 80113",
"720-236-6001",
"https://www.google.com/maps/search/?api=1&query=Soul+Dog+Rescue+Thrift+Store+4725+S+Broadway%2C+Englewood%2C+CO+80113"
],
[
"Thrift & Vintage",
"Renewed Treasures",
"~19 min",
"Littleton. Tucked-away shop that reviewers call a true gem and one even names the best thrift store in Denver. Beautifully organized clothing and housewares, with frequent sales.",
"6512 S Broadway, Littleton, CO 80121",
"720-446-1877",
"https://www.google.com/maps/search/?api=1&query=Renewed+Treasures+6512+S+Broadway%2C+Littleton%2C+CO+80121"
],
[
"Thrift & Vintage",
"Colorado Antique Gallery",
"~22 min",
"Littleton. One of the largest antique malls in the area. 790+ reviews describe hours of browsing across many vendors, from lamps to vintage finds. Plan for a long visit.",
"5501 S Broadway #135, Littleton, CO 80121",
"303-794-8100",
"https://www.google.com/maps/search/?api=1&query=Colorado+Antique+Gallery+5501+S+Broadway+%23135%2C+Littleton%2C+CO+80121"
],
[
"Thrift & Vintage",
"Lollygag Antiques & Boutique",
"~22 min",
"Littleton. Curated antiques and gifts shop near Old Town Littleton. Reviewers call it a go-to for unique gifts, with a very friendly owner.",
"2677 W Alamo Ave, Littleton, CO 80120",
"303-953-1231",
"https://www.google.com/maps/search/?api=1&query=Lollygag+Antiques+%26+Boutique+2677+W+Alamo+Ave%2C+Littleton%2C+CO+80120"
],
[
"Thrift & Vintage",
"Velvet Revival Clothing Collective",
"~25 min",
"Arvada. Small secondhand clothing shop with a loyal following. Reviewers call it cute and affordable, with fun rings, socks and accessories, and a kind owner. Few reviews so far, so treat the rating as early.",
"7651 W 88th Ave, Arvada, CO 80005",
"720-382-0485",
"https://www.google.com/maps/search/?api=1&query=Velvet+Revival+Clothing+Collective+7651+W+88th+Ave%2C+Arvada%2C+CO+80005"
],
[
"Thrift & Vintage",
"Global Thrift",
"~26 min",
"Arvada. Large volunteer-run nonprofit thrift that supports missions abroad. Well- merchandised shelves, glassware and housewares, and half-price items on Saturdays according to one reviewer. A few say prices have crept up. Closed Sundays.",
"9110 W 88th Ave, Arvada, CO 80005",
"303-993-6831",
"https://www.google.com/maps/search/?api=1&query=Global+Thrift+9110+W+88th+Ave%2C+Arvada%2C+CO+80005"
],
[
"Restaurants",
"Yummy Hot Pot",
"~2 min",
"All-you-can-eat hot pot with a big vegetable/mushroom list; a vegetarian reviewer suggests asking for vegetable broth since refills may default to chicken. Cozy and affordable.",
"2500 W Alameda Ave, Denver, CO 80219",
"303-934-8888",
"https://www.google.com/maps/search/?api=1&query=Yummy+Hot+Pot+2500+W+Alameda+Ave%2C+Denver%2C+CO+80219"
],
[
"Restaurants",
"Denver Hot Pot & BBQ",
"~2 min",
"Individual pots with many broth options, fresh veggies, self-serve sauce bar. Same plaza as Harbor Dim Sum.",
"2200 W Alameda Ave #38, Denver, CO 80223",
"303-922-7888",
"https://www.google.com/maps/search/?api=1&query=Denver+Hot+Pot+%26+BBQ+2200+W+Alameda+Ave+%2338%2C+Denver%2C+CO+80223"
],
[
"Restaurants",
"Harbor Dim Sum & Cuisine",
"~2 min",
"Cart-style dim sum plus a Sichuan section; reviewers call it authentic with large portions.",
"2200 W Alameda Ave #34, Denver, CO 80223",
"303-727-9889",
"https://www.google.com/maps/search/?api=1&query=Harbor+Dim+Sum+%26+Cuisine+2200+W+Alameda+Ave+%2334%2C+Denver%2C+CO+80223"
],
[
"Restaurants",
"The Empress Seafood Restaurant",
"~2 min",
"Longtime cart dim sum, roomy with parking; inconsistent reviews, so go for dim sum rather than a full dinner.",
"2825 W Alameda Ave #2901, Denver, CO 80219",
"303-922-2822",
"https://www.google.com/maps/search/?api=1&query=The+Empress+Seafood+Restaurant+2825+W+Alameda+Ave+%232901%2C+Denver%2C+CO+80219"
],
[
"Restaurants",
"Phở Hong",
"~2 min",
"Vietnamese plus dim sum, 4.6 stars. Open 9-9 daily.",
"375 S Federal Blvd #109, Denver, CO 80219",
"303-935-0033",
"https://www.google.com/maps/search/?api=1&query=Ph%E1%BB%9F+Hong+375+S+Federal+Blvd+%23109%2C+Denver%2C+CO+80219"
],
[
"Restaurants",
"Tacos 420",
"~2 min",
"Closest taco spot; quality reviews are mixed, so treat as a quick-bite option.",
"75 Federal Blvd, Denver, CO 80219",
"720-979-5588",
"https://www.google.com/maps/search/?api=1&query=Tacos+420+75+Federal+Blvd%2C+Denver%2C+CO+80219"
],
[
"Restaurants",
"Tacos El Herraderro",
"~3 min",
"Salsa bar, al pastor off the trompo, open 6 am-10 pm. Authentic and inexpensive.",
"400 Federal Blvd, Denver, CO 80204",
"720-742-5272",
"https://www.google.com/maps/search/?api=1&query=Tacos+El+Herraderro+400+Federal+Blvd%2C+Denver%2C+CO+80204"
],
[
"Restaurants",
"Star Kitchen",
"~5 min",
"Popular Cantonese dim sum (4.5, 4,000+ reviews). Closed Wednesdays.",
"2917 W Mississippi Ave, Denver, CO 80219",
"303-936-0089",
"https://www.google.com/maps/search/?api=1&query=Star+Kitchen+2917+W+Mississippi+Ave%2C+Denver%2C+CO+80219"
],
[
"Restaurants",
"Tacos El Pueblita (truck)",
"~5 min",
"Locals rave about the al pastor; $2 tacos, bring cash. Dinner-to-midnight, closed Mondays.",
"830 Federal Blvd, Denver, CO 80204",
"No phone listed",
"https://www.google.com/maps/search/?api=1&query=Tacos+El+Pueblita+%28truck%29+830+Federal+Blvd%2C+Denver%2C+CO+80204"
],
[
"Restaurants",
"Sputnik",
"~7 min",
"Vegan/vegetarian-friendly dive bar with a vegan burger, corndog, and art on the walls. One reviewer reported food poisoning, so use judgment.",
"3 S Broadway, Denver, CO 80209",
"720-570-4503",
"https://www.google.com/maps/search/?api=1&query=Sputnik+3+S+Broadway%2C+Denver%2C+CO+80209"
],
[
"Restaurants",
"Moxie Eatery",
"~7 min",
"Breakfast/lunch sandwiches with vegetarian options; cozy spot on Broadway's shop row.",
"70 Broadway #150, Denver, CO 80203",
"303-524-9236",
"https://www.google.com/maps/search/?api=1&query=Moxie+Eatery+70+Broadway+%23150%2C+Denver%2C+CO+80203"
],
[
"Restaurants",
"City O' City",
"~8 min",
"Famous vegetarian/vegan Denver staple (chicken & waffles, Sardou). Combine with Wax Trax and The Common Collective.",
"206 E 13th Ave, Denver, CO 80203",
"303-831-6443",
"https://www.google.com/maps/search/?api=1&query=City+O%27+City+206+E+13th+Ave%2C+Denver%2C+CO+80203"
],
[
"Restaurants",
"Somebody People",
"~9 min",
"Vegan Mediterranean tapas and Sunday supper, white-glove service. Date-night pick; closed Tuesdays.",
"1165 S Broadway #104, Denver, CO 80210",
"720-502-5681",
"https://www.google.com/maps/search/?api=1&query=Somebody+People+1165+S+Broadway+%23104%2C+Denver%2C+CO+80210"
],
[
"Restaurants",
"The Barn South Broadway",
"~13 min",
"Englewood. American menu with a fancy feel and reasonable prices. Reviewers recommend the pork belly mac and cheese, brussels sprouts and fried pickles, plus the strawberry iced tea.",
"3299 S Broadway, Englewood, CO 80113",
"720-710-9609",
"https://www.google.com/maps/search/?api=1&query=The+Barn+South+Broadway+3299+S+Broadway%2C+Englewood%2C+CO+80113"
],
[
"Restaurants",
"fellow traveler",
"~14 min",
"Vegan biscuits and gravy, burgers, cocktails; next door to Mutiny Comics & Coffee.",
"3487 S Broadway, Englewood, CO 80113",
"303-635-6621",
"https://www.google.com/maps/search/?api=1&query=fellow+traveler+3487+S+Broadway%2C+Englewood%2C+CO+80113"
],
[
"Restaurants",
"Noon Thai Plus Vegan",
"~15 min",
"Entire vegan Thai menu with mock meats; closed Wednesdays.",
"3712 S Broadway, Englewood, CO 80113",
"303-379-9477",
"https://www.google.com/maps/search/?api=1&query=Noon+Thai+Plus+Vegan+3712+S+Broadway%2C+Englewood%2C+CO+80113"
],
[
"Restaurants",
"Jaimes Mexican Restaurant",
"~15 min",
"Lakewood. Small, lively Mexican restaurant praised for delicious food and friendly service. Rated 4.9 across 1,700+ reviews.",
"608 Garrison St Unit A, Lakewood, CO 80215",
"303-484-1794",
"https://www.google.com/maps/search/?api=1&query=Jaimes+Mexican+Restaurant+608+Garrison+St+Unit+A%2C+Lakewood%2C+CO+80215"
],
[
"Restaurants",
"Penn Street Kitchen",
"~15 min",
"Englewood. Neighborhood spot with a beautiful interior and a popular brunch with bottomless mimosas. Reviewers highlight friendly staff.",
"500 E Hampden Ave Ste 100, Englewood, CO 80113",
"720-600-6860",
"https://www.google.com/maps/search/?api=1&query=Penn+Street+Kitchen+500+E+Hampden+Ave+Ste+100%2C+Englewood%2C+CO+80113"
],
[
"Restaurants",
"School House Kitchen and Libations",
"~16 min",
"Arvada. Old-schoolhouse theme in Olde Town, with big portions, a wall of whiskey, a large patio, and a rooftop with sunset views of the mountains. About 4.4 stars across 4,000+ reviews. Expect a wait at peak times.",
"5660 Olde Wadsworth Blvd, Arvada, CO 80002",
"720-639-4213",
"https://www.google.com/maps/search/?api=1&query=School+House+Kitchen+and+Libations+5660+Olde+Wadsworth+Blvd%2C+Arvada%2C+CO+80002"
],
[
"Restaurants",
"Smokin' Outlaw Kitchen",
"~16 min",
"Englewood. Barbecue worth the trip: brisket, hot links and ribs. One reviewer says they were out of ribs by noon, a good sign. Rated 4.8 across 900+ reviews.",
"4211 S Natches Ct a, Englewood, CO 80110",
"303-875-9943",
"https://www.google.com/maps/search/?api=1&query=Smokin%27+Outlaw+Kitchen+4211+S+Natches+Ct+a%2C+Englewood%2C+CO+80110"
],
[
"Restaurants",
"Spice Room",
"~17 min",
"Arvada. Indian restaurant with halal and vegan options. Reviewers recommend the masala dosa, saag paneer and green bean aloo. Rated 4.9 across about 3,900 reviews.",
"7355 Ralston Rd Unit H, Arvada, CO 80002",
"303-558-0992",
"https://www.google.com/maps/search/?api=1&query=Spice+Room+7355+Ralston+Rd+Unit+H%2C+Arvada%2C+CO+80002"
],
[
"Restaurants",
"Abrusci's Fire & Vine",
"~17 min",
"Lakewood. Wood-fired Italian and pizza, with gluten-free options reviewers call excellent. Breadsticks and dipping sauces, pastas, risotto and cannoli get praise. Rated 4.7 across 8,000+ reviews.",
"2200 Youngfield St, Lakewood, CO 80215",
"303-232-2424",
"https://www.google.com/maps/search/?api=1&query=Abrusci%27s+Fire+%26+Vine+2200+Youngfield+St%2C+Lakewood%2C+CO+80215"
],
[
"Restaurants",
"Vinny and Marie's Italian",
"~18 min",
"Arvada. Italian sandwiches and sweets, including a well-reviewed chicken parm sandwich. Rated 4.9 from 560+ reviews. Casual and good for takeout.",
"6408 Wadsworth Blvd, Arvada, CO 80003",
"983-218-5635",
"https://www.google.com/maps/search/?api=1&query=Vinny+and+Marie%27s+Italian+6408+Wadsworth+Blvd%2C+Arvada%2C+CO+80003"
],
[
"Restaurants",
"The Lake House Kitchen & Tavern",
"~19 min",
"Littleton. Big deck about 50 feet from the lake, near Clement Park. Seafood sandwiches, brunch, and happy hour. Good for a relaxed summer evening.",
"8026 W Bowles Ave, Littleton, CO 80123",
"720-758-8880",
"https://www.google.com/maps/search/?api=1&query=The+Lake+House+Kitchen+%26+Tavern+8026+W+Bowles+Ave%2C+Littleton%2C+CO+80123"
],
[
"Restaurants",
"Farm House Restaurant at Breckenridge Brewery",
"~19 min",
"Littleton. Brewery restaurant with a beautiful outdoor area that one reviewer calls dog- and kid-friendly. Falafel wrap, French dip and pretzel beer get praise. Menus vary by seating, so check what is offered outside.",
"2990 Brewery Ln, Littleton, CO 80120",
"303-803-1380",
"https://www.google.com/maps/search/?api=1&query=Farm+House+Restaurant+at+Breckenridge+Brewery+2990+Brewery+Ln%2C+Littleton%2C+CO+80120"
],
[
"Restaurants",
"240 Union Restaurant",
"~20 min",
"Lakewood. Upscale American dining, good for a nicer night out. Reviewers mention the sea bass and trout specials and stellar service. Make a reservation, especially Saturdays.",
"240 Union Blvd, Lakewood, CO 80228",
"303-989-3562",
"https://www.google.com/maps/search/?api=1&query=240+Union+Restaurant+240+Union+Blvd%2C+Lakewood%2C+CO+80228"
],
[
"Restaurants",
"Angelo's Taverna",
"~20 min",
"Littleton. Italian and seafood in a modern, comfortable space. Reviewers mention mussels, lobster gnocchi and gluten-free options, with attentive service.",
"6885 S Santa Fe Dr a, Littleton, CO 80120",
"720-532-1389",
"https://www.google.com/maps/search/?api=1&query=Angelo%27s+Taverna+6885+S+Santa+Fe+Dr+a%2C+Littleton%2C+CO+80120"
],
[
"Cool Shops",
"Invincible Vinyl",
"~4 min",
"5.0 stars, tiny, friendly record shop near home. Open Thu-Sun afternoons only.",
"99 Kalamath St, Denver, CO 80223",
"720-645-2577",
"https://www.google.com/maps/search/?api=1&query=Invincible+Vinyl+99+Kalamath+St%2C+Denver%2C+CO+80223"
],
[
"Cool Shops",
"Lingering Tales Gallery & Used Bookstore",
"~7 min",
"Cozy mother-daughter used bookstore with couches and a shop dog (Dorothy). Closed Mon-Wed; check hours.",
"910 Santa Fe Dr #101, Denver, CO 80204",
"303-518-5298",
"https://www.google.com/maps/search/?api=1&query=Lingering+Tales+Gallery+%26+Used+Bookstore+910+Santa+Fe+Dr+%23101%2C+Denver%2C+CO+80204"
],
[
"Cool Shops",
"The Wizard's Chest",
"~8 min",
"Board games, trading cards, costumes and a weekly game night. 4.8 stars with 3,900 reviews.",
"451 Broadway, Denver, CO 80203",
"303-321-4304",
"https://www.google.com/maps/search/?api=1&query=The+Wizard%27s+Chest+451+Broadway%2C+Denver%2C+CO+80203"
],
[
"Cool Shops",
"Fifty Two 80's: A Totally Awesome Shop",
"~8 min",
"Nostalgia toys, retro games, and collectibles from the '70s-'90s. Open Wed-Sun only.",
"1874 S Broadway, Denver, CO 80210",
"720-358-1269",
"https://www.google.com/maps/search/?api=1&query=Fifty+Two+80%27s%3A+A+Totally+Awesome+Shop+1874+S+Broadway%2C+Denver%2C+CO+80210"
],
[
"Cool Shops",
"Wax Trax Records",
"~9 min",
"Iconic Denver record shop. Pair with City O' City and The Common Collective.",
"638 E 13th Ave, Denver, CO 80203",
"303-831-7246",
"https://www.google.com/maps/search/?api=1&query=Wax+Trax+Records+638+E+13th+Ave%2C+Denver%2C+CO+80203"
],
[
"Cool Shops",
"Recollect Records",
"~9 min",
"Used vinyl with strong 12-inch singles, soul, disco, and Latin selections. Thu-Sun only.",
"1255 Delaware St, Denver, CO 80204",
"720-542-8785",
"https://www.google.com/maps/search/?api=1&query=Recollect+Records+1255+Delaware+St%2C+Denver%2C+CO+80204"
],
[
"Cool Shops",
"A Touch of Colorado",
"~11 min",
"Lakewood. Colorado-made art, souvenirs and memorabilia, much of it by local artists. Good for gifts to send to friends back east.",
"7278 W Alaska Dr, Lakewood, CO 80226",
"303-934-2220",
"https://www.google.com/maps/search/?api=1&query=A+Touch+of+Colorado+7278+W+Alaska+Dr%2C+Lakewood%2C+CO+80226"
],
[
"Cool Shops",
"Level 7 Games",
"~14 min",
"Console games old and new, Pokémon and other cards, plushies, anime. Open daily with weekly events; also trades in games.",
"123 W Hampden Ave Ste J, Englewood, CO 80110",
"720-512-5920",
"https://www.google.com/maps/search/?api=1&query=Level+7+Games+123+W+Hampden+Ave+Ste+J%2C+Englewood%2C+CO+80110"
],
[
"Cool Shops",
"Mutiny Comics and Coffee",
"~14 min",
"Comics, zines, records, pinball, photo booths, and coffee in one retro space.",
"3483 S Broadway, Englewood, CO 80113",
"No phone listed",
"https://www.google.com/maps/search/?api=1&query=Mutiny+Comics+and+Coffee+3483+S+Broadway%2C+Englewood%2C+CO+80113"
],
[
"Cool Shops",
"All Its Own",
"~14 min",
"Lakewood. Family-owned plants, crystals and agates, described as a little plant and craft museum. The owner is knowledgeable about rocks. No phone listed.",
"1385 Carr St, Lakewood, CO 80215",
"No phone listed",
"https://www.google.com/maps/search/?api=1&query=All+Its+Own+1385+Carr+St%2C+Lakewood%2C+CO+80215"
],
[
"Cool Shops",
"Kitschy Witch Vintage",
"~14 min",
"Englewood. Vintage boutique with nostalgic pieces and well-curated home goods. Reviewers call it a hidden gem with sweet owners.",
"3494 S Broadway, Englewood, CO 80113",
"720-436-7338",
"https://www.google.com/maps/search/?api=1&query=Kitschy+Witch+Vintage+3494+S+Broadway%2C+Englewood%2C+CO+80113"
],
[
"Cool Shops",
"ILLSE Home Goods",
"~14 min",
"Englewood. Scandinavian-inspired gifts and home goods, including planters, wall decor and cookware. Reviewers say much of the stock is imported.",
"3437 S Broadway, Englewood, CO 80113",
"720-333-0524",
"https://www.google.com/maps/search/?api=1&query=ILLSE+Home+Goods+3437+S+Broadway%2C+Englewood%2C+CO+80113"
],
[
"Cool Shops",
"Rocky Mountain Punk Nature Art & Oddities",
"~16 min",
"Lakewood. Quirky shop of oddities, local art and nature finds, run by a friendly couple. Reviewers say it is packed with one-of-a-kind items at reasonable prices.",
"305 S Kipling St # C1, Lakewood, CO 80226",
"720-252-7540",
"https://www.google.com/maps/search/?api=1&query=Rocky+Mountain+Punk+Nature+Art+%26+Oddities+305+S+Kipling+St+%23+C1%2C+Lakewood%2C+CO+80226"
],
[
"Cool Shops",
"Outside The Box and Outside The Box Too",
"~17 min",
"Arvada. Two connected gift stores in Olde Town. Curated gifts, cards, home and garden decor, and souvenirs. Reviewers call it one of the best small businesses they have shopped.",
"5760 Olde Wadsworth Blvd Unit A, Arvada, CO 80002",
"303-423-0076",
"https://www.google.com/maps/search/?api=1&query=Outside+The+Box+and+Outside+The+Box+Too+5760+Olde+Wadsworth+Blvd+Unit+A%2C+Arvada%2C+CO+80002"
],
[
"Cool Shops",
"Electric Cherry Shop + Studios",
"~17 min",
"Arvada. Vinyl records, secondhand clothing, local art and gifts under one roof. A favorite for funky finds and supporting local artists.",
"5777 Olde Wadsworth Blvd R200, Arvada, CO 80002",
"720-656-8653",
"https://www.google.com/maps/search/?api=1&query=Electric+Cherry+Shop+%2B+Studios+5777+Olde+Wadsworth+Blvd+R200%2C+Arvada%2C+CO+80002"
],
[
"Cool Shops",
"Third Eye Gifts",
"~17 min",
"Arvada. Unique gifts and comfortable clothing from local artists, with an owner who wraps your purchase nicely. Reviewers call it a favorite store.",
"5752 Olde Wadsworth Blvd, Arvada, CO 80002",
"720-525-9708",
"https://www.google.com/maps/search/?api=1&query=Third+Eye+Gifts+5752+Olde+Wadsworth+Blvd%2C+Arvada%2C+CO+80002"
],
[
"Cool Shops",
"General Store 45",
"~22 min",
"Littleton. Candy, drinks, toys and gifts on Main Street, with a coffee counter. Reviewers call it fun and great for gift shopping.",
"2479 Main St A, Littleton, CO 80120",
"720-603-6853",
"https://www.google.com/maps/search/?api=1&query=General+Store+45+2479+Main+St+A%2C+Littleton%2C+CO+80120"
],
[
"Cool Shops",
"Giggleblossom Boutique",
"~22 min",
"Littleton. Downtown boutique with women's clothing, a large kids section, accessories and books. Reviewers call the selection beautifully curated. One recent complaint about messaging response, so call ahead if you need something specific.",
"5654 S Prince St # B, Littleton, CO 80120",
"720-266-9395",
"https://www.google.com/maps/search/?api=1&query=Giggleblossom+Boutique+5654+S+Prince+St+%23+B%2C+Littleton%2C+CO+80120"
],
[
"Pet Supply Stores",
"Luke & Company Fine Pet Supply & Outfitter",
"~8 min",
"Locally owned, 4.9 stars; staff are known for diet guidance, including help with stomach issues.",
"530 Broadway, Denver, CO 80203",
"303-282-0377",
"https://www.google.com/maps/search/?api=1&query=Luke+%26+Company+Fine+Pet+Supply+%26+Outfitter+530+Broadway%2C+Denver%2C+CO+80203"
],
[
"Pet Supply Stores",
"Pet Supplies Plus (Arapahoe St)",
"~8 min",
"Chain store with a good stock of food and supplies, and a small dog run.",
"1480 Arapahoe St, Denver, CO 80202",
"303-534-0565",
"https://www.petsuppliesplus.com/"
],
[
"Pet Supply Stores",
"Super Pet Supplies & Dog Wash",
"~11 min",
"Big selection of chews and freeze-dried treats plus a self-serve dog wash.",
"1525 N Williams St, Denver, CO 80218",
"303-474-4826",
"https://www.google.com/maps/search/?api=1&query=Super+Pet+Supplies+%26+Dog+Wash+1525+N+Williams+St%2C+Denver%2C+CO+80218"
],
[
"Pet Supply Stores",
"Pet World",
"~12 min",
"Lakewood. Longtime neighborhood store for dogs, cats and rodents, with food, litter, toys and good coupons. Bigger than it looks from the street.",
"7585 W 10th Ave, Lakewood, CO 80214",
"303-237-4040",
"https://www.google.com/maps/search/?api=1&query=Pet+World+7585+W+10th+Ave%2C+Lakewood%2C+CO+80214"
],
[
"Pet Supply Stores",
"Pets N' Stuff",
"~13 min",
"Lakewood. Large, locally owned, no-fuss store with a big selection including wet food and broths. Dogs get treats and staff are friendly.",
"7777 W Jewell Ave, Lakewood, CO 80232",
"303-989-5380",
"https://www.google.com/maps/search/?api=1&query=Pets+N%27+Stuff+7777+W+Jewell+Ave%2C+Lakewood%2C+CO+80232"
],
[
"Pet Supply Stores",
"Simpawtico – Denver",
"~14 min",
"4.9 stars; owners help with picky eaters and sensitive tummies. Ask about rabbit hay and supplies.",
"4500 W 38th Ave Ste 110, Denver, CO 80212",
"720-381-6819",
"https://www.google.com/maps/search/?api=1&query=Simpawtico+%E2%80%93+Denver+4500+W+38th+Ave+Ste+110%2C+Denver%2C+CO+80212"
],
[
"Pet Supply Stores",
"Mouthfuls",
"~15 min",
"4.9 stars; boutique pet store known for treats (cats included).",
"4224 Tennyson St, Denver, CO 80212",
"720-855-7505",
"https://www.google.com/maps/search/?api=1&query=Mouthfuls+4224+Tennyson+St%2C+Denver%2C+CO+80212"
],
[
"Pet Supply Stores",
"Kriser's Natural Pet",
"~16 min",
"Englewood. Natural pet food and supplies, with a grooming salon. Reviewers praise helpful employees and grooming for big dogs.",
"3475 S University Blvd Ste 8, Englewood, CO 80113",
"303-761-1820",
"https://www.google.com/maps/search/?api=1&query=Kriser%27s+Natural+Pet+3475+S+University+Blvd+Ste+8%2C+Englewood%2C+CO+80113"
],
[
"Pet Supply Stores",
"Scales 'N Tails Englewood",
"~16 min",
"Englewood. Specialty shop for reptiles, fish and small animals, with live feeder supplies. Reviews are mixed, so check animal care before buying a living animal.",
"3928 S Broadway, Englewood, CO 80113",
"303-761-5087",
"https://www.google.com/maps/search/?api=1&query=Scales+%27N+Tails+Englewood+3928+S+Broadway%2C+Englewood%2C+CO+80113"
],
[
"Pet Supply Stores",
"Pet Wants Arvada",
"~17 min",
"Arvada. Local small business carrying nutritious fresh and natural food lines. Owners know customers by name, and reviewers trust their food recommendations.",
"8295 Ralston Rd Unit 105, Arvada, CO 80002",
"720-392-3691",
"https://www.google.com/maps/search/?api=1&query=Pet+Wants+Arvada+8295+Ralston+Rd+Unit+105%2C+Arvada%2C+CO+80002"
],
[
"Pet Supply Stores",
"Pet Supplies Plus (Englewood)",
"~19 min",
"Chain store with grooming; farther south.",
"5050 S Federal Blvd #25a, Englewood, CO 80110",
"303-862-8017",
"https://www.petsuppliesplus.com/"
],
[
"Pet Supply Stores",
"Pet Supplies Plus Englewood",
"~19 min",
"Englewood. Chain store with food, supplies and dog baths, rated 4.6 across 930+ reviews. The closest big pet store on this side of Denver.",
"5050 S Federal Blvd #25a, Englewood, CO 80110",
"303-862-8017",
"https://www.google.com/maps/search/?api=1&query=Pet+Supplies+Plus+Englewood+5050+S+Federal+Blvd+%2325a%2C+Englewood%2C+CO+80110"
],
[
"Pet Supply Stores",
"Hero's Pets",
"~20 min",
"Littleton. Independent shop known for knowledgeable staff and customized diet advice, including for dogs with health conditions. Rated 4.8.",
"8246 W Bowles Ave # J, Littleton, CO 80123",
"303-972-1926",
"https://www.google.com/maps/search/?api=1&query=Hero%27s+Pets+8246+W+Bowles+Ave+%23+J%2C+Littleton%2C+CO+80123"
],
[
"Pet Supply Stores",
"Chuck & Don's Pet Food & Supplies (Alameda)",
"~21 min",
"Lakewood. Regional chain with food, treats and supplies. Few reviews at this location, so check hours before heading out.",
"12051 W Alameda Pkwy, Lakewood, CO 80228",
"720-719-7770",
"https://www.google.com/maps/search/?api=1&query=Chuck+%26+Don%27s+Pet+Food+%26+Supplies+%28Alameda%29+12051+W+Alameda+Pkwy%2C+Lakewood%2C+CO+80228"
],
[
"Pet Supply Stores",
"Paws 'n' Play Arvada",
"~22 min",
"Arvada. Self-serve dog wash stations with blowers, plus food, treats and a good boutique selection of collars, harnesses and jackets. Handy for a muddy dog after the trails.",
"5545 Olde Wadsworth Blvd Unit A, Arvada, CO 80002",
"303-420-2525",
"https://www.google.com/maps/search/?api=1&query=Paws+%27n%27+Play+Arvada+5545+Olde+Wadsworth+Blvd+Unit+A%2C+Arvada%2C+CO+80002"
],
[
"Pet Supply Stores",
"Pet Supplies Plus Arvada",
"~22 min",
"Arvada. Chain store with wide food and supply selection and self-wash and prepaid dog baths. Reviewers praise helpful staff. Rated 4.6 across 1,100+ reviews.",
"8175 Sheridan Blvd A, Arvada, CO 80003",
"303-429-9317",
"https://www.google.com/maps/search/?api=1&query=Pet+Supplies+Plus+Arvada+8175+Sheridan+Blvd+A%2C+Arvada%2C+CO+80003"
],
[
"Pet Supply Stores",
"Zoey's Place - Natural Pet Market",
"~22 min",
"Littleton. Small natural pet market in downtown Littleton with treats, food, toys and CBD options. Reviewers praise friendly, in-depth advice. Rated 5.0.",
"5623 S Prince St, Littleton, CO 80120",
"303-794-6787",
"https://www.google.com/maps/search/?api=1&query=Zoey%27s+Place+-+Natural+Pet+Market+5623+S+Prince+St%2C+Littleton%2C+CO+80120"
],
[
"Pet Supply Stores",
"Riley's Natural Pet Supply",
"~23 min",
"Littleton. Locally owned natural pet supply. Reviewers describe personalized help, recommendations for food such as Fromm, and community art shows. Rated 4.9.",
"7580 S Pierce St #5, Littleton, CO 80128",
"720-519-1813",
"https://www.google.com/maps/search/?api=1&query=Riley%27s+Natural+Pet+Supply+7580+S+Pierce+St+%235%2C+Littleton%2C+CO+80128"
],
[
"Cat Rescues",
"True Companions Cat Shelter",
"~7 min",
"No-kill cat shelter downtown. Reviewers also refer to MaxFund, so confirm the organization name when you contact them. Reviews are mixed on organization.",
"720 W 10th Ave, Denver, CO 80204",
"720-266-6081",
"https://www.google.com/maps/search/?api=1&query=True+Companions+Cat+Shelter+720+W+10th+Ave%2C+Denver%2C+CO+80204"
],
[
"Cat Rescues",
"Cat Care Society",
"~8 min",
"4.7 stars; visitors can come just to pet cats ('kitty therapy'), and adopters report good follow-up care. Closed Tue/Wed.",
"5787 W 6th Ave, Lakewood, CO 80214",
"303-239-9680",
"https://www.catcaresociety.org/"
],
[
"Cat Rescues",
"Rocky Mountain Feline Rescue",
"~10 min",
"Well-reviewed adoption group; apply and book an appointment before visiting. Good option for volunteering or fostering. Closed Mon/Tue.",
"2390 S Delaware St, Denver, CO 80223",
"No phone listed",
"https://www.google.com/maps/search/?api=1&query=Rocky+Mountain+Feline+Rescue+2390+S+Delaware+St%2C+Denver%2C+CO+80223"
],
[
"Cat Rescues",
"Denver Cat Company (cat cafe)",
"~14 min",
"Cat cafe where you can play with adoptable cats; reviews say staff clearly love the cats. Good for a cozy afternoon.",
"3929 Tennyson St, Denver, CO 80212",
"303-433-3422",
"https://www.denvercatcompany.com/"
],
[
"Cat Rescues",
"Angels With Paws",
"~18 min",
"Free-roam rooms instead of cages, with separate FeLV+ and senior areas; specializes in cats needing extra medical care. Open Fri-Sun afternoons.",
"1970 Kipling St, Lakewood, CO 80215",
"303-274-2264",
"https://www.google.com/maps/search/?api=1&query=Angels+With+Paws+1970+Kipling+St%2C+Lakewood%2C+CO+80215"
],
[
"Animal Shelters",
"Denver Animal Shelter",
"~3 min",
"About 3 minutes from home. The city shelter, open daily. Reviews mention long waits and understaffing, which is why volunteers matter. Look at their volunteer program page.",
"1241 W Bayaud Ave, Denver, CO 80223",
"720-913-1311",
"https://www.google.com/maps/search/?api=1&query=Denver+Animal+Shelter+1241+W+Bayaud+Ave%2C+Denver%2C+CO+80223"
],
[
"Animal Shelters",
"True Companions Animal Shelter & Clinic",
"~7 min",
"No-kill shelter with an on-site vet clinic; reviewers describe affordable, caring care.",
"958 Inca St, Denver, CO 80204",
"720-726-4552",
"https://www.truecompanions.org/"
],
[
"Animal Shelters",
"Humane Society of the South Platte Valley",
"~19 min",
"Smaller shelter with a low-pressure browsing experience.",
"2129 W Chenango Ave, Littleton, CO 80120",
"303-703-2938",
"https://www.google.com/maps/search/?api=1&query=Humane+Society+of+the+South+Platte+Valley+2129+W+Chenango+Ave%2C+Littleton%2C+CO+80120"
],
[
"Animal Shelters",
"Foothills Animal Shelter",
"~20 min",
"In Golden (your original destination); affordable adoption and supplies, 4.5 stars.",
"580 McIntyre St, Golden, CO 80401",
"303-278-7575",
"https://www.foothillsanimalshelter.org/"
],
[
"Animal Shelters",
"Humane Colorado – Leslie A. Malone Center",
"~21 min",
"Large, well-reviewed (4.5, 4,000+ reviews) shelter; weekends can be busy, weekdays are calmer.",
"2080 S Quebec St, Denver, CO 80231",
"303-751-5772",
"https://www.humanecolorado.org/"
],
[
"Libraries",
"Denver Public Library – Lena Archuleta Branch",
"~3 min",
"Newest and closest branch, with study rooms, booth seating that feels like a coffee shop, and outdoor seating. Open Mon-Sat.",
"3300 W Nevada Pl #2, Denver, CO 80219",
"720-865-2360",
"https://www.denverlibrary.org/"
],
[
"Libraries",
"Denver Public Library – Ross-Phyllis Bigpond (Barnum) Branch",
"~4 min",
"Neighborhood branch with charging stations, free printing, and books in multiple languages. Closed Sunday.",
"3570 W 1st Ave, Denver, CO 80219",
"720-865-0145",
"https://www.denverlibrary.org/"
],
[
"Libraries",
"Denver Public Library – Athmar Park Branch",
"~5 min",
"Quiet small branch, good for focused work. Closed Sunday.",
"1055 S Tejon St, Denver, CO 80223",
"720-865-0230",
"https://www.denverlibrary.org/"
],
[
"Libraries",
"Denver Public Library – Westwood Branch",
"~6 min",
"Small branch; reviewers like it for printing and getting work done.",
"1000 S Lowell Blvd, Denver, CO 80219",
"720-865-0215",
"https://www.denverlibrary.org/"
],
[
"Libraries",
"Denver Public Library – Central Library",
"~8 min",
"Denver's flagship library with kids and teen areas, study space, a bookshop and art galleries. Any Colorado resident can get a free permanent card, which restores full Libby access. You need a photo ID and proof of a Colorado address, so wait until you move in on Nov 8.",
"10 W 14th Ave, Denver, CO 80204",
"720-865-1111",
"https://www.google.com/maps/search/?api=1&query=Denver+Public+Library+%E2%80%93+Central+Library+10+W+14th+Ave%2C+Denver%2C+CO+80204"
],
[
"Libraries",
"Denver Public Library – Hadley Branch",
"~9 min",
"Bigger branch, open Sundays, with an Idea Lab (3D printing, t-shirts, jewelry) and a teen lounge. Can be noisy near the computers.",
"1890 S Grove St, Denver, CO 80219",
"720-865-0170",
"https://www.denverlibrary.org/"
],
[
"Libraries",
"Denver Public Library – Rodolfo 'Corky' Gonzales Branch",
"~9 min",
"Branch with an Idea Lab that has sewing machines, a recording studio and a 3D printer, plus free classes that need sign-up. Close to Sloan's Lake. Open every day, including Sundays.",
"1498 Irving St, Denver, CO 80204",
"720-865-2370",
"https://www.google.com/maps/search/?api=1&query=Denver+Public+Library+%E2%80%93+Rodolfo+%27Corky%27+Gonzales+Branch+1498+Irving+St%2C+Denver%2C+CO+80204"
],
[
"Libraries",
"Denver Public Library – Woodbury Branch",
"~12 min",
"Charming, bright branch in the Highland area with a warm staff and free printing and tech rentals. A little farther north, and reviewers say it can get noisy upstairs. Same Denver card rules as the other branches.",
"3265 Federal Blvd, Denver, CO 80211",
"720-865-0930",
"https://www.google.com/maps/search/?api=1&query=Denver+Public+Library+%E2%80%93+Woodbury+Branch+3265+Federal+Blvd%2C+Denver%2C+CO+80211"
],
[
"Libraries",
"Jefferson County Public Library – Belmar Library",
"~12 min",
"Lakewood. Next to Belmar Park and the Cultural Center. Staff are described as friendly, with a teen section, a good Spanish-language selection and 60 minutes of free computer time. Easy parking.",
"555 S Allison Pkwy, Lakewood, CO 80226",
"303-235-5275",
"https://www.google.com/maps/search/?api=1&query=Jefferson+County+Public+Library+%E2%80%93+Belmar+Library+555+S+Allison+Pkwy%2C+Lakewood%2C+CO+80226"
],
[
"Libraries",
"Englewood Public Library",
"~13 min",
"Englewood. Part of Englewood Station, so it is easy by RTD. The library says all Colorado residents can get a card, with photo ID and proof of address. Libby is available, and Hoopla is limited to Englewood residents.",
"1000 Englewood Pkwy, Englewood, CO 80110",
"303-762-2560",
"https://www.google.com/maps/search/?api=1&query=Englewood+Public+Library+1000+Englewood+Pkwy%2C+Englewood%2C+CO+80110"
],
[
"Libraries",
"Jefferson County Public Library – Arvada Library",
"~16 min",
"Arvada. Jeffco card holders can place holds online and pick up at kiosks. Parking is limited to two hours. Any Colorado resident 17+ can get a Colorado Library Card in person or a Digital Colorado Card online. The Colorado card excludes Hoopla, Kanopy and studio booking.",
"7525 W 57th Ave, Arvada, CO 80002",
"303-235-5275",
"https://www.google.com/maps/search/?api=1&query=Jefferson+County+Public+Library+%E2%80%93+Arvada+Library+7525+W+57th+Ave%2C+Arvada%2C+CO+80002"
],
[
"Libraries",
"Sheridan Library (Arapahoe Libraries)",
"~16 min",
"Closest Arapahoe Libraries branch to your side of town. Free 3D printing, small and cozy, with friendly, tech-savvy staff. Arapahoe Libraries says any Colorado resident with photo ID and proof of address can get a card, in person or as an eCard online.",
"3425 W Oxford Ave, Denver, CO 80236",
"303-542-7279",
"https://www.google.com/maps/search/?api=1&query=Sheridan+Library+%28Arapahoe+Libraries%29+3425+W+Oxford+Ave%2C+Denver%2C+CO+80236"
],
[
"Libraries",
"Bemis Public Library",
"~17 min",
"Littleton. Welcoming staff and a lower-level research area, with equipment to reserve and community programs. It is the city of Littleton's library, so ask about card eligibility and fees for non-residents before you go.",
"6014 S Datura St, Littleton, CO 80120",
"303-795-3961",
"https://www.google.com/maps/search/?api=1&query=Bemis+Public+Library+6014+S+Datura+St%2C+Littleton%2C+CO+80120"
],
[
"Libraries",
"Jefferson County Public Library – Lakewood Library",
"~18 min",
"Lakewood. Very well reviewed (4.7), with free printing, strong kids programming and story times, and a play area for little ones. Also home to the Jeffco administration offices. Open evenings Monday through Thursday.",
"10200 W 20th Ave, Lakewood, CO 80215",
"303-235-5275",
"https://www.google.com/maps/search/?api=1&query=Jefferson+County+Public+Library+%E2%80%93+Lakewood+Library+10200+W+20th+Ave%2C+Lakewood%2C+CO+80215"
],
[
"Libraries",
"Jefferson County Public Library – Columbine Library",
"~19 min",
"Littleton area (Jeffco). Surrounded by a park near Clement Park. One reviewer had trouble re-linking an expired card to Libby after renewing, so confirm your card works with Libby before you leave the desk.",
"7706 W Bowles Ave, Littleton, CO 80123",
"303-235-5275",
"https://www.google.com/maps/search/?api=1&query=Jefferson+County+Public+Library+%E2%80%93+Columbine+Library+7706+W+Bowles+Ave%2C+Littleton%2C+CO+80123"
],
[
"Parks",
"Barnum Recreation Center & Park",
"~4 min",
"Dog park (reviewers say rarely crowded), walking trails, pond, water park, skate/BMX features, plus a rec center. Great for the dog.",
"360 Hooker St, Denver, CO 80219",
"720-865-0350",
"https://www.google.com/maps/search/?api=1&query=Barnum+Recreation+Center+%26+Park+360+Hooker+St%2C+Denver%2C+CO+80219"
],
[
"Parks",
"Barnum East Park",
"~4 min",
"Ball fields and open green space; reviewers say the restroom is often out of service, so bring water.",
"Federal Blvd (near W 5th Ave), Denver, CO 80204",
"No phone listed",
"https://www.google.com/maps/search/?api=1&query=Barnum+East+Park+Federal+Blvd+%28near+W+5th+Ave%29%2C+Denver%2C+CO+80204"
],
[
"Parks",
"Four Winds-Cuatro Vientos Park",
"~5 min",
"Small park with downtown views at sunrise, grills, and a splash area.",
"3800 W Alameda Ave, Denver, CO 80219",
"No phone listed",
"https://www.google.com/maps/search/?api=1&query=Four+Winds-Cuatro+Vientos+Park+3800+W+Alameda+Ave%2C+Denver%2C+CO+80219"
],
[
"Parks",
"Garfield Lake Park",
"~7 min",
"Lake loop for walking or running with big old trees and geese.",
"3600 W Mississippi Ave, Denver, CO 80219",
"No phone listed",
"https://www.google.com/maps/search/?api=1&query=Garfield+Lake+Park+3600+W+Mississippi+Ave%2C+Denver%2C+CO+80219"
],
[
"Parks",
"Paco Sánchez Park",
"~8 min",
"Standout playground with a concrete slide, climbing structure, and splash pad; shady spots for working on a laptop.",
"1290 Knox Ct, Denver, CO 80219",
"No phone listed",
"https://www.google.com/maps/search/?api=1&query=Paco+S%C3%A1nchez+Park+1290+Knox+Ct%2C+Denver%2C+CO+80219"
],
[
"Parks",
"Joseph P. Martinez Park",
"~8 min",
"Newly renovated; trail markers, amphitheater, grill, and a gulch path linking nearby parks.",
"900 N Raleigh St, Denver, CO 80204",
"No phone listed",
"https://www.google.com/maps/search/?api=1&query=Joseph+P.+Martinez+Park+900+N+Raleigh+St%2C+Denver%2C+CO+80204"
],
[
"Parks",
"Belmar Park",
"~12 min",
"Lakewood. Lake, gravel trails, mountain views and the old-town Heritage Lakewood museum right inside. Reviewers walk their dogs here. Some construction has changed the area.",
"801 S Wadsworth Blvd, Lakewood, CO 80226",
"303-987-7800",
"https://www.google.com/maps/search/?api=1&query=Belmar+Park+801+S+Wadsworth+Blvd%2C+Lakewood%2C+CO+80226"
],
[
"Parks",
"Addenbrooke Park",
"~15 min",
"Lakewood. A walking path along a stream, a pond with ducks, a playground, covered picnic areas, and a big open field. A dog owner says they walk here every day.",
"600 S Kipling Pkwy, Lakewood, CO 80226",
"303-987-7800",
"https://www.google.com/maps/search/?api=1&query=Addenbrooke+Park+600+S+Kipling+Pkwy%2C+Lakewood%2C+CO+80226"
],
[
"Parks",
"Sterne Park",
"~17 min",
"Littleton. Park with a train-themed playground, big grass area and picnic benches. Ducks and geese are common. Near downtown Littleton.",
"5800 S Spotswood St, Littleton, CO 80120",
"303-953-7625",
"https://www.google.com/maps/search/?api=1&query=Sterne+Park+5800+S+Spotswood+St%2C+Littleton%2C+CO+80120"
],
[
"Parks",
"Ralston Central Park",
"~18 min",
"Arvada. Large park with what reviewers call one of the best splash pads in Colorado, plus playgrounds, restrooms, lots of grass and picnic tables. A good outing for visiting family. The splash pad runs in warm months.",
"5850 Garrison St, Arvada, CO 80002",
"720-898-7410",
"https://www.google.com/maps/search/?api=1&query=Ralston+Central+Park+5850+Garrison+St%2C+Arvada%2C+CO+80002"
],
[
"Parks",
"Carmody Park",
"~18 min",
"Lakewood. Playground with soft rubber ground, a music area, outdoor workout equipment and a large outdoor pool in summer. Popular for birthday parties.",
"2200 S Kipling St, Lakewood, CO 80227",
"303-987-7800",
"https://www.google.com/maps/search/?api=1&query=Carmody+Park+2200+S+Kipling+St%2C+Lakewood%2C+CO+80227"
],
[
"Parks",
"Centennial Park",
"~18 min",
"Englewood. A short loop of about 0.9 miles around a pond, with fishing and bird watching. Surrounded by industrial land, so it is quiet at lunchtime.",
"4630 S Decatur St, Englewood, CO 80110",
"303-762-2680",
"https://www.google.com/maps/search/?api=1&query=Centennial+Park+4630+S+Decatur+St%2C+Englewood%2C+CO+80110"
],
[
"Parks",
"Robert F. Clement Park",
"~19 min",
"Littleton. A huge lakeside park with a loop path, playgrounds, a splash pad, sports fields and a library branch. It is also the site of the Columbine Memorial. Rated 4.7 across 4,000 reviews.",
"7306 W Bowles Ave, Littleton, CO 80123",
"303-409-2600",
"https://www.google.com/maps/search/?api=1&query=Robert+F.+Clement+Park+7306+W+Bowles+Ave%2C+Littleton%2C+CO+80123"
],
[
"Parks",
"Duncan Park",
"~20 min",
"Englewood. Neighborhood park with a playground and an unfenced off-leash dog area, popular for dog meetups. Locals treat it as a community hub and love the miniature train.",
"4880 S Pennsylvania St, Englewood, CO 80113",
"No phone listed",
"https://www.google.com/maps/search/?api=1&query=Duncan+Park+4880+S+Pennsylvania+St%2C+Englewood%2C+CO+80113"
],
[
"Parks",
"Belleview Park",
"~20 min",
"Englewood. Peaceful park with creek splash spots and a miniature train ride for kids. The train runs in summer, so check the season.",
"5001 S Inca Dr, Englewood, CO 80110",
"303-798-6927",
"https://www.google.com/maps/search/?api=1&query=Belleview+Park+5001+S+Inca+Dr%2C+Englewood%2C+CO+80110"
],
[
"Parks",
"Cornerstone Park",
"~20 min",
"Littleton. A 65-acre sports park with soccer, baseball, tennis, a skating and hockey rink, and a playground with mountain views. A reviewer notes the splash pad is gone.",
"5150 S Windermere St, Littleton, CO 80120",
"303-953-7625",
"https://www.google.com/maps/search/?api=1&query=Cornerstone+Park+5150+S+Windermere+St%2C+Littleton%2C+CO+80120"
],
[
"Parks",
"Clear Creek Valley Park",
"~21 min",
"Arvada. Big playground, gazebos, basketball and pickleball courts, and a trail along the creek. Closest suburban park in this group, near Highway 36 and I-76. A reviewer notes the playground is close to the water, so watch little ones.",
"3700 W 58th Pl, Arvada, CO 80002",
"303-650-7500",
"https://www.google.com/maps/search/?api=1&query=Clear+Creek+Valley+Park+3700+W+58th+Pl%2C+Arvada%2C+CO+80002"
],
[
"Parks",
"Lake Arbor Park",
"~23 min",
"Arvada. Peaceful lake with a paved loop path, good for strollers and wheelchairs. Birds, turtles and ducks. No swimming. Good for a dog walk on leash.",
"6450 W Pomona Dr, Arvada, CO 80003",
"720-898-7400",
"https://www.google.com/maps/search/?api=1&query=Lake+Arbor+Park+6450+W+Pomona+Dr%2C+Arvada%2C+CO+80003"
],
[
"Hikes & Trails",
"Sanderson Gulch Trail",
"~8 min",
"Wide, shaded path nearest to home that's good for walks with the dog and strollers; lightly trafficked. Reviews say it can be rough around the edges, so go in daylight.",
"Sanderson Gulch Trail, Denver, CO 80219",
"No phone listed",
"https://www.google.com/maps/search/?api=1&query=Sanderson+Gulch+Trail+Sanderson+Gulch+Trail%2C+Denver%2C+CO+80219"
],
[
"Hikes & Trails",
"Sloan's Lake Park",
"~9 min",
"Loop around the lake with an unpaved lower-impact path and skyline views; a reviewer reports spotting a bald eagle.",
"1700 N Sheridan Blvd, Denver, CO 80212",
"720-913-1311",
"https://www.google.com/maps/search/?api=1&query=Sloan%27s+Lake+Park+1700+N+Sheridan+Blvd%2C+Denver%2C+CO+80212"
],
[
"Hikes & Trails",
"Platte River / Cherry Creek confluence",
"~10 min",
"Nature spot where two trails meet by the water; part of the Front Range trail network.",
"Colorado Front Range Trl, Denver, CO 80204",
"No phone listed",
"https://www.google.com/maps/search/?api=1&query=Platte+River+%2F+Cherry+Creek+confluence+Colorado+Front+Range+Trl%2C+Denver%2C+CO+80204"
],
[
"Hikes & Trails",
"Bear Creek Park / Greenbelt",
"~15 min",
"Easy creekside walk that reviewers like for dogs; good fall color.",
"3550 S Raleigh St, Denver, CO 80236",
"No phone listed",
"https://www.google.com/maps/search/?api=1&query=Bear+Creek+Park+%2F+Greenbelt+3550+S+Raleigh+St%2C+Denver%2C+CO+80236"
],
[
"Hikes & Trails",
"Bear Creek Greenbelt",
"~16 min",
"Lakewood. Open space with wooded trails, bridges and creekside paths, good for a two- hour walk and dog socializing. Parking and use rules vary, so check signs.",
"2800 S Estes St, Lakewood, CO 80227",
"303-987-7800",
"https://www.google.com/maps/search/?api=1&query=Bear+Creek+Greenbelt+2800+S+Estes+St%2C+Lakewood%2C+CO+80227"
],
[
"Hikes & Trails",
"Hayden Park (Green Mountain)",
"~20 min",
"Lakewood. Miles of trails for beginners through experts, with views of the hogback and the Denver skyline. Great for hiking or biking with the dog. Crowded on weekends, so go early.",
"1000 S Rooney Rd, Lakewood, CO 80228",
"303-697-6159",
"https://www.google.com/maps/search/?api=1&query=Hayden+Park+%28Green+Mountain%29+1000+S+Rooney+Rd%2C+Lakewood%2C+CO+80228"
],
[
"Hikes & Trails",
"Van Bibber Open Space",
"~21 min",
"Arvada. Mixed paved, gravel and boardwalk trails with views of the Front Range, restrooms and picnic areas. Reviewers say it is dog friendly. A good easy trail close to home.",
"5575 Ward Rd, Arvada, CO 80002",
"720-898-7000",
"https://www.google.com/maps/search/?api=1&query=Van+Bibber+Open+Space+5575+Ward+Rd%2C+Arvada%2C+CO+80002"
],
[
"Hikes & Trails",
"Big Dry Creek Trail",
"~21 min",
"Englewood. Paved creekside trail, popular for dog walks and kids. One reviewer reported a car break-in at a trailhead, so don't leave valuables in your vehicle.",
"Big Dry Creek, Englewood, CO 80110",
"No phone listed",
"https://www.google.com/maps/search/?api=1&query=Big+Dry+Creek+Trail+Big+Dry+Creek%2C+Englewood%2C+CO+80110"
],
[
"Hikes & Trails",
"Bear Creek Lake Park",
"~22 min",
"Two lakes, trails, and plenty of open space for walks.",
"15600 W Morrison Rd, Lakewood, CO 80228",
"303-697-6159",
"https://www.google.com/maps/search/?api=1&query=Bear+Creek+Lake+Park+15600+W+Morrison+Rd%2C+Lakewood%2C+CO+80228"
],
[
"Hikes & Trails",
"Dinosaur Ridge (East Cretaceous Trailhead)",
"~23 min",
"Fossil footprints and dinosaur bones on a short hike; reviewers love it. Pair with Red Rocks.",
"Morrison, CO 80465",
"No phone listed",
"https://www.dinoridge.org/"
],
[
"Hikes & Trails",
"Matthews/Winters Park",
"~24 min",
"Moderate hike with clean restrooms at the trailhead; near Red Rocks and Golden.",
"1103 County Rd 93, Golden, CO 80401",
"303-271-5925",
"https://www.google.com/maps/search/?api=1&query=Matthews%2FWinters+Park+1103+County+Rd+93%2C+Golden%2C+CO+80401"
],
[
"Hikes & Trails",
"Mount Falcon Park (East Trailhead)",
"~25 min",
"Gentle hike with ways to extend it; go early because mid-morning gets busy.",
"3852 Vine St, Morrison, CO 80465",
"303-271-5925",
"https://www.google.com/maps/search/?api=1&query=Mount+Falcon+Park+%28East+Trailhead%29+3852+Vine+St%2C+Morrison%2C+CO+80465"
],
[
"Hikes & Trails",
"Lake Mary Loop Trail (Rocky Mountain Arsenal)",
"~26 min",
"Wildlife refuge loop where reviewers see bison, deer, and rabbits. Farther northeast; confirm dog rules before bringing the dog.",
"Lake Mary Trail, Denver, CO 80239",
"No phone listed",
"https://www.fws.gov/refuge/rocky-mountain-arsenal"
],
[
"Hikes & Trails",
"South Valley Park",
"~30 min",
"Littleton. Hogback trails near red rocks, good for hiking, running and biking. Reviewers say trails are well used and courteous. Rated 4.8 across 1,200 reviews.",
"90 S Valley Rd, Littleton, CO 80401",
"303-271-5925",
"https://www.google.com/maps/search/?api=1&query=South+Valley+Park+90+S+Valley+Rd%2C+Littleton%2C+CO+80401"
],
[
"Hikes & Trails",
"Lair o' the Bear Park",
"~31 min",
"Creekside walks in the foothills; one reviewer saw a bear in the creek within minutes, so keep dogs close and know bear safety.",
"22550 CO-74, Idledale, CO 80453",
"303-271-5925",
"https://www.google.com/maps/search/?api=1&query=Lair+o%27+the+Bear+Park+22550+CO-74%2C+Idledale%2C+CO+80453"
],
[
"Hikes & Trails",
"Mount Galbraith Loop Trail",
"~31 min",
"Near Arvada and Golden, in Jefferson County Open Space. A hike that reviewers call not too hard, with flowers in spring and views of snowcapped peaks. The small lot fills up, so arrive early.",
"Mount Galbraith Loop, Golden, CO 80403",
"303-271-5925",
"https://www.google.com/maps/search/?api=1&query=Mount+Galbraith+Loop+Trail+Mount+Galbraith+Loop%2C+Golden%2C+CO+80403"
],
[
"Hikes & Trails",
"Deer Creek Canyon Park",
"~32 min",
"Littleton. Mostly shaded trails with views and enough parking compared to other trailheads, but busy on weekends. Watch for mountain bikes. Go early.",
"13388 Grizzly Dr, Littleton, CO 80127",
"303-271-5925",
"https://www.google.com/maps/search/?api=1&query=Deer+Creek+Canyon+Park+13388+Grizzly+Dr%2C+Littleton%2C+CO+80127"
],
[
"Hikes & Trails",
"Waterton Canyon",
"~38 min",
"Littleton. A wide, easy gravel road following the South Platte River, with bighorn sheep, deer and birds. As far as I know pets are not allowed here, so confirm before bringing the dog.",
"12437 Waterton Canyon, Littleton, CO 80127",
"303-634-3745",
"https://www.google.com/maps/search/?api=1&query=Waterton+Canyon+12437+Waterton+Canyon%2C+Littleton%2C+CO+80127"
],
[
"Hikes & Trails",
"Roxborough State Park",
"~47 min",
"Littleton area. Red rock formations and the easy Fountain Valley loop. A state park pass is required. I believe pets are not allowed on the trails, so confirm with the park.",
"4751 Roxborough Dr, Littleton, CO 80125",
"303-973-3959",
"https://www.google.com/maps/search/?api=1&query=Roxborough+State+Park+4751+Roxborough+Dr%2C+Littleton%2C+CO+80125"
],
[
"Events & Things to Do",
"Art District on Santa Fe – First Friday",
"~7 min",
"Monthly gallery walk on the first Friday; breweries and food nearby and a queer-friendly, creative crowd.",
"858 Santa Fe Dr, Denver, CO 80204",
"720-446-8813",
"https://artdistrictonsantafe.com/"
],
[
"Events & Things to Do",
"Molly Brown House Museum",
"~8 min",
"Historic home of Titanic survivor Molly Brown (4.7 stars). Closed Mondays.",
"1340 Pennsylvania St, Denver, CO 80203",
"303-832-4092",
"https://mollybrown.org/"
],
[
"Events & Things to Do",
"Museum for Black Girls",
"~8 min",
"Immersive, highly rated (4.6) museum experience. Closed Mondays.",
"500 16th St Mall #261, Denver, CO 80202",
"720-263-2353",
"https://www.google.com/maps/search/?api=1&query=Museum+for+Black+Girls+500+16th+St+Mall+%23261%2C+Denver%2C+CO+80202"
],
[
"Events & Things to Do",
"Meow Wolf – Convergence Station",
"~9 min",
"Immersive art installation; plan 3-4 hours. Can be overstimulating, but there are break areas. Evening 21+ events too.",
"1338 1st St, Denver, CO 80204",
"866-636-9969",
"https://meowwolf.com/visit/denver"
],
[
"Events & Things to Do",
"International Church of Cannabis (Elevationist)",
"~9 min",
"Gothic-revival church covered in psychedelic murals. Per past reporting, it opens to the public some weekend afternoons with no consumption allowed; confirm current hours. Coordinates approximate.",
"400 S Logan St, Denver, CO 80209",
"No phone listed",
"https://www.elevationist.org/"
],
[
"Events & Things to Do",
"Museum of Contemporary Art Denver",
"~9 min",
"Smaller contemporary art museum (4.3). Closed Mondays.",
"1485 Delgany St, Denver, CO 80202",
"303-298-7554",
"https://mcadenver.org/"
],
[
"Events & Things to Do",
"EscapeWorks Denver – Convention Center",
"~9 min",
"4.9 stars, 5,000+ reviews; well-themed escape rooms with great decor.",
"1529 Champa St, Denver, CO 80202",
"720-670-8355",
"https://www.google.com/maps/search/?api=1&query=EscapeWorks+Denver+%E2%80%93+Convention+Center+1529+Champa+St%2C+Denver%2C+CO+80202"
],
[
"Events & Things to Do",
"Denver Art Museum",
"~10 min",
"4.7 stars; reviewers say you could spend a day per floor. Closed some weekdays; check hours.",
"100 W 14th Ave Pkwy, Denver, CO 80204",
"720-865-5000",
"https://www.denverartmuseum.org/"
],
[
"Events & Things to Do",
"Denver Botanic Gardens",
"~11 min",
"Quiet winter walk; reviewers mention wild bunnies and birds around the grounds. Shorter winter hours.",
"1007 York St, Denver, CO 80206",
"720-865-3500",
"https://www.botanicgardens.org/"
],
[
"Events & Things to Do",
"F1 Arcade Denver",
"~12 min",
"Racing simulators plus bar and food; reviewers say fun for all skill levels.",
"2734 Walnut St, Denver, CO 80205",
"720-776-3131",
"https://f1arcade.com/"
],
[
"Events & Things to Do",
"Lakewood Cultural Center",
"~12 min",
"Lakewood. Plays, musicals and concerts, plus art galleries and classes. Reviewers praise stagecraft and affordable classes.",
"470 S Allison Pkwy, Lakewood, CO 80226",
"303-987-7845",
"https://www.google.com/maps/search/?api=1&query=Lakewood+Cultural+Center+470+S+Allison+Pkwy%2C+Lakewood%2C+CO+80226"
],
[
"Events & Things to Do",
"Heritage Lakewood Belmar Park",
"~12 min",
"Lakewood. A free living-history museum with preserved farm buildings and equipment inside Belmar Park. Good for a short visit with a gift shop and exhibits.",
"801 S Yarrow St, Lakewood, CO 80226",
"303-987-7850",
"https://www.google.com/maps/search/?api=1&query=Heritage+Lakewood+Belmar+Park+801+S+Yarrow+St%2C+Lakewood%2C+CO+80226"
],
[
"Events & Things to Do",
"Historic Englewood Museum",
"~13 min",
"Englewood. Small museum run by volunteers with Cinderella City mall history and a VR simulation. Hours are limited, so call ahead.",
"1000 Englewood Pkwy, Englewood, CO 80110",
"303-242-3257",
"https://www.google.com/maps/search/?api=1&query=Historic+Englewood+Museum+1000+Englewood+Pkwy%2C+Englewood%2C+CO+80110"
],
[
"Events & Things to Do",
"Denver Zoo",
"~14 min",
"Open daily 9-4; free parking garage. Zoo Lights runs in the evenings (timed entry; very crowded on busy nights).",
"2300 Steele St, Denver, CO 80205",
"720-337-1400",
"https://denverzoo.org/"
],
[
"Events & Things to Do",
"Denver Zoo Lights (seasonal)",
"~14 min",
"Holiday light show with hot cocoa and cider; confirm dates and buy timed tickets ahead.",
"2900 E 23rd Ave, Denver, CO 80205",
"720-337-1400",
"https://denverzoo.org/zoolights"
],
[
"Events & Things to Do",
"Immersive Gamebox",
"~14 min",
"4.9 stars; private rooms with full-body video games for small groups.",
"825 Albion St, Denver, CO 80220",
"888-471-4126",
"https://www.immersivegamebox.com/"
],
[
"Events & Things to Do",
"Lava Island",
"~14 min",
"Englewood. Big indoor playground with an all-day pass. Mostly for families with kids, and parents pay admission. Rated 4.8.",
"139 W Hampden Ave, Englewood, CO 80110",
"303-567-6500",
"https://www.google.com/maps/search/?api=1&query=Lava+Island+139+W+Hampden+Ave%2C+Englewood%2C+CO+80110"
],
[
"Events & Things to Do",
"Denver Museum of Nature & Science",
"~15 min",
"Dinosaurs, a Colorado gem and mineral hall, and wildlife dioramas. Open until 9 pm Fridays; special exhibits cost extra.",
"2001 Colorado Blvd, Denver, CO 80205",
"303-370-6000",
"https://www.dmns.org/"
],
[
"Events & Things to Do",
"Beat The Bomb Denver",
"~17 min",
"4.9-star team puzzle game where you defuse a 'bomb'; closed Mondays.",
"3863 Steele St Unit 1273, Denver, CO 80205",
"518-207-9440",
"https://beatthebomb.com/"
],
[
"Events & Things to Do",
"Skiptown Denver",
"~17 min",
"Off-leash dog park with a bar and food in one spot, plus daycare and boarding (4.3 stars, 540+ reviews). Reviewers like that dogs are grouped by temperament and that vaccines are checked, and the staff get a lot of praise. Open 6 am-9 pm daily. Good for Ringo; a few reviews mention owners needing to supervise their own dogs closely.",
"3833 Steele St Ste 1332, Denver, CO 80205",
"720-740-1687",
"https://www.google.com/maps/search/?api=1&query=Skiptown+Denver+3833+Steele+St+Ste+1332%2C+Denver%2C+CO+80205"
],
[
"Events & Things to Do",
"Arvada Farmers Market (Olde Town)",
"~17 min",
"Arvada. Weekend farmers market in Olde Town with produce, baked goods and crafts. Season and days change, so confirm before you go.",
"5660 Olde Wadsworth Blvd, Arvada, CO 80002",
"No phone listed",
"https://www.google.com/maps/search/?api=1&query=Arvada+Farmers+Market+%28Olde+Town%29+5660+Olde+Wadsworth+Blvd%2C+Arvada%2C+CO+80002"
],
[
"Events & Things to Do",
"Littleton Museum",
"~17 min",
"Littleton. Living-history museum with period farms, costumed interpreters and animals. Entry is typically free, so confirm.",
"6028 S Gallup St, Littleton, CO 80120",
"303-795-3950",
"https://www.google.com/maps/search/?api=1&query=Littleton+Museum+6028+S+Gallup+St%2C+Littleton%2C+CO+80120"
],
[
"Events & Things to Do",
"Slick City Action Park",
"~18 min",
"Lakewood. Indoor action park with slides and obstacle courses for kids and adults. Waivers and grippy socks are required. Better on weekday mornings to avoid crowds.",
"14500 W Colfax Dr Ste 610, Lakewood, CO 80401",
"720-798-6333",
"https://www.google.com/maps/search/?api=1&query=Slick+City+Action+Park+14500+W+Colfax+Dr+Ste+610%2C+Lakewood%2C+CO+80401"
],
[
"Events & Things to Do",
"The Hudson Gardens & Event Center",
"~18 min",
"Littleton. Quiet garden with ponds, art and a gift shop. Hot cocoa on cold days was popular with a reviewer. Seasonal events, so check the calendar.",
"6115 S Santa Fe Dr, Littleton, CO 80120",
"303-797-8565",
"https://www.google.com/maps/search/?api=1&query=The+Hudson+Gardens+%26+Event+Center+6115+S+Santa+Fe+Dr%2C+Littleton%2C+CO+80120"
],
[
"Events & Things to Do",
"Arvada Center for the Arts and Humanities",
"~20 min",
"Arvada. Theater, concerts and galleries in an intimate venue. Reviewers say there is no bad seat and the acoustics are excellent. Check the calendar for shows and exhibits.",
"6901 Wadsworth Blvd, Arvada, CO 80003",
"720-898-7200",
"https://www.google.com/maps/search/?api=1&query=Arvada+Center+for+the+Arts+and+Humanities+6901+Wadsworth+Blvd%2C+Arvada%2C+CO+80003"
],
[
"Events & Things to Do",
"Red Rocks Park & Amphitheatre",
"~25 min",
"Iconic outdoor venue; check the concert calendar since winter shows are limited. Coordinates approximate.",
"18300 W Alameda Pkwy, Morrison, CO 80465",
"No phone listed",
"https://www.redrocksonline.com/"
],
[
"Events & Things to Do",
"Denver Botanic Gardens at Chatfield Farms",
"~28 min",
"Littleton. A working farm and gardens with historic buildings and walking paths. Beautifully maintained and good for an easy outing. Confirm ticket prices and hours.",
"8500 W Deer Creek Canyon Rd, Littleton, CO 80128",
"720-865-3500",
"https://www.google.com/maps/search/?api=1&query=Denver+Botanic+Gardens+at+Chatfield+Farms+8500+W+Deer+Creek+Canyon+Rd%2C+Littleton%2C+CO+80128"
]
];
// "The Year Ahead" from the guide, by month
const GUIDE_YEAR = {"12": ["Denver Zoo Lights and Blossoms of Light at Denver Botanic Gardens run late November to New Year's. Buy timed tickets ahead.", "Grand Illumination and the Parade of Lights: the City and County Building and Union Station light up for the holidays."], "1": ["National Western Stock Show: a 16-day livestock, rodeo and horse show.", "Lunar New Year at the Far East Center on Federal Blvd, a short drive from home.", "Zoo Lights and Blossoms of Light wrap up around New Year's."], "2": ["Denver Restaurant Week (late February): multi-course dinners at $25, $35 or $45."], "3": ["St. Patrick's Day Parade downtown."], "4": ["Spring arrives (with a surprise snowstorm or two). The average last snowfall is around April 27."], "5": ["Bolder Boulder 10K on Memorial Day."], "6": ["Summer concerts and music festivals begin."], "7": ["Cherry Creek Arts Festival: a free three-day celebration of visual, culinary and performing arts."], "8": ["Red Rocks hosts a concert nearly every night."], "9": ["Westwood Chile Fest in your own part of town.", "Aspens peak in the mountains in late September and early October."], "10": ["Corn maze at Denver Botanic Gardens at Chatfield, plus fall color in the mountains."], "11": ["Zoo Lights and Blossoms of Light open in late November."]};
// "Your Denver Bucket List" from the guide
const BUCKET = [["Close to home", "Walk or bike around Sloan's Lake at sunset"], ["Close to home", "Wander Santa Fe Drive on a First Friday art walk"], ["Close to home", "Try a patio in the neighborhood with Ringo"], ["Close to home", "Visit Denver Botanic Gardens"], ["Close to home", "Eat something new from the Asian markets on Federal"], ["Close to home", "Ride the W Line light rail once, just to see it"], ["A little farther", "Red Rocks for a concert or a sunrise walk"], ["A little farther", "Golden and Clear Creek on a free afternoon"], ["A little farther", "A day in Boulder"], ["A little farther", "See the Denver Zoo Lights or Blossoms of Light"], ["A little farther", "Rocky Mountain National Park in summer"], ["A little farther", "Soak in Glenwood Springs for a weekend"]];
// Highly recommended spots that aren't in the guide (yet)
const DENVER_EXTRAS = [
[
"Kirkland Museum of Fine & Decorative Art",
"https://www.kirklandmuseum.org/",
"A huge decorative arts collection, including art glass, ceramics and furniture. A must for a stained glass and Depression glass lover."
],
[
"Butterfly Pavilion (Westminster)",
"https://butterflies.org/",
"A warm tropical room full of butterflies, perfect on a snowy day."
],
[
"Downtown Aquarium",
"https://www.aquariumrestaurants.com/downtownaquariumdenver/",
"Sharks, a tiger exhibit and a restaurant beside the tanks."
],
[
"Denver Center for the Performing Arts",
"https://www.denvercenter.org/",
"Broadway tours at the Buell Theatre and local productions all year."
],
[
"Wings Over the Rockies Air & Space Museum",
"https://wingsmuseum.org/",
"Planes and spacecraft in a historic Lowry hangar."
],
[
"History Colorado Center",
"https://www.historycolorado.org/history-colorado-center",
"Hands-on Colorado history, right downtown."
],
[
"Clyfford Still Museum",
"https://clyffordstillmuseum.org/",
"A striking museum next to the Denver Art Museum."
],
[
"Tattered Cover Book Store",
"https://www.tatteredcover.com/",
"Denver's beloved independent bookstore."
],
[
"Colorado Railroad Museum (Golden)",
"https://coloradorailroadmuseum.org/",
"Historic trains and a roundhouse; pairs well with a Golden day trip."
],
[
"Casa Bonita (Lakewood)",
"https://www.casabonitadenver.com/",
"Cliff divers, caves and pure kitsch, revived by the South Park creators."
]
];
