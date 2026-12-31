// The deck. Each line: id | year | label on the card | where the picture comes from
//   a plain name        -> lead picture of that Wikipedia article
//   file:Name.jpg      -> that exact file on Wikimedia Commons
//   food:barcode       -> front of the pack from Open Food Facts (food cards show packaging, not food)
//   pic:https://...     -> the maker's own product photo, or a shop's or museum's studio photo
//   tv:Show name        -> poster from TVmaze (or tv:#431 for one exact show)
//   album:Title/Artist  -> front cover from MusicBrainz + Cover Art Archive (or album:#id for one exact MusicBrainz release group)
// After a change here, run:  npm run cards
export const BUCKETS = [
  { id: 'stuff', name: 'Stuff we bought', cats: ['cars', 'toys', 'gadgets', 'candy', 'snacks', 'drinks', 'companies'] },
  { id: 'fun', name: 'Entertainment', cats: ['films', 'tv', 'albums', 'songs', 'games'] },
  { id: 'places', name: 'History and places', cats: ['events', 'landmarks', 'art'] },
  { id: 'people', name: 'People', cats: ['sport', 'faces'] },
];
export const CATS = {
  cars: 'Cars', toys: 'Toys', gadgets: 'Gadgets', candy: 'Candy', snacks: 'Snacks', drinks: 'Drinks', companies: 'Companies', films: 'Movies', tv: 'TV shows',
  albums: 'Albums', songs: 'Songs', games: 'Video games', events: 'Big events', landmarks: 'Landmarks', art: 'Art',
  sport: 'Sports', faces: 'Famous births',
};
// Designed artwork is never cropped: the shape is part of the picture.
export const NEVER_CROP = ['films', 'tv', 'albums', 'songs', 'games', 'art'];

// Packaging loves to print its founding year. These patches are smoothed over so the picture
// doesn't give the answer away: [left, top, right, bottom] as fractions, then brush size
// (or 'corners' / 'down' to paint from the colours at the edge, or a plain '#colour').
export const HIDE = {
  guinness: [[0.3889, 0.3854, 0.4178, 0.4110, '#e4b46a'], [0.4444, 0.3880, 0.4611, 0.3956, '#e4b46a'], [0.3967, 0.4110, 0.4244, 0.4353, '#e4b46a'], [0.4500, 0.4149, 0.4644, 0.4213, '#e4b46a'], [0.4556, 0.4213, 0.4733, 0.4302, '#e4b46a'], [0.4056, 0.4315, 0.4322, 0.4545, '#e4b46a'], [0.4489, 0.4315, 0.4656, 0.4379, '#e4b46a'], [0.4511, 0.4392, 0.4689, 0.4469, '#e4b46a'], [0.4167, 0.4558, 0.4389, 0.4789, '#e4b46a'], [0.4633, 0.4571, 0.4867, 0.4699, '#e4b46a'], [0.4100, 0.4661, 0.4189, 0.4776, '#e4b46a'], [0.4111, 0.4891, 0.4467, 0.5109, '#e4b46a'], [0.4189, 0.5096, 0.4578, 0.5378, '#e4b46a'], [0.4278, 0.5416, 0.4678, 0.5762, '#e4b46a'], [0.4378, 0.5749, 0.4767, 0.6069, '#e4b46a']],
  heinz: [[0.302, 0.68, 0.7, 0.79, 'corners']],
  durerhare: [[0.536, 0.853, 0.612, 0.881, 'corners']],
  declaration: [[0.598, 0.016, 0.83, 0.056, 'corners']],
  winterg1: [[0.205, 0.934, 0.805, 0.955, 'corners']],
  roswell: [[0.5, 0.148, 0.6, 0.2, 'corners']],
  millerhigh: [[0.43, 0.266, 0.485, 0.29, 'corners'], [0.52, 0.266, 0.578, 0.29, 'corners']],
  cinderella: [[.036, .034, .185, .134, 81]],
  fresca: [[0.365, 0.268, 0.47, 0.315, 25], [0.525, 0.268, 0.63, 0.315, 25]],
  drpepper: [[0.587, 0.402, 0.634, 0.436, 'corners'], [0.632, 0.393, 0.678, 0.428, 'corners'], [0.676, 0.381, 0.718, 0.418, 'corners']],
  awroot: [[0.395, 0.733, 0.605, 0.766, 'down']],
  rccola: [[0.6, 0.468, 0.645, 0.5, 'corners'], [0.64, 0.448, 0.69, 0.485, 'corners'], [0.685, 0.425, 0.735, 0.462, 'corners']],
  ibc: [[0.42, 0.27, 0.575, 0.303, 17], [0.425, 0.683, 0.57, 0.716, 17]],
  cheerwine: [[0.375, 0.56, 0.645, 0.599, 'corners']],
  canadadry: [[0.442, 0.376, 0.476, 0.397, 'corners'], [0.474, 0.37, 0.512, 0.39, 'corners'], [0.508, 0.366, 0.555, 0.383, 'corners']],
  drumstick: [[0.563, 0.169, 0.6, 0.197, 'corners'], [0.597, 0.175, 0.642, 0.206, 'corners'], [0.638, 0.186, 0.668, 0.214, 'corners'], [0.665, 0.196, 0.7, 0.222, 'corners']],
  corona: [[0.455, 0.662, 0.555, 0.692, 13]],
  squirt: [[0.219, 0.583, 0.2445, 0.63, 'corners'], [0.232, 0.558, 0.254, 0.586, 'corners'], [0.244, 0.543, 0.279, 0.568, 'corners']],
  bigred: [[0.598, 0.631, 0.646, 0.664, 'corners']],
};
// Shop photos sometimes carry a label strip down one side. Keep only [left, top, right, bottom].
export const CROP = {
  bandaid: [0.25, 0, 1, 0.755],
  bears: [0.035, 0.05, 0.965, 0.95],
  flatiron: [0.07, 0, 0.93, 1],
  sharpie: [0, 0, 1, 0.76],
  budlight: [0, 0, 0.47, 1],
  millerhigh: [0, 0, 0.47, 1],
  budweiser: [0, 0, 0.45, 1],
  nutella: [0, 0, 0.5, 1],
  animalcrackers: [0, 0, 1, 0.745],
  fijiwater: [0, 0, 0.78, 1],
  clifbar: [0, 0, 0.735, 1],
  grapenuts: [0, 0, 0.73, 1],
  hotpockets: [0, 0, 1, 0.76],
  redbull: [0.1, 0, 0.9, 0.775],
  ritz: [0, 0, 1, 0.755],
  digiorno: [0, 0, 1, 0.78],
  aquafina: [0, 0, 0.72, 1],
  eggo: [0, 0.305, 1, 0.9],
  monster: [0, 0, 1, 0.76],
  oreo: [0, 0, 1, 0.74],
  codered: [0, 0, 0.74, 1],
  ovaltine: [0, 0, 0.8, 1],
  powerade: [0.455, 0, 1, 1],
  rockstar: [0, 0, 0.74, 1],
  v8: [0, 0, 0.421, 1],
  celsius: [0.6, 0, 1, 0.74],
  planters: [0, 0, 1, 0.93],
};
// Silver and white packs that look wrong on a coloured tile.
export const PLAIN = ['dietcoke', 'dietpepsi'];
// Pale boxes that the white-background check would mistake for empty space.
export const AS_IS = ['crystalpepsi'];
// Things that look best cut out and stood on a tinted tile.
export const OBJECTS = ['toys', 'gadgets', 'candy', 'snacks', 'drinks', 'companies'];

export const DECK = {
  cars: `
model-t | 1908 | Ford Model T | Ford Model T
modela | 1927 | Ford Model A | Ford Model A (1927–1931)
airflow | 1934 | Chrysler Airflow | Chrysler Airflow
suburban | 1935 | Chevrolet Suburban | file:1936 Chevrolet Suburban (15019443381).jpg
beetle | 1938 | Volkswagen Beetle | Volkswagen Beetle
willys | 1941 | The Jeep | file:1942Jeep.jpg
twocv | 1948 | Citroën 2CV | Citroën 2CV
porsche356 | 1948 | Porsche 356 | Porsche 356
landrover | 1948 | Land Rover | file:Land Rover Series I 1948 (HUE 166).jpg
fseries | 1948 | Ford F-Series truck | file:1951 Ford F1 or F2 in Greenwich.jpg
belair | 1950 | Chevrolet Bel Air | file:1951 Chevrolet Deluxe Bel Air Hardtop Coupé.jpg
vwbus | 1950 | Volkswagen Bus | Volkswagen Type 2
landcruiser | 1951 | Toyota Land Cruiser | file:Toyota jeep-bj 1951 pictures 1 b.jpg
corvette | 1953 | Chevrolet Corvette | Chevrolet Corvette (C1)
eldorado | 1953 | Cadillac Eldorado | file:1953 Eldorado (14245524610).jpg
gullwing | 1954 | Mercedes-Benz 300 SL | Mercedes-Benz 300 SL
thunderbird | 1955 | Ford Thunderbird | Ford Thunderbird
citroends | 1955 | Citroën DS | Citroën DS
karmannghia | 1955 | Karmann Ghia | Volkswagen Karmann Ghia
fiat500 | 1957 | Fiat 500 | Fiat 500
trabant | 1957 | Trabant | file:Trabant601.jpg
edsel | 1958 | The Edsel | file:58 Edsel Corsair (9130191315).jpg
impala | 1958 | Chevrolet Impala | file:1958 Chevrolet Bel Air Impala Sport Coupe, front left, 06-15-2024.jpg
mini | 1959 | The Mini | Mini
elcamino | 1959 | Chevrolet El Camino | file:59 El Camino.jpg
corvair | 1960 | Chevrolet Corvair | Chevrolet Corvair
etype | 1961 | Jaguar E-Type | Jaguar E-Type
ferrarigto | 1962 | Ferrari 250 GTO | Ferrari 250 GTO
cobra | 1962 | Shelby Cobra | file:Shelby_AC_Cobra,_CSX2000.JPG
stingray | 1963 | Corvette Sting Ray | Chevrolet Corvette (C2)
db5 | 1963 | Aston Martin DB5 | Aston Martin DB5
riviera | 1963 | Buick Riviera | file:Buick Riviera silver (cropped).jpg
mustang | 1964 | Ford Mustang | Ford Mustang (first generation)
gto | 1964 | Pontiac GTO | file:1966 Pontiac GTO (14229809133) (cropped).jpg
barracuda | 1964 | Plymouth Barracuda | file:1964 Plymouth Barracuda, front left (Cruisin' the River Lowellville Car Cruise, July 17, 2023).jpg
porsche911 | 1964 | Porsche 911 | Porsche 911 (classic)
fordgt40 | 1964 | Ford GT40 | Ford GT40
chevelle | 1964 | Chevrolet Chevelle | file:1964 Chevrolet Chevelle 300 4-door sedan, front left (Wings-n-Wheels 2023).jpg
bronco | 1966 | Ford Bronco | file:Ford Bronco.jpg
corolla | 1966 | Toyota Corolla | file:1966 Toyota Corolla 03.jpg
miura | 1966 | Lamborghini Miura | Lamborghini Miura
charger | 1966 | Dodge Charger | file:Atlantic Nationals Antique Cars (34552361283).jpg
camaro | 1967 | Chevrolet Camaro | file:1967 Chevrolet Camaro Sport Coupe.JPG
cougar | 1967 | Mercury Cougar | file:1967 Mercury Cougar, front right, 06-15-2024.jpg
firebird | 1967 | Pontiac Firebird | file:1967 Pontiac Firebird 400 (30250531103) (cropped).jpg
toyota2000 | 1967 | Toyota 2000GT | Toyota 2000GT
roadrunner | 1968 | Plymouth Road Runner | Plymouth Road Runner
z240 | 1969 | Datsun 240Z | file:Mondial de l'Automobile 2010, Paris - France (5058929956).jpg
blazer | 1969 | Chevrolet Blazer | file:1972 K5 Blazer.jpg
challenger-car | 1970 | Dodge Challenger | file:1970 Dodge Challenger RT 440 Magnum (13440447413) (cropped).jpg
gremlin | 1970 | AMC Gremlin | AMC Gremlin
pinto | 1970 | Ford Pinto | Ford Pinto
rangerover | 1970 | Range Rover | file:1973 Land Rover Range Rover 3.5.jpg
civic | 1972 | Honda Civic | file:1976 Honda Civic Hondamatic (38099844461).jpg
vwgolf | 1974 | Volkswagen Golf | file:VW Golf I Facelift front 20081209.jpg
countach | 1974 | Lamborghini Countach | file:Countach Autostadt.jpg
pacer | 1975 | AMC Pacer | AMC Pacer
bmw3 | 1975 | BMW 3 Series | file:1981 BMW 320 2.0 Front.jpg
accord | 1976 | Honda Accord | file:Honda Accord Mk1 (18794188379) (cropped).jpg
fiesta | 1976 | Ford Fiesta | file:Ford Fiesta MK1 front 20071023.jpg
mazdarx7 | 1978 | Mazda RX-7 | file:1980 Mazda RX-7 SE Limited (17888386539) (cropped).jpg
bmwm1 | 1978 | BMW M1 | BMW M1
gwagen | 1979 | Mercedes G-Wagen | file:1986_280GE.jpg
quattro | 1980 | Audi Quattro | Audi Quattro
yugo | 1980 | Yugo | Yugo
delorean | 1981 | DeLorean | DMC DeLorean
camry | 1982 | Toyota Camry | file:1st Toyota Camry.jpg
caravan | 1984 | Dodge Caravan minivan | file:87-90 Dodge Grand Caravan.jpg
fiero | 1984 | Pontiac Fiero | Pontiac Fiero
cherokee | 1984 | Jeep Cherokee | Jeep Cherokee (XJ)
testarossa | 1984 | Ferrari Testarossa | Ferrari Testarossa
taurus | 1986 | Ford Taurus | file:1st Ford Taurus GL sedan.jpg
wrangler | 1986 | Jeep Wrangler | file:94 JEEP Wrangler (8235592322).jpg
f40 | 1987 | Ferrari F40 | Ferrari F40
miata | 1989 | Mazda Miata | Mazda MX-5 (NA)
lexusls | 1989 | Lexus LS | file:Lexus LS 400 UCF10 I.jpg
explorer | 1990 | Ford Explorer | file:1991-1994 Ford Explorer, Front right.png
nsx | 1990 | Acura NSX | Honda NSX (first generation)
lamdiablo | 1990 | Lamborghini Diablo | Lamborghini Diablo
viper | 1992 | Dodge Viper | file:1992 Dodge Viper Petersen Automotive Museum.jpg
hummer | 1992 | Hummer H1 | Hummer H1
mclarenf1 | 1992 | McLaren F1 | McLaren F1
grandcherokee | 1992 | Jeep Grand Cherokee | file:1993-1995 Jeep Grand Cherokee -- 03-30-2012.JPG
outback | 1994 | Subaru Outback | file:1998 Subaru Outback (BG9 MY98) Special Edition station wagon (2010-09-23) 01.jpg
rav4 | 1994 | Toyota RAV4 | file:1996 Toyota RAV4 in Purple Storm Metallic, front right, 07-06-2026.jpg
odyssey-car | 1994 | Honda Odyssey | file:1996 Honda Odyssey van (2015-08-07) 01.jpg
crv | 1995 | Honda CR-V | file:1996 Honda CR-V (RD1), front right.jpg
z3 | 1995 | BMW Z3 | BMW Z3
tacoma | 1995 | Toyota Tacoma | file:01-04 Toyota Tacoma.jpg
boxster | 1996 | Porsche Boxster | file:1999 Porsche Boxster 2.5 Front.jpg
gmev1 | 1996 | GM EV1 | file:EV1A014 (1) cropped.jpg
prius | 1997 | Toyota Prius | Toyota Prius (XW10)
navigator | 1997 | Lincoln Navigator | file:2001–02 Lincoln Navigator in College Park, Maryland (December 15, 2007).jpg
prowler | 1997 | Plymouth Prowler | Plymouth Prowler
newbeetle | 1998 | Volkswagen New Beetle | Volkswagen New Beetle
smartcar | 1998 | Smart car | file:Smart City-Coupé passion front.jpg
auditt | 1998 | Audi TT | file:2000 Audi TT Quattro 1.8 Front.jpg
focus | 1998 | Ford Focus | file:1999 Ford Focus Zetec 1.8 Front.jpg
escalade | 1999 | Cadillac Escalade | file:1st-Cadillac-Escalade.jpg
insight | 1999 | Honda Insight | file:HondaInsight.jpg
ptcruiser | 2000 | Chrysler PT Cruiser | Chrysler PT Cruiser
aztek | 2000 | Pontiac Aztek | Pontiac Aztek
hummerh2 | 2002 | Hummer H2 | Hummer H2
cayenne | 2002 | Porsche Cayenne | file:Porsche Cayenne Turbo front 20080527.jpg
enzo | 2002 | Ferrari Enzo | Ferrari Enzo Ferrari
gallardo | 2003 | Lamborghini Gallardo | Lamborghini Gallardo
fordgt | 2004 | Ford GT | file:Ford_GT_Carmel.jpg
veyron | 2005 | Bugatti Veyron | Bugatti Veyron
audir8 | 2006 | Audi R8 | file:Audi R8 - Flickr - Alexandre Prévot (160) (cropped).jpg
nissangtr | 2007 | Nissan GT-R | Nissan GT-R
kiasoul | 2008 | Kia Soul | file:Kia Soul AM Cocktail Orange (3) (cropped).jpg
roadster | 2008 | Tesla Roadster | Tesla Roadster (first generation)
leaf | 2010 | Nissan Leaf | file:2017 Nissan LEAF (ZE0 MY17) hatchback (2018-11-02) 01.jpg
volt | 2010 | Chevrolet Volt | Chevrolet Volt
model-s | 2012 | Tesla Model S | Tesla Model S
modelx | 2015 | Tesla Model X | Tesla Model X
bolt-car | 2016 | Chevrolet Bolt | file:Gray 2020 Chevrolet Bolt EV 01.jpg
model3 | 2017 | Tesla Model 3 | file:2019 Tesla Model 3 Performance AWD Front.jpg
modely | 2020 | Tesla Model Y | file:2022 Tesla Model Y Performance AWD.jpg
mache | 2020 | Mustang Mach-E | Ford Mustang Mach-E
rivian | 2021 | Rivian R1T truck | Rivian R1T
cybertruck | 2023 | Tesla Cybertruck | Tesla Cybertruck`,
  toys: `
teddybear | 1902 | Teddy bear | Teddy bear
erector | 1913 | Erector Set | pic:https://www.museumofplay.org/app/uploads/2021/09/Erector-sq.jpg
tinkertoy | 1914 | Tinkertoy | file:Tinkertoy 120137669430.JPG
lincolnlogs | 1918 | Lincoln Logs go on sale | Lincoln Logs
monopoly | 1935 | Monopoly | Monopoly (game)
viewmaster | 1939 | View-Master | View-Master
chutes | 1943 | Chutes and Ladders | file:Cnl03.jpg
slinky | 1945 | Slinky | Slinky
scrabble | 1948 | Scrabble | Scrabble
candyland | 1949 | Candy Land | Candy Land
clue | 1949 | Clue | file:Cluesuspectstokens.jpg
cootie | 1949 | Cootie | The Game of Cootie
sillyputty | 1950 | Silly Putty | pic:https://www.museumofplay.org/app/uploads/2021/08/silly-putty-sq.jpg
magic8 | 1950 | Magic 8 Ball | Magic 8 Ball
potato-head | 1952 | Mr. Potato Head | pic:https://www.museumofplay.org/app/uploads/2021/08/potatohead-sq.jpg
matchbox | 1953 | Matchbox cars | file:Esso Wreck Truck Matchbox.jpg
playdoh | 1956 | Play-Doh | file:Orange Play-Doh (2025).jpg
yahtzee | 1956 | Yahtzee | Yahtzee
frisbee | 1957 | Frisbee | Frisbee
risk | 1957 | Risk | pic:https://www.museumofplay.org/app/uploads/2021/09/Risk.jpg
lego | 1958 | The Lego brick | file:Lego bricks.jpg
hulahoop | 1958 | Hula hoop craze | pic:https://www.museumofplay.org/app/uploads/2021/08/Hula-hoop-sq.jpg
barbie | 1959 | Barbie | Barbie
trolls | 1959 | Troll dolls | Troll doll
etch | 1960 | Etch A Sketch | Etch A Sketch
gameoflife | 1960 | The Game of Life | The Game of Life
seamonkeys | 1962 | Sea-Monkeys | Sea-Monkeys
easybake | 1963 | Easy-Bake Oven | file:The first three versions of the famous Easy-Bake oven.jpg
mousetrap | 1963 | Mouse Trap | file:Mouse Trap Board and Box.jpg
gijoe | 1964 | G.I. Joe | file:GIJoe OriginalLineup.jpg
operation | 1965 | Operation | file:Operation (game) logo.png
spirograph | 1965 | Spirograph | Spirograph
twister | 1966 | Twister | pic:https://www.museumofplay.org/app/uploads/2021/08/twister-sq.jpg
litebrite | 1967 | Lite-Brite | Lite-Brite
hotwheels | 1968 | Hot Wheels | file:HOT WHEELS MAINLINE 2013 - CHEVY CAMARO.jpg
bigwheel | 1969 | Big Wheel tricycle | Big Wheel (tricycle)
nerf | 1970 | Nerf ball | file:Nerflogo-original.png
uno | 1971 | Uno | file:Baraja de UNO.JPG
weebles | 1971 | Weebles | Weeble
shrinkydinks | 1973 | Shrinky Dinks | pic:https://www.kroger.com/product/images/xlarge/front/0088576509038
connectfour | 1974 | Connect Four | Connect Four
dnd | 1974 | Dungeons & Dragons | pic:https://www.museumofplay.org/app/uploads/2021/08/dungeons-and-dragons-sq.jpg
magnadoodle | 1974 | Magna Doodle | Magna Doodle
petrock | 1975 | Pet Rock | Pet Rock
stretcharm | 1976 | Stretch Armstrong | Stretch Armstrong
simon | 1978 | Simon | Simon (game)
speakspell | 1978 | Speak & Spell | Speak & Spell (toy)
hippos | 1978 | Hungry Hungry Hippos | pic:https://www.kroger.com/product/images/xlarge/front/0065356974092
guesswho | 1979 | Guess Who? | file:Guess who game logo.png
rubik | 1980 | Rubik's Cube goes worldwide | Rubik's Cube
trivial | 1981 | Trivial Pursuit | Trivial Pursuit
glowworm | 1982 | Glo Worm | Glo Worm
cabbagepatch | 1983 | Cabbage Patch Kids craze | Cabbage Patch Kids
carebears | 1983 | Care Bears toys | Care Bears
jenga | 1983 | Jenga | file:Jenga distorted.jpg
transformers | 1984 | Transformers | file:Transformers 2014 logo.png
pictionary | 1985 | Pictionary | Pictionary
teddyruxpin | 1985 | Teddy Ruxpin | Teddy Ruxpin
americangirl | 1986 | American Girl dolls | file:American Girl Molly McIntire.jpg
supersoaker | 1990 | Super Soaker | Super Soaker
beanie | 1993 | Beanie Babies | pic:https://cdn.ty.com/static/images/79a7e279f2f094863c571daa1ffa6ad6_md.png
catan | 1995 | Catan | Catan
tamagotchi | 1996 | Tamagotchi | Tamagotchi
tickleelmo | 1996 | Tickle Me Elmo | pic:https://www.hasbro.com/common/productimages/en_CA/F26E9D01EA1C4F2E8029A902943C298E/915cece56721fabea38181ffe12805ee4ff0a0ab.jpg
bopit | 1996 | Bop It | file:Bop it.jpg
furby | 1998 | Furby | pic:https://www.hasbro.com/common/productimages/en_US/9D100875758848AF8D1674ACFF4A437B/EB3F9C8767C1408E8C7C3C8FBE3A28E7.jpg
cranium | 1998 | Cranium | pic:https://www.hasbro.com/common/productimages/en_US/84dd09ad50569047f51b702ba83401f7/247d55d533488fcffa672acb12b0950fbb7e4f72.jpg
apples | 1999 | Apples to Apples | Apples to Apples
beyblade | 1999 | Beyblade | pic:https://www.hasbro.com/common/productimages/en_US/70C2EC44CFED4226AC7AAB62C1463D0B/3668690cb3a8d7d7eae496876128f503ea62170c.jpg
razor | 2000 | Razor scooter | Razor (scooter)
bratz | 2001 | Bratz dolls | file:Bratz dolls.jpg
webkinz | 2005 | Webkinz | Webkinz
zhuzhu | 2009 | Zhu Zhu Pets | file:Pipsqueak Go Go Hamster.png
cah | 2011 | Cards Against Humanity | Cards Against Humanity
explodingkittens | 2015 | Exploding Kittens | Exploding Kittens
hatchimals | 2016 | Hatchimals | file:Hatchimals logo.png
squishmallows | 2017 | Squishmallows | file:Flip-A-Mallows Animated.gif
fidget | 2017 | Fidget spinner craze | Fidget spinner`,
  gadgets: `
typewriter | 1874 | The first Remington typewriter | Sholes and Glidden typewriter
phonograph | 1877 | Edison's phonograph | Phonograph
brownie | 1900 | Kodak Brownie camera | Brownie (camera)
crayola | 1903 | Crayola crayons | pic:https://www.kroger.com/product/images/xlarge/front/0007166200024
kitchenaid | 1919 | KitchenAid mixer | file:White KitchenAid mixer (KSM150PSWH).jpg
bandaid | 1920 | Band-Aid | pic:https://www.kroger.com/product/images/xlarge/front/0038137004430
leica | 1925 | The first Leica camera | file:LEI0060 186 Leica I Sn.5193 1927 Originalzustand Front-2 FS-15.jpg
scotchtape | 1930 | Scotch Tape | pic:https://www.kroger.com/product/images/xlarge/front/0002120001113
zippo | 1933 | Zippo lighter | file:Black Finish Zippo Lighter.jpg
vespa | 1946 | Vespa scooter | file:Light blue Vespa GL, front.jpg
landcamera | 1948 | Polaroid Land Camera | Land Camera
bic | 1950 | Bic pen | Bic Cristal
wayfarer | 1952 | Ray-Ban Wayfarer sunglasses | file:RayBanWayfarer.jpg
lespaul | 1952 | Gibson Les Paul guitar | Gibson Les Paul
stratocaster | 1954 | Fender Stratocaster guitar | Fender Stratocaster
regency | 1954 | The first pocket transistor radio | Regency TR-1
eames | 1956 | Eames lounge chair | Eames Lounge Chair
speedmaster | 1957 | Omega Speedmaster watch | Omega Speedmaster
instamatic | 1963 | Kodak Instamatic camera | Instamatic
lavalamp | 1963 | Lava lamp | Lava lamp
cassette | 1963 | Cassette tape | Compact Cassette
stingraybike | 1963 | Schwinn Sting-Ray bike | file:Schwinn StingRay OrangeKrate 5speed 1968.jpg
sharpie | 1964 | Sharpie marker | pic:https://www.kroger.com/product/images/xlarge/front/0007164130217
atm | 1967 | The first cash machine | Automated teller machine
trinitron | 1968 | Sony Trinitron TV | Trinitron
floppy | 1971 | Floppy disk | Floppy disk
sx70 | 1972 | Polaroid SX-70 | Polaroid SX-70
hp35 | 1972 | HP-35 pocket calculator | HP-35
odyssey-gadget | 1972 | Magnavox Odyssey, the first game console | Magnavox Odyssey
mrcoffee | 1972 | Mr. Coffee | pic:https://www.kroger.com/product/images/xlarge/front/0007217923034
altair | 1975 | Altair 8800 computer | file:Altair Computer Front Panel.jpg
betamax | 1975 | Betamax | file:Sony betamax cassette L-750 SD 195min recordingtime.png
vhs | 1976 | VHS tape | file:VHS-Video-Tape-Top-Flat (cropped).jpg
apple1 | 1976 | Apple I computer | Apple I
apple2 | 1977 | Apple II computer | Apple II (original)
atari2600 | 1977 | Atari 2600 | Atari 2600
trs80 | 1977 | TRS-80 computer | TRS-80
laserdisc | 1978 | LaserDisc | file:Laserdisc CAV.jpg
walkman | 1979 | Sony Walkman | file:Original Sony Walkman TPS-L2.JPG
intellivision | 1979 | Intellivision | Intellivision
postit | 1980 | Post-it Notes go nationwide | pic:https://www.kroger.com/product/images/xlarge/front/0063806028050
ibmpc | 1981 | The first IBM PC | file:IBM PC-IMG 7271 (transparent).png
c64 | 1982 | Commodore 64 | Commodore 64
colecovision | 1982 | ColecoVision | ColecoVision
cd | 1982 | The first CD player | file:CDP101a.jpg
swatch | 1983 | Swatch watch | file:Swatch Swiss Autoquarz, 1998.jpg
gshock | 1983 | Casio G-Shock watch | file:DW-5000.jpg
dynatac | 1983 | Motorola "brick" cell phone goes on sale | file:DynaTAC8000X.jpg
macintosh | 1984 | The first Macintosh | Macintosh 128K
discman | 1984 | Sony Discman | file:Sony D50 Discman.JPG
clapper | 1984 | The Clapper | pic:https://www.kroger.com/product/images/xlarge/front/0002136384000
nes | 1985 | Nintendo NES arrives in America | Nintendo Entertainment System
quicksnap | 1986 | Fujifilm disposable camera | file:Fujifilm QuickSnap Flash.jpg
gameboy | 1989 | Game Boy | Game Boy
casiof91 | 1989 | Casio F-91W watch | Casio F-91W
genesis | 1989 | Sega Genesis arrives in America | Sega Genesis
gamegear | 1990 | Sega Game Gear | Game Gear
snes | 1991 | Super Nintendo arrives in America | Super Nintendo Entertainment System
thinkpad | 1992 | IBM ThinkPad laptop | file:ThinkPad 701 and accessories.png
minidisc | 1992 | MiniDisc | file:Sony MZ-1 and a disc 20040221.jpg
newton | 1993 | Apple Newton | file:Apple Newton MessagePad 100 with stylus.jpg
foreman | 1994 | George Foreman Grill | pic:https://www.kroger.com/product/images/xlarge/front/0008284603373
aeron | 1994 | Aeron office chair | Aeron chair
ibmsimon | 1994 | IBM Simon, the first smartphone | file:IBM Simon Personal Communicator.png
playstation | 1994 | The first PlayStation | file:PlayStation-SCPH-1000-with-Controller.png
virtualboy | 1995 | Nintendo Virtual Boy | Virtual Boy
startac | 1996 | Motorola StarTAC flip phone | Motorola StarTAC
n64 | 1996 | Nintendo 64 | file:Nintendo-64-wController-L.jpg
dvd | 1996 | DVD | DVD
ti83 | 1996 | TI-83 graphing calculator | TI-83 series
palmpilot | 1997 | PalmPilot | PalmPilot
imac | 1998 | The colorful iMac | IMac G3
gbcolor | 1998 | Game Boy Color | Game Boy Color
dreamcast | 1998 | Sega Dreamcast | file:Dreamcast-Console-Set.png
tivo | 1999 | TiVo | file:Series 2 tivo front.jpg
nokia | 2000 | Nokia 3310 | file:Nokia 3310 blue.jpg
ps2 | 2000 | PlayStation 2 | PlayStation 2
usbdrive | 2000 | USB flash drive | USB flash drive
ipod | 2001 | iPod | file:IPod 1G.jpg
xbox | 2001 | The first Xbox | Xbox (console)
gamecube | 2001 | Nintendo GameCube | GameCube
gba | 2001 | Game Boy Advance | Game Boy Advance
roomba | 2002 | Roomba robot vacuum | Roomba
sidekick | 2002 | T-Mobile Sidekick | file:Color sidekick.jpg
razr | 2004 | Motorola Razr flip phone | Motorola Razr V3
nintendods | 2004 | Nintendo DS | Nintendo DS
gopro | 2004 | The first GoPro camera | file:GoPro Hero (film camera), front.jpg
psp | 2004 | Sony PSP | PlayStation Portable
xbox360 | 2005 | Xbox 360 | file:Xbox-360-Pro-wController.jpg
ipodnano | 2005 | iPod Nano | file:IPod-Nano-package.jpg
ipodshuffle | 2005 | iPod Shuffle | file:IPod shuffle 1G.png
wii | 2006 | Nintendo Wii | Wii
ps3 | 2006 | PlayStation 3 | file:Sony-PlayStation-3-CECHA01-Console-BR.jpg
bluray | 2006 | Blu-ray | Blu-ray
iphone | 2007 | The first iPhone | IPhone (1st generation)
kindle | 2007 | Amazon Kindle | file:Kindle 3 by Jleon.jpg
macbookair | 2008 | MacBook Air | file:Macbook Air.jpg
roku | 2008 | Roku | file:Roku 2 XS.jpg
snuggie | 2008 | Snuggie | pic:https://www.kroger.com/product/images/xlarge/front/0074027504565
beats | 2008 | Beats headphones | file:Whitesolobeatsbydreheadphones.jpg
fitbit | 2009 | Fitbit | file:Fitibit Flex.jpg
ipad | 2010 | The first iPad | IPad (1st generation)
instantpot | 2010 | Instant Pot | Instant Pot
nintendo3ds | 2011 | Nintendo 3DS | Nintendo 3DS
nest | 2011 | Nest thermostat | Nest Thermostat
raspberrypi | 2012 | Raspberry Pi | Raspberry Pi
chromecast | 2013 | Chromecast | file:Chromecast (1st generation)-0869.jpg
googleglass | 2013 | Google Glass | file:Google Glass with frame.jpg
ps4 | 2013 | PlayStation 4 | PlayStation 4
echo | 2014 | Amazon Echo | file:Amazon Echo.jpg
applewatch | 2015 | Apple Watch | file:Apple Watch Series 4 40mm space gray Aluminum.jpg
hoverboard | 2015 | Hoverboard craze | Self-balancing scooter
airpods | 2016 | AirPods | AirPods
oculus | 2016 | Oculus Rift headset | Oculus Rift
switch | 2017 | Nintendo Switch | file:Nintendo-Switch-wJoyCons-BlRd-Standing-FL.jpg
ps5 | 2020 | PlayStation 5 | PlayStation 5
airtag | 2021 | AirTag | AirTag
steamdeck | 2022 | Steam Deck | Steam Deck
visionpro | 2024 | Apple Vision Pro | file:Vision Pro - Facing right.jpg`,
  candy: `
goodplenty | 1893 | Good & Plenty | pic:https://s7d2.scene7.com/is/image/hersheysassets/0_10700_08813_0_702_08813_021_Item_Front?fmt=webp-alpha&hei=908&qlt=75
juicyfruit | 1893 | Juicy Fruit gum | pic:https://www.kroger.com/product/images/xlarge/front/0002200001043
hershey | 1900 | Hershey bar | pic:https://s7d1.scene7.com/is/image/hersheyprodcloud/0_34000_00240_5_701_24000_108_Item_Front?fmt=webp-alpha&hei=908&qlt=75
tootsie | 1907 | Tootsie Roll | pic:https://tootsie.com/app/uploads/2024/09/TootsieRoll.Original.ProductLandingBrandBox.png
hersheykiss | 1907 | Hershey's Kisses | pic:https://s7d1.scene7.com/is/image/hersheyprodcloud/0_34000_14058_9_701_14058_004_Item_Front?fmt=webp-alpha&hei=908&qlt=75
toblerone | 1908 | Toblerone | pic:https://www.kroger.com/product/images/xlarge/front/0007022100428
lifesavers | 1912 | Life Savers | pic:https://www.kroger.com/product/images/xlarge/front/0002200028024
doublemint | 1914 | Doublemint gum | pic:https://www.kroger.com/product/images/xlarge/front/0002200010697
mounds | 1920 | Mounds | pic:https://s7d1.scene7.com/is/image/hersheyprodcloud/0_34000_00031_9_701_00310_034_Item_Front?fmt=webp-alpha&hei=908&qlt=75
ohhenry | 1920 | Oh Henry! | food:0028000089092
gummybear | 1922 | Haribo gummy bears | pic:https://www.kroger.com/product/images/xlarge/front/0004223830761
butterfinger | 1923 | Butterfinger | pic:https://ferrero-kube-stack-prod-static.s3.eu-west-1.amazonaws.com/butterfinger-com/s3fs-public/image/2019-10/99900100873_0.png
dumdums | 1924 | Dum-Dums | pic:https://www.kroger.com/product/images/xlarge/front/0003080010049
mrgoodbar | 1925 | Mr. Goodbar | pic:https://s7d2.scene7.com/is/image/hersheysassets/0_34000_00243_6_701_24305_010_Item_Front?fmt=webp-alpha&hei=908&qlt=75
charleston | 1925 | Charleston Chew | pic:https://tootsie.com/app/uploads/2024/09/CharlestonChew.Vanilla.DetailImageLarge.png
raisinets | 1927 | Raisinets | pic:https://www.kroger.com/product/images/xlarge/front/0009990072052
pez | 1927 | Pez | pic:https://www.kroger.com/product/images/xlarge/front/0007362100087
reeses | 1928 | Reese's Peanut Butter Cups | pic:https://s7d2.scene7.com/is/image/hersheysassets/0_34000_00440_9_701_44000_136_Item_Front?fmt=png-alpha&hei=908
milkduds | 1928 | Milk Duds | pic:https://s7d2.scene7.com/is/image/hersheysassets/0_10700_02152_6_702_02152_040_Item_Front?fmt=webp-alpha&hei=908&qlt=75
dubblebubble | 1928 | Dubble Bubble | pic:https://tootsie.com/app/uploads/2024/08/Dubble-Bubble.HomePageBrandButton-e1723132674467.png
heath | 1928 | Heath bar | pic:https://s7d1.scene7.com/is/image/hersheyprodcloud/0_10700_06080_8_702_06100_021_Item_Front?fmt=webp-alpha&hei=908&qlt=75
twizzlers | 1929 | Twizzlers | pic:https://s7d1.scene7.com/is/image/hersheyprodcloud/0_34000_56002_8_701_56002_025_Item_Front?fmt=webp-alpha&hei=908&qlt=75
snickers | 1930 | Snickers | pic:https://www.snickers.com/sites/g/files/fnmzdf616/files/migrate-product-files/dryeqrv2efldaaoyceat.png
tootsiepop | 1931 | Tootsie Pops | pic:https://tootsie.com/app/uploads/2024/08/TootsiePop.TheOriginal.ProductDetailPageLargeImage.png
musketeers | 1932 | 3 Musketeers | pic:https://www.kroger.com/product/images/xlarge/front/0004000042208
payday | 1932 | PayDay | pic:https://s7d1.scene7.com/is/image/hersheyprodcloud/0_10700_80722_9_702_80751_015_Item_Front?fmt=webp-alpha&hei=908&qlt=75
mentos | 1932 | Mentos | pic:https://www.kroger.com/product/images/xlarge/front/0007339000011
kitkat | 1935 | Kit Kat | pic:https://s7d1.scene7.com/is/image/hersheyprodcloud/0_34000_00246_7_701_24600_073_Item_Front?fmt=webp-alpha&hei=908&qlt=75
fifthavenue | 1936 | 5th Avenue bar | pic:http://s7d1.scene7.com/is/image/hersheyprodcloud/0_34000_00155_2_701_15503_003_Item_Front?fmt=webp-alpha&hei=908&qlt=75
rolo | 1937 | Rolo | pic:https://s7d1.scene7.com/is/image/hersheyprodcloud/0_34000_00244_3_701_45798_003_Item_Front?fmt=webp-alpha&hei=908&qlt=75
crunch | 1938 | Nestlé Crunch | pic:https://www.kroger.com/product/images/xlarge/front/0009990072218
yorkpattie | 1940 | York Peppermint Pattie | pic:https://s7d1.scene7.com/is/image/hersheyprodcloud/0_34000_00330_3_701_00330_046_Item_Front?fmt=webp-alpha&hei=908&qlt=75
mikeike | 1940 | Mike and Ike | pic:https://www.mikeandike.com/wp-content/uploads/sites/76/2020/08/00070970475337_4.25OZSEMIOrigFr_BeautyNOwt1.webp
mms | 1941 | M&M's | pic:https://www.kroger.com/product/images/xlarge/front/0004000049752
dots | 1945 | Dots | pic:https://www.kroger.com/product/images/xlarge/front/0007172004972
almondjoy | 1946 | Almond Joy | pic:https://s7d1.scene7.com/is/image/hersheyprodcloud/0_34000_00320_4_701_00320_059_Item_Front?fmt=webp-alpha&hei=908&qlt=75
bazooka | 1947 | Bazooka bubble gum | pic:https://www.kroger.com/product/images/xlarge/front/0081587101177
juniormints | 1949 | Junior Mints | pic:https://www.kroger.com/product/images/xlarge/front/0007172053944
whoppers | 1949 | Whoppers | pic:https://s7d2.scene7.com/is/image/hersheysassets/0_10700_02385_8_702_02385_029_Item_Front?fmt=webp-alpha&hei=908&qlt=75
smarties | 1949 | Smarties | pic:https://www.kroger.com/product/images/xlarge/front/0001120600376
jollyrancher | 1949 | Jolly Ranchers | pic:https://s7d1.scene7.com/is/image/hersheyprodcloud/0_10700_70230_2_702_70230_024_Item_Front?fmt=webp-alpha&hei=908&qlt=75
hottamales | 1950 | Hot Tamales | pic:https://www.hottamales.com/wp-content/uploads/sites/75/2023/09/00070970475313_4.25OZSEHTCBeautyNOwt1.webp
peeps | 1953 | Peeps | pic:https://www.kroger.com/product/images/xlarge/front/0007097000002
nowlater | 1962 | Now and Later | pic:https://www.kroger.com/product/images/xlarge/front/0004142002916
lemonhead | 1962 | Lemonhead | pic:https://www.kroger.com/product/images/xlarge/front/0004142005261
sweetarts | 1963 | SweeTarts | pic:https://www.kroger.com/product/images/xlarge/front/0007920092839
twix | 1967 | Twix | pic:https://www.kroger.com/product/images/xlarge/front/0004000050550
tictac | 1969 | Tic Tac | pic:https://www.kroger.com/product/images/xlarge/front/0000980000763
kindersurprise | 1974 | Kinder Surprise | food:06202644
jellybelly | 1976 | Jelly Belly jelly beans | pic:https://www.kroger.com/product/images/xlarge/front/0007157002195
bubblicious | 1977 | Bubblicious | food:0012546915199
reesespieces | 1978 | Reese's Pieces | pic:http://s7d2.scene7.com/is/image/hersheysassets/0_34000_00248_1_701_24851_007_Item_Front?fmt=webp-alpha&hei=908&qlt=75
whatchamacallit | 1978 | Whatchamacallit | pic:https://s7d2.scene7.com/is/image/hersheysassets/0_34000_00247_4_701_24700_029_Item_Front?fmt=webp-alpha&hei=908&qlt=75
skittles | 1979 | Skittles reach America | pic:https://www.kroger.com/product/images/xlarge/front/0002200028858
hubbabubba | 1979 | Hubba Bubba | pic:https://www.kroger.com/product/images/xlarge/front/0002200029564
bigleaguechew | 1980 | Big League Chew | pic:https://images.squarespace-cdn.com/content/v1/5e656e9405f12c0e70fcbdf8/9d929078-832b-49f2-9bdf-b51d19aef51d/BLC-Pouch-OuttaHereOriginal.png
skor | 1981 | Skor | pic:https://s7d2.scene7.com/is/image/hersheysassets/0_34000_00370_9_701_37021_014_Item_Front?fmt=webp-alpha&hei=908&qlt=75
sourpatch | 1985 | Sour Patch Kids | pic:https://www.kroger.com/product/images/xlarge/front/0007046209850
airheads | 1985 | Airheads | pic:https://www.kroger.com/product/images/xlarge/front/0007339000201
bubbletape | 1988 | Bubble Tape | pic:https://www.kroger.com/product/images/xlarge/front/0002211007980
warheads | 1993 | Warheads reach America | pic:https://www.kroger.com/product/images/xlarge/front/0003213423800
take5 | 2004 | Take 5 | pic:https://s7d2.scene7.com/is/image/hersheysassets/0_34000_00386_0_701_38645_018_Item_Front?fmt=png-alpha&hei=908`,
  snacks: `
fignewtons | 1891 | Fig Newtons | pic:https://www.kroger.com/product/images/xlarge/front/0004400004061
crackerjack | 1896 | Cracker Jack | pic:https://www.kroger.com/product/images/xlarge/front/0002840017251
jello | 1897 | Jell-O | pic:https://cdn.allotta.io/image/upload/v1740409352/dxp-images/brands/products/00043000200018-strawberry-gelatin-dessert-mix/marketing-view-color-front_content-hub-11253101_8af31457e32c390c28673837c059fc7b.png
grapenuts | 1897 | Grape-Nuts | pic:https://www.kroger.com/product/images/xlarge/front/0088491210531
animalcrackers | 1902 | Barnum's Animals | pic:https://www.kroger.com/product/images/xlarge/front/0004400000379
triscuit | 1903 | Triscuit | pic:https://www.kroger.com/product/images/xlarge/front/0004400002795
cornflakes | 1906 | Kellogg's Corn Flakes | pic:https://www.kroger.com/product/images/xlarge/front/0003800026975
planters | 1906 | Planters peanuts | pic:https://www.kroger.com/product/images/xlarge/front/0002900002711
oreo | 1912 | Oreo | pic:https://www.kroger.com/product/images/xlarge/front/0004400006023
cupcakes | 1919 | Hostess CupCakes | pic:http://www.hostesscakes.com/hostesscakes/products/cupcakes/100214/image-thumb__100214__schema_image/cupcakes_00888109110017_C1C1.cb088e02.jpg
cheezit | 1921 | Cheez-It | pic:https://www.kroger.com/product/images/xlarge/front/0002410010685
klondike | 1922 | Klondike bar | pic:https://www.kroger.com/product/images/xlarge/front/0007585600110
wheaties | 1924 | Wheaties | pic:https://www.kroger.com/product/images/xlarge/front/0001600027565
drumstick | 1928 | Drumstick | pic:https://www.kroger.com/product/images/xlarge/front/0007255400154
ricekrispies | 1928 | Rice Krispies | pic:https://www.kroger.com/product/images/xlarge/front/0003800029121
slimjim | 1929 | Slim Jim | pic:https://www.kroger.com/product/images/xlarge/front/0002620017188
twinkie | 1930 | Twinkie | pic:http://www.hostesscakes.com/hostesscakes/products/twinkies/100221/image-thumb__100221__schema_image/twinkies_00888109110109_C1C1.e7cf5465.jpg
fritos | 1932 | Fritos | pic:https://www.kroger.com/product/images/xlarge/front/0002840032730
skippy | 1932 | Skippy peanut butter | pic:https://www.kroger.com/product/images/xlarge/front/0004800127068
ritz | 1934 | Ritz Crackers | pic:https://www.kroger.com/product/images/xlarge/front/0004400003111
spam | 1937 | Spam | pic:https://www.kroger.com/product/images/xlarge/front/0003760013872
kix | 1937 | Kix | pic:https://www.kroger.com/product/images/xlarge/front/0001600027567
cheerios | 1941 | Cheerios | pic:https://www.kroger.com/product/images/xlarge/front/0001600050368
wheatthins | 1947 | Wheat Thins | pic:https://www.kroger.com/product/images/xlarge/front/0004400000225
cheetos | 1948 | Cheetos | pic:https://www.kroger.com/product/images/xlarge/front/0002840023981
eggo | 1953 | Eggo waffles | pic:https://www.kroger.com/product/images/xlarge/front/0003800040260
trix | 1954 | Trix | pic:https://www.kroger.com/product/images/xlarge/front/0001600016197
cocoapuffs | 1956 | Cocoa Puffs | pic:https://www.kroger.com/product/images/xlarge/front/0001600016399
life | 1961 | Life cereal | pic:https://www.kroger.com/product/images/xlarge/front/0003000031600
goldfish | 1962 | Goldfish crackers reach America | pic:https://www.kroger.com/product/images/xlarge/front/0001410007523
chipsahoy | 1963 | Chips Ahoy! | pic:https://www.kroger.com/product/images/xlarge/front/0004400000752
froot | 1963 | Froot Loops | pic:https://www.kroger.com/product/images/xlarge/front/0003800021974
capncrunch | 1963 | Cap'n Crunch | pic:https://www.kroger.com/product/images/xlarge/front/0003000057327
poptarts | 1964 | Pop-Tarts | pic:https://www.kroger.com/product/images/xlarge/front/0003800022271
nutella | 1964 | Nutella | pic:https://www.kroger.com/product/images/xlarge/front/0000980089226
doritos | 1964 | Doritos | pic:https://www.kroger.com/product/images/xlarge/front/0002840077059
luckycharms | 1964 | Lucky Charms | pic:https://www.kroger.com/product/images/xlarge/front/0001600012499
bugles | 1966 | Bugles | pic:https://www.kroger.com/product/images/xlarge/front/0001600061270
dingdongs | 1967 | Ding Dongs | pic:http://www.hostesscakes.com/hostesscakes/products/ding-dongs/98598/image-thumb__98598__schema_image/ding-dongs_00888109110611_C1C1.1a7ef48d.jpg
pringles | 1968 | Pringles | pic:https://www.kroger.com/product/images/xlarge/front/0003800013841
funyuns | 1969 | Funyuns | pic:https://www.kroger.com/product/images/xlarge/front/0002840031360
nutterbutter | 1969 | Nutter Butter | pic:https://www.kroger.com/product/images/xlarge/front/0004400004106
topramen | 1970 | Top Ramen | pic:https://www.kroger.com/product/images/xlarge/front/0007066206002
cupnoodles | 1971 | Cup Noodles | pic:https://www.kroger.com/product/images/xlarge/front/0007066203003
countchocula | 1971 | Count Chocula | pic:https://www.kroger.com/product/images/xlarge/front/0001600017822
benjerry | 1978 | Ben & Jerry's | pic:https://www.kroger.com/product/images/xlarge/front/0007684010177
honeynut | 1979 | Honey Nut Cheerios | pic:https://www.kroger.com/product/images/xlarge/front/0001600012479
hotpockets | 1983 | Hot Pockets | pic:https://www.kroger.com/product/images/xlarge/front/0004369553509
toastcrunch | 1984 | Cinnamon Toast Crunch | pic:https://www.kroger.com/product/images/xlarge/front/0001600012254
toasterstrudel | 1985 | Toaster Strudel | pic:https://www.kroger.com/product/images/xlarge/front/0001800042698
smartfood | 1985 | Smartfood popcorn | pic:https://www.kroger.com/product/images/xlarge/front/0002840002000
piratesbooty | 1987 | Pirate's Booty | pic:https://www.kroger.com/product/images/xlarge/front/0001566577045
lunchables | 1988 | Lunchables go nationwide | pic:https://www.kroger.com/product/images/xlarge/front/0004470036001
teddygrahams | 1988 | Teddy Grahams | pic:https://www.kroger.com/product/images/xlarge/front/0004400002036
dippindots | 1988 | Dippin' Dots | pic:https://www.kroger.com/product/images/xlarge/front/0007332105117
dunkaroos | 1990 | Dunkaroos | pic:https://www.kroger.com/product/images/xlarge/front/0001600012928
gushers | 1991 | Fruit Gushers | pic:https://prodcontent.gushers.com/wp-content/uploads/2023/03/Gushers-Variety-Pack-460x460-1.png
clifbar | 1992 | Clif Bar | pic:https://www.kroger.com/product/images/xlarge/front/0072225266004
digiorno | 1995 | DiGiorno pizza | pic:https://www.kroger.com/product/images/xlarge/front/0007192156768
takis | 1999 | Takis | pic:https://www.kroger.com/product/images/xlarge/front/0075752800879
kindbar | 2004 | Kind bars | pic:https://www.kindsnacks.com/sites/g/files/fnmzdf5536/files/migrate-product-files/a020719bce4f313a69d3a79df52dbb4f5c33403d.png
chobani | 2007 | Chobani yogurt | pic:http://chobani.com/cdn/shop/files/chobani-greek-yogurt-strawberry-4.png?v=1794334771`,
  drinks: `
hires | 1876 | Hires Root Beer | Hires Root Beer
budweiser | 1876 | Budweiser | pic:https://www.kroger.com/product/images/xlarge/front/0001820025000
drpepper | 1885 | Dr Pepper | pic:https://s7d1.scene7.com/is/image/kdrp/DP_Regular_12oz_Can_Hero_Wet?$Dynamic-PublicURL-PNG$&wid=1200&hei=1200
coke | 1886 | Coca-Cola | Coca-Cola
pepsi | 1898 | Pepsi-Cola gets its name | file:Pepsi 355 ml, 591 ml, and 710 ml, Canada (obverse), 2026-03-05.jpg
millerhigh | 1903 | Miller High Life | pic:https://www.kroger.com/product/images/xlarge/front/0003410000005
canadadry | 1904 | Canada Dry ginger ale | pic:https://www.kroger.com/product/images/xlarge/front/0007800005032
ovaltine | 1904 | Ovaltine | pic:https://www.kroger.com/product/images/xlarge/front/0075174603212
rccola | 1905 | RC Cola | pic:https://s7d1.scene7.com/is/image/kdrp/RC_Cola_12oz_Can_Dry?$Dynamic-PublicURL-PNG$&wid=1200&hei=1200
crush | 1911 | Orange Crush | pic:https://s7d1.scene7.com/is/image/kdrp/CR_Orange_20oz_Ripple_Dry1?$Dynamic-PublicURL-PNG$&wid=1200&hei=1200
cheerwine | 1917 | Cheerwine | pic:https://www.kroger.com/product/images/xlarge/front/0007092500027
awroot | 1919 | A&W Root Beer | pic:https://s7d1.scene7.com/is/image/kdrp/AW_RootBeer_12oz_Can_Dry?$Dynamic-PublicURL-PNG$&wid=1200&hei=1200
ibc | 1919 | IBC Root Beer | pic:https://s7d1.scene7.com/is/image/kdrp/IB_RootBeer_CaneSugar_12oz_Glass_Dry?$Dynamic-PublicURL-PNG$&wid=1200&hei=1200
nehi | 1924 | Nehi | pic:https://s7d1.scene7.com/is/image/kdrp/NH_Peach_20oz_Splash_Dry?$Dynamic-PublicURL-PNG$&wid=1200&hei=1200
corona | 1925 | Corona beer | pic:https://www.coronausa.com/cdn/shop/files/corona-extra-menu_1200x.png?v=1614355250
koolaid | 1927 | Kool-Aid | pic:https://www.kroger.com/product/images/xlarge/front/0007047018959
yoohoo | 1928 | Yoo-hoo | pic:https://s7d1.scene7.com/is/image/kdrp/YH_Chocolate_15.5oz_Glass_Dry1?$Dynamic-PublicURL-PNG$&wid=1200&hei=1200
v8 | 1933 | V8 juice | pic:https://www.kroger.com/product/images/xlarge/front/0005100012157
hawaiianpunch | 1934 | Hawaiian Punch | pic:https://s7d1.scene7.com/is/image/kdrp/HP_FruitJuicyRed_20oz_Ripple_Dry?$Dynamic-PublicURL-PNG$&wid=1200&hei=1200
bigred | 1937 | Big Red | pic:https://s7d1.scene7.com/is/image/kdrp/BR_BigRed_2L_ISO_Dry?$Dynamic-PublicURL-PNG$&wid=1200&hei=1200
squirt | 1938 | Squirt | pic:https://s7d1.scene7.com/is/image/kdrp/SQ_GrapefruitSoda_12oz_Can_Dry?$Dynamic-PublicURL-PNG$&wid=1200&hei=1200
nescafe | 1938 | Nescafé | pic:https://www.kroger.com/product/images/xlarge/front/0002800091960
fanta | 1940 | Fanta | pic:https://www.coca-cola.com/content/dam/onexp/us/en/brands/fanta/product-landing-page/fanta-plp-prod-orange-allbreakpoints.png
nesquik | 1948 | Nesquik | pic:https://www.kroger.com/product/images/xlarge/front/0002800036120
tang | 1959 | Tang goes on sale | pic:https://www.kroger.com/product/images/xlarge/front/0004300003227
sprite | 1961 | Sprite arrives in America | pic:https://www.coca-cola.com/content/dam/onexp/us/en/brands/sprite/brand-landing-page/sprite-blp-prod-original-allbreakpoints.png
swissmiss | 1961 | Swiss Miss cocoa | pic:https://www.kroger.com/product/images/xlarge/front/0061124738683
tab | 1963 | Tab | file:Tab can.png
sunnyd | 1963 | SunnyD | pic:https://www.kroger.com/product/images/xlarge/front/0005020000880
dietpepsi | 1964 | Diet Pepsi | pic:https://www.kroger.com/product/images/xlarge/front/0001200000050
gatorade | 1965 | Gatorade | pic:https://www.kroger.com/product/images/xlarge/front/0005200000901
fresca | 1966 | Fresca | pic:https://www.coca-cola.com/content/dam/onexp/us/en/brands/fresca/fresca-plp-prod-grapefruit-allbreakpoints.png
slurpee | 1966 | Slurpee | Slurpee
caprisun | 1969 | Capri Sun | pic:https://www.kroger.com/product/images/xlarge/front/0008768400107
snapple | 1972 | Snapple | pic:https://s7d1.scene7.com/is/image/kdrp/26-3598_910567_SN_Tea_Lemon_16oz_Glass_Hero_Hero_Dry_r1?$Dynamic-PublicURL-PNG$&wid=1200&hei=1200
millerlite | 1975 | Miller Lite | pic:https://www.millerlite.com/sites/millerlite/files/inline-images/ML%20can_0%20%281%29_0.png
countrytime | 1975 | Country Time lemonade | pic:https://cdn.allotta.io/image/upload/v1712525621/dxp-images/brands/products/00043000951170-lemonade-naturally-flavored-powdered-drink-mix/marketing-view-color-front_b52e96610c5bddae40a64551c67ab1128b96cb0a_eab882932c7d794376902edf3175658a.png
juicyjuice | 1977 | Juicy Juice | pic:https://juicyjuice.com/wp-content/uploads/2025/03/apple-64-oz.png
coorslight | 1978 | Coors Light | pic:https://www.coorslight.com/sites/coorslight/files/inline-images/coorslight-can.png
melloyello | 1979 | Mello Yello | pic:https://www.coca-cola.com/content/dam/onexp/us/en/brands/mello-yello/en_melloyello_prod_12oz__750x750_v1.jpg
sunkist | 1979 | Sunkist orange soda | pic:https://s7d1.scene7.com/is/image/kdrp/SK_Orange_12oz_Can_Wet?$Dynamic-PublicURL-PNG$&wid=1200&hei=1200
lacroix | 1980 | LaCroix | file:La Croix can.png
dietcoke | 1982 | Diet Coke | pic:https://www.coca-cola.com/content/dam/onexp/us/en/brands/diet-coke/pdp-updates/dko-prod-og.png
budlight | 1982 | Bud Light | pic:https://www.kroger.com/product/images/xlarge/front/0001820025001
crystallight | 1984 | Crystal Light | pic:https://cdn.allotta.io/image/upload/v1769203641/dxp-images/brands/products/00043000945025-lemonade-powdered-drink-mix/marketing-view-color-front_content-hub-11996324_f2805e6f10731c30f0ea2b3333ae99fc.png
samadams | 1984 | Samuel Adams beer | pic:https://www.kroger.com/product/images/xlarge/front/0008769200005
cherrycoke | 1985 | Cherry Coke | pic:https://www.coca-cola.com/content/dam/onexp/us/en/offerings/coca-cola/year-of-cherry/ko-prod-flavors-cherry.jpg
newcoke | 1985 | New Coke | New Coke
jolt | 1985 | Jolt Cola | Jolt Cola
redbull | 1987 | Red Bull | pic:https://www.kroger.com/product/images/xlarge/front/0061126981899
powerade | 1988 | Powerade | pic:https://www.kroger.com/product/images/xlarge/front/0004900004575
crystalpepsi | 1992 | Crystal Pepsi | food:01266805
arizona | 1992 | AriZona iced tea | pic:https://www.kroger.com/product/images/xlarge/front/0061300871526
aquafina | 1994 | Aquafina water | pic:https://www.kroger.com/product/images/xlarge/front/0001200000159
fruitopia | 1994 | Fruitopia | Fruitopia
frappuccino | 1995 | Starbucks Frappuccino | pic:https://www.kroger.com/product/images/xlarge/front/0001200000649
fijiwater | 1996 | Fiji Water | pic:https://www.kroger.com/product/images/xlarge/front/0063256500001
kcup | 1998 | Keurig K-Cups | pic:https://www.kroger.com/product/images/xlarge/front/0004300006503
dasani | 1999 | Dasani water | pic:https://www.coca-cola.com/content/dam/onexp/us/en/brands/dasani/dasani-plp-prod-og-allbreakpoints.png
vitaminwater | 2000 | Vitaminwater | pic:https://www.kroger.com/product/images/xlarge/front/0078616200374
rockstar | 2001 | Rockstar energy drink | pic:https://www.kroger.com/product/images/xlarge/front/0081809400858
codered | 2001 | Mountain Dew Code Red | pic:https://www.kroger.com/product/images/xlarge/front/0001200010542
monster | 2002 | Monster Energy | pic:https://www.kroger.com/product/images/xlarge/front/0007084781116
vanillacoke | 2002 | Vanilla Coke | pic:https://www.coca-cola.com/content/dam/onexp/us/en/brands/coca-cola-flavors/plp-product-images/ko-flavors-prod-vanilla.png
fivehour | 2004 | 5-hour Energy | pic:https://cdn.shopify.com/s/files/1/0603/7304/1335/files/00719410744007_B1L1.png?v=1798042077
bajablast | 2004 | Baja Blast | pic:https://www.kroger.com/product/images/xlarge/front/0001200013031
celsius | 2004 | Celsius | pic:https://www.kroger.com/product/images/xlarge/front/0088939200041
cokezero | 2005 | Coke Zero | pic:https://www.coca-cola.com/content/dam/onexp/us/en/brands/coca-cola-zero/kozs-prod-og.png
whiteclaw | 2016 | White Claw | pic:https://www.whiteclaw.com/wp-content/uploads/2025/02/Black-Cherry_383-x-800_1.png?t=1797258395812
bubly | 2018 | Bubly | pic:https://www.kroger.com/product/images/xlarge/front/0001200017127
liquiddeath | 2019 | Liquid Death | pic:https://www.kroger.com/product/images/xlarge/front/0086000002390
prime | 2022 | Prime Hydration | pic:https://cdn.shopify.com/s/files/1/0609/9356/9009/files/PRIME_hydration_1serve_16.9oz_US_CollectorSeries_00000.png?v=1748550723`,
  companies: `
twinings | 1706 | Twinings is founded | file:Twinings Tea logo.png
guinness | 1759 | Guinness is founded | file:Guinness logo dark text.svg
colgate | 1806 | Colgate is founded | file:Colgate-Palmolive (2025).svg
pg | 1837 | Procter & Gamble is founded | file:Procter & Gamble logo.svg
tiffany | 1837 | Tiffany & Co. is founded | file:Tiffany & Co. 2024 logo.svg
deere | 1837 | John Deere is founded | file:John Deere Logo – Flat 2 Color.svg
hermes | 1837 | Hermès is founded | file:Hermès.svg
pfizer | 1849 | Pfizer is founded | file:Pfizer (2021).svg
amex | 1850 | American Express is founded | file:American Express logo (2018).svg
singer | 1851 | Singer is founded | file:Singer 2007Trans.jpg
nytimes | 1851 | The New York Times is founded | file:NewYorkTimes.svg
westernunion | 1851 | Western Union is founded | file:Western Union current logo.svg
wellsfargo | 1852 | Wells Fargo is founded | file:Wells Fargo Logo (2020).svg
levis | 1853 | Levi's is founded | file:Levi's logo.svg
steinway | 1853 | Steinway & Sons is founded | file:Steinway & Sons concert grand piano, model D-274, manufactured at Steinway's factory in Hamburg, Germany.png
lv | 1854 | Louis Vuitton is founded | file:Louis Vuitton logo and wordmark.svg
burberry | 1856 | Burberry is founded | file:Logo Burberry 03.svg
macys | 1858 | Macy's is founded | file:Macy's Logo 2019.png
nokiaco | 1865 | Nokia is founded | file:Nokia 2023.svg
nestle | 1866 | Nestlé is founded | file:Nestlé.svg
sherwin | 1866 | Sherwin-Williams is founded | file:Sherwin Williams.svg
heinz | 1869 | Heinz is founded | file:H. J. Heinz Company - Logo.svg
kroger | 1883 | Kroger is founded | file:Kroger logo (1961-2019).svg
jnj | 1886 | Johnson & Johnson is founded | file:JNJ_Logo_New.svg
avon | 1886 | Avon is founded | file:Avon 2026.svg
yamaha | 1887 | Yamaha is founded | file:Yamaha logo.svg
nintendoco | 1889 | Nintendo is founded | file:Nintendo.svg
michelin | 1889 | Michelin is founded | file:Michelin (2017).svg
philips | 1891 | Philips is founded | file:Philips shield (2013).svg
ge | 1892 | General Electric is founded | file:General Electric logo.svg
searsco | 1892 | Sears is founded | file:Sears logo (2020).svg
hersheyco | 1894 | Hershey is founded | file:HersheyCo.svg
goodyear | 1898 | Goodyear is founded | file:Goodyear Logo 2025.svg
gillette | 1901 | Gillette is founded | file:Gillette.svg
walgreens | 1901 | Walgreens is founded | file:Walgreens 2020 primary logo.svg
nordstrom | 1901 | Nordstrom is founded | file:Nordstrom Logo 2019.svg
jcpenney | 1902 | JCPenney is founded | file:JCPenney logo (2019).svg
threem | 1902 | 3M is founded | file:3M wordmark.svg
cadillacco | 1902 | Cadillac is founded | file:Cadillac logo BW.svg
fordco | 1903 | Ford is founded | file:Ford logo flat.svg
harley | 1903 | Harley-Davidson is founded | file:Harley Davidson orange logo.svg
rolex | 1905 | Rolex is founded | file:Logo da Rolex.png
kelloggs | 1906 | Kellogg's is founded | file:Kellogg's-Logo.svg
upsco | 1907 | UPS is founded | file:United Parcel Service logo 2014.svg
shell | 1907 | Shell is founded | file:Shell logo.svg
gm | 1908 | General Motors is founded | file:General motors logo with wordmark.svg
converse | 1908 | Converse is founded | file:Converse logo.svg
loreal | 1909 | L'Oréal is founded | file:L'Oréal logo.svg
hallmark | 1910 | Hallmark is founded | file:Hallmark logo.svg
chanelco | 1910 | Chanel is founded | file:Chanel logo interlocking cs.svg
blackdecker | 1910 | Black & Decker is founded | file:Black+Decker Logo.svg
chevrolet | 1911 | Chevrolet is founded | file:Chevrolet_(logo).svg
ibm | 1911 | IBM is founded | file:IBM logo.svg
llbean | 1912 | L.L.Bean is founded | file:L.L.Bean wordmark.svg
paramount | 1912 | Paramount Pictures is founded | file:Paramount Pictures Corporation logo.svg
universal | 1912 | Universal Pictures is founded | file:Universal Pictures 2021 (Blue).svg
prada-co | 1913 | Prada is founded | file:Prada-Logo.svg
greyhound | 1914 | Greyhound is founded | file:Greyhound UK logo.png
bmw | 1916 | BMW is founded | file:BMW logo (gray).svg
boeing | 1916 | Boeing is founded | file:Boeing full logo.svg
nikon | 1917 | Nikon is founded | file:Nikon Logo.svg
panasonic | 1918 | Panasonic is founded | file:Panasonic Group logo.svg
hilton | 1919 | Hilton is founded | file:HiltonHotelsLogo.svg
qantas | 1920 | Qantas is founded | file:Qantas Airways logo 2016.svg
gucci | 1921 | Gucci is founded | file:Gucci logo.svg
radioshack | 1921 | RadioShack is founded | file:RadioShack logo.svg
lowes | 1921 | Lowe's is founded | file:Lowes Companies Logo.svg
statefarm | 1922 | State Farm is founded | file:State Farm logo.svg
disneyco | 1923 | Disney is founded | file:The Walt Disney company logo.svg
warner | 1923 | Warner Bros. is founded | file:Warner Bros. Discovery (symbol).svg
hasbro | 1923 | Hasbro is founded | file:Hasbro logo.svg
mgm | 1924 | MGM is founded | file:MGM full print logo with Amazon byline.svg
caterpillar | 1925 | Caterpillar is founded | file:Caterpillar logo.svg
nbc | 1926 | NBC goes on the air | file:NBC logo 2022 (vertical).svg
mercedes | 1926 | Mercedes-Benz is founded | file:Mercedes-Benz Star (1969-1986, 2025-).svg
cbs | 1927 | CBS goes on the air | file:CBS logo (2020).svg
seveneleven | 1927 | 7-Eleven is founded | file:7-Eleven_logo_2021.svg
panam | 1927 | Pan Am is founded | file:Pan Am Logo.svg
volvo | 1927 | Volvo is founded | file:Volvo-Iron-Mark-Black.svg
motorola | 1928 | Motorola is founded | file:Motorola-Logo.svg
publix | 1930 | Publix is founded | file:PublixLogo.svg
fisherprice | 1930 | Fisher-Price is founded | file:Fisher-Price 2019.svg
allstate | 1931 | Allstate is founded | file:Allstate logo.svg
porsche | 1931 | Porsche is founded | file:Newporschecrest.jpg
legoco | 1932 | Lego is founded | file:LEGO logo.svg
geico | 1936 | GEICO is founded | file:Geico logo.svg
toyota | 1937 | Toyota is founded | file:Registered trademark img 06.png
vwco | 1937 | Volkswagen is founded | file:Volkswagen logo 2019.svg
canon | 1937 | Canon is founded | file:Canon wordmark.svg
samsung | 1938 | Samsung is founded | file:Samsung old logo before year 2015.svg
marvel | 1939 | Marvel Comics is founded | file:Marvel Comics 2024 logo.svg
hp | 1939 | Hewlett-Packard is founded | file:HP logo 2025.svg
dollargeneral | 1939 | Dollar General is founded | file:Dollar General logo.svg
ikea | 1943 | IKEA is founded | file:Ikea logo.svg
mattel | 1945 | Mattel is founded | file:Mattel (2019).svg
uhaul | 1945 | U-Haul is founded | file:U-Haul logo.svg
sonyco | 1946 | Sony is founded | file:Sony logo.svg
dior | 1946 | Dior is founded | file:Dior Logo.svg
tupperware | 1946 | Tupperware goes on sale | file:Tupperware Brands Corporation logo.svg
fender | 1946 | Fender is founded | file:Fender guitars logo.svg
hm | 1947 | H&M is founded | file:H&M-Logo.svg
puma | 1948 | Puma is founded | file:Puma complete logo.svg
honda | 1948 | Honda is founded | file:Honda.svg
adidas | 1949 | Adidas gets its name | file:Adidas 2022 logo.svg
holidayinn | 1952 | Holiday Inn is founded | file:Holiday_Inn_by_IHG_logo.svg
subaruco | 1953 | Subaru is founded | file:Subaru logo (transparent).svg
visa | 1958 | Visa cards begin, as BankAmericard | file:Visa Inc. logo (2021–present).svg
reebok | 1958 | Reebok is founded | file:Reebok red logo.svg
walmart | 1962 | The first Walmart opens | file:Walmart logo (2025).svg
targetco | 1962 | The first Target opens | file:Target (2018).svg
kmart | 1962 | The first Kmart opens | file:Kmart logo.svg
lamborghini | 1963 | Lamborghini is founded | file:Lamborghini Logo.svg
cvs | 1963 | CVS is founded | file:CVS_Logo_2016.svg
mastercard | 1966 | Mastercard is founded | file:Mastercard 2019 logo.svg
vans | 1966 | Vans is founded | file:Vans (brand) logo.svg
northface | 1966 | The North Face is founded | file:TheNorthFace logo.svg
southwest | 1967 | Southwest Airlines is founded | file:Southwest Airlines logo 2014.svg
ralphlauren | 1967 | Ralph Lauren is founded | file:Ralph Lauren logo.svg
intel | 1968 | Intel is founded | file:Intel logo 2023.svg
gap | 1969 | Gap is founded | file:GAP Logo.svg
virgin-co | 1970 | Virgin is founded | file:Virgin-logo.svg
amtrak | 1971 | Amtrak starts running | file:Amtrak logo.svg
fedex | 1971 | FedEx is founded | file:FedEx Wordmark.svg
nike | 1971 | Nike gets its name | file:Nike logo 1978.svg
atarico | 1972 | Atari is founded | file:Atari logo alt.svg
hbo | 1972 | HBO goes on the air | file:HBO logo.svg
hobbylobby | 1972 | Hobby Lobby is founded | file:Hobby Lobby logo.svg
carnival | 1972 | Carnival Cruise Line is founded | file:Carnival Cruise Line Logo.svg
patagonia | 1973 | Patagonia is founded | file:Patagonia (Unternehmen) logo.svg
microsoft | 1975 | Microsoft is founded | file:Microsoft logo (2012).svg
zara | 1975 | Zara is founded | file:Zara Logo.svg
appleco | 1976 | Apple is founded | file:Apple logo black.svg
victorias | 1977 | Victoria's Secret is founded | file:Victoria’s Secret Logo - Wordmark.png
homedepot | 1978 | The Home Depot is founded | file:The Home Depot logo.svg
cnn | 1980 | CNN goes on the air | file:CNN Logo (2014).svg
wholefoods | 1980 | Whole Foods is founded | file:Whole Foods Market 201x logo.svg
adobe | 1982 | Adobe is founded | file:Adobe Corporate logo.svg
ea | 1982 | Electronic Arts is founded | file:Electronic Arts Logo Blue.svg
costco | 1983 | The first Costco opens | file:Costco Wholesale logo 2010-10-26.svg
dell | 1984 | Dell is founded | file:Dell logo 2016.svg
uniqlo | 1984 | The first Uniqlo opens | file:UNIQLO logo.svg
burtsbees | 1984 | Burt's Bees is founded | file:Burts-bees-logo.svg
blockbuster | 1985 | Blockbuster Video is founded | file:Blockbuster logo.svg
staples | 1986 | Staples is founded | file:Staples 2019.svg
pixar | 1986 | Pixar is founded | file:Pixar logo.svg
qvc | 1986 | QVC is founded | file:QVC.svg
bathbody | 1990 | Bath & Body Works is founded | file:Bath & Body Works logo.svg
nvidia | 1993 | Nvidia is founded | file:NVIDIA logo.svg
amazon | 1994 | Amazon is founded | file:Amazon 2024.svg
oldnavy | 1994 | Old Navy is founded | file:Old Navy Logo.svg
ebay | 1995 | eBay is founded | file:EBay logo.svg
underarmour | 1996 | Under Armour is founded | file:Under armour logo.svg
netflix | 1997 | Netflix is founded | file:Netflix 2015 logo.svg
google | 1998 | Google is founded | file:Google 2026 logo.svg
paypal | 1998 | PayPal is founded | file:PayPal 2024 (Alt).svg
lululemon | 1998 | Lululemon is founded | file:Lululemon Athletica logo.svg
spanx | 2000 | Spanx is founded | file:Spanx logo.png
crocs | 2002 | Crocs is founded | file:Crocs wordmark.svg
spacex | 2002 | SpaceX is founded | file:SpaceX logo black.svg
tesla-co | 2003 | Tesla is founded | file:Tesla Motors.svg
facebook | 2004 | Facebook launches | file:2023 Facebook icon.svg
spotify | 2006 | Spotify is founded | file:2024 Spotify Logo.svg
yeti | 2006 | Yeti is founded | file:YETI Holdings logo.svg
airbnb | 2008 | Airbnb is founded | file:Airbnb Logo Bélo.svg
uber | 2009 | Uber is founded | file:Uber logo 2018.svg
zoom | 2011 | Zoom is founded | file:Zoom Logo 2022.svg
peloton | 2012 | Peloton is founded | file:Peloton (Unternehmen) logo.svg
openai | 2015 | OpenAI is founded | file:OpenAI Blossom and wordmark combination 2025.svg`,
  films: `
snowwhite | 1937 | Snow White | Snow White and the Seven Dwarfs (1937 film)
oz | 1939 | The Wizard of Oz | The Wizard of Oz
gwtw | 1939 | Gone with the Wind | Gone with the Wind (film)
kane | 1941 | Citizen Kane | Citizen Kane
casablanca | 1942 | Casablanca | Casablanca (film)
bambi | 1942 | Bambi | Bambi
wonderfullife | 1946 | It's a Wonderful Life | It's a Wonderful Life
cinderella | 1950 | Cinderella | Cinderella (1950 film)
singinrain | 1952 | Singin' in the Rain | Singin' in the Rain
peterpan | 1953 | Peter Pan | Peter Pan (1953 film)
rearwindow | 1954 | Rear Window | Rear Window
ladytramp | 1955 | Lady and the Tramp | Lady and the Tramp
tencommandments | 1956 | The Ten Commandments | The Ten Commandments (1956 film)
angrymen | 1957 | 12 Angry Men | 12 Angry Men (1957 film)
vertigo | 1958 | Vertigo | Vertigo (film)
benhur | 1959 | Ben-Hur | Ben-Hur (1959 film)
likeithot | 1959 | Some Like It Hot | Some Like It Hot
psycho | 1960 | Psycho | Psycho (1960 film)
westside | 1961 | West Side Story | West Side Story (1961 film)
tiffanys | 1961 | Breakfast at Tiffany's | Breakfast at Tiffany's (film)
dalmatians | 1961 | 101 Dalmatians | One Hundred and One Dalmatians
drno | 1962 | Dr. No, the first Bond film | Dr. No (film)
birds | 1963 | The Birds | The Birds (film)
poppins | 1964 | Mary Poppins | Mary Poppins (film)
goldfinger | 1964 | Goldfinger | Goldfinger (film)
soundofmusic | 1965 | The Sound of Music | The Sound of Music (film)
graduate | 1967 | The Graduate | The Graduate
junglebook | 1967 | The Jungle Book | The Jungle Book (1967 film)
apes | 1968 | Planet of the Apes | Planet of the Apes (1968 film)
odyssey | 1968 | 2001: A Space Odyssey | 2001: A Space Odyssey
butch | 1969 | Butch Cassidy and the Sundance Kid | Butch Cassidy and the Sundance Kid
wonka | 1971 | Willy Wonka & the Chocolate Factory | Willy Wonka & the Chocolate Factory
godfather | 1972 | The Godfather | The Godfather
exorcist | 1973 | The Exorcist | The Exorcist
saddles | 1974 | Blazing Saddles | Blazing Saddles
jaws | 1975 | Jaws | Jaws (film)
holygrail | 1975 | Monty Python and the Holy Grail | Monty Python and the Holy Grail
cuckoo | 1975 | One Flew Over the Cuckoo's Nest | One Flew Over the Cuckoo's Nest (film)
rocky | 1976 | Rocky | Rocky
taxidriver | 1976 | Taxi Driver | Taxi Driver
starwars | 1977 | Star Wars | Star Wars (film)
nightfever | 1977 | Saturday Night Fever | Saturday Night Fever
grease | 1978 | Grease | Grease (film)
halloween | 1978 | Halloween | Halloween (1978 film)
superman-film | 1978 | Superman | Superman (1978 film)
alien | 1979 | Alien | Alien (film)
empirestrikes | 1980 | The Empire Strikes Back | The Empire Strikes Back
shining-film | 1980 | The Shining | The Shining (film)
airplane | 1980 | Airplane! | Airplane!
caddyshack | 1980 | Caddyshack | Caddyshack
raiders | 1981 | Raiders of the Lost Ark | Raiders of the Lost Ark
et | 1982 | E.T. | E.T. the Extra-Terrestrial
bladerunner | 1982 | Blade Runner | Blade Runner
scarface | 1983 | Scarface | Scarface (1983 film)
christmasstory | 1983 | A Christmas Story | A Christmas Story
ghostbusters | 1984 | Ghostbusters | Ghostbusters
terminator | 1984 | The Terminator | The Terminator
karatekid | 1984 | The Karate Kid | The Karate Kid
footloose | 1984 | Footloose | Footloose (1984 film)
bttf | 1985 | Back to the Future | Back to the Future
breakfastclub | 1985 | The Breakfast Club | The Breakfast Club
goonies | 1985 | The Goonies | The Goonies
topgun | 1986 | Top Gun | Top Gun
ferris | 1986 | Ferris Bueller's Day Off | Ferris Bueller's Day Off
dirtydancing | 1987 | Dirty Dancing | Dirty Dancing
princessbride | 1987 | The Princess Bride | The Princess Bride (film)
diehard | 1988 | Die Hard | Die Hard
big | 1988 | Big | Big (film)
beetlejuice | 1988 | Beetlejuice | Beetlejuice
batman-film | 1989 | Batman | Batman (1989 film)
harrysally | 1989 | When Harry Met Sally | When Harry Met Sally...
mermaid | 1989 | The Little Mermaid | The Little Mermaid (1989 film)
homealone | 1990 | Home Alone | Home Alone
prettywoman | 1990 | Pretty Woman | Pretty Woman
ghost | 1990 | Ghost | Ghost (1990 film)
goodfellas | 1990 | Goodfellas | Goodfellas
lambs | 1991 | The Silence of the Lambs | The Silence of the Lambs (film)
beautybeast | 1991 | Beauty and the Beast | Beauty and the Beast (1991 film)
aladdin | 1992 | Aladdin | Aladdin (1992 Disney film)
leagueown | 1992 | A League of Their Own | A League of Their Own
jurassic | 1993 | Jurassic Park | Jurassic Park (film)
doubtfire | 1993 | Mrs. Doubtfire | Mrs. Doubtfire
groundhog | 1993 | Groundhog Day | Groundhog Day (film)
gump | 1994 | Forrest Gump | Forrest Gump
lionking | 1994 | The Lion King | The Lion King
pulp | 1994 | Pulp Fiction | Pulp Fiction
shawshank | 1994 | The Shawshank Redemption | The Shawshank Redemption
speed | 1994 | Speed | Speed (1994 film)
toystory | 1995 | Toy Story | Toy Story
braveheart | 1995 | Braveheart | Braveheart
clueless | 1995 | Clueless | Clueless
independence | 1996 | Independence Day | Independence Day (1996 film)
maguire | 1996 | Jerry Maguire | Jerry Maguire
titanic-film | 1997 | Titanic | Titanic (1997 film)
meninblack | 1997 | Men in Black | Men in Black (1997 film)
ryan | 1998 | Saving Private Ryan | Saving Private Ryan
matrix | 1999 | The Matrix | The Matrix
sixthsense | 1999 | The Sixth Sense | The Sixth Sense
gladiator | 2000 | Gladiator | Gladiator (2000 film)
castaway | 2000 | Cast Away | Cast Away
shrek | 2001 | Shrek | Shrek
monsters | 2001 | Monsters, Inc. | Monsters, Inc.
potter1 | 2001 | The first Harry Potter movie | Harry Potter and the Philosopher's Stone (film)
fellowship | 2001 | The Fellowship of the Ring | The Lord of the Rings: The Fellowship of the Ring
spiderman-film | 2002 | Spider-Man | Spider-Man (2002 film)
greekwedding | 2002 | My Big Fat Greek Wedding | My Big Fat Greek Wedding
nemo | 2003 | Finding Nemo | Finding Nemo
pirates | 2003 | Pirates of the Caribbean | Pirates of the Caribbean: The Curse of the Black Pearl
elf | 2003 | Elf | Elf (film)
notebook | 2004 | The Notebook | The Notebook
meangirls | 2004 | Mean Girls | Mean Girls
dynamite | 2004 | Napoleon Dynamite | Napoleon Dynamite
incredibles | 2004 | The Incredibles | The Incredibles
prada | 2006 | The Devil Wears Prada | The Devil Wears Prada (film)
casinoroyale | 2006 | Casino Royale | Casino Royale (2006 film)
ratatouille | 2007 | Ratatouille | Ratatouille (film)
darkknight | 2008 | The Dark Knight | The Dark Knight
ironman | 2008 | Iron Man | Iron Man (2008 film)
avatar | 2009 | Avatar | Avatar (2009 film)
up | 2009 | Up | Up (2009 film)
hangover | 2009 | The Hangover | The Hangover
inception | 2010 | Inception | Inception
bridesmaids | 2011 | Bridesmaids | Bridesmaids (2011 film)
avengers | 2012 | The Avengers | The Avengers (2012 film)
hungergames-film | 2012 | The Hunger Games | The Hunger Games (film)
frozen | 2013 | Frozen | Frozen (2013 film)
insideout | 2015 | Inside Out | Inside Out (2015 film)
lalaland | 2016 | La La Land | La La Land
getout | 2017 | Get Out | Get Out
coco | 2017 | Coco | Coco (2017 film)
blackpanther | 2018 | Black Panther | Black Panther (film)
joker | 2019 | Joker | Joker (2019 film)
maverick | 2022 | Top Gun: Maverick | Top Gun: Maverick
barbie-film | 2023 | Barbie | Barbie (film)
oppenheimer | 2023 | Oppenheimer | Oppenheimer (film)`,
  tv: `
lucy | 1951 | I Love Lucy, season one | tv:I Love Lucy
gunsmoke | 1955 | Gunsmoke, season one | tv:#782
beaver | 1957 | Leave It to Beaver, season one | tv:#2128
twilightzone | 1959 | The Twilight Zone, season one | tv:#787
bonanza | 1959 | Bonanza, season one | tv:#4378
flintstones | 1960 | The Flintstones, season one | tv:#2143
andygriffith | 1960 | The Andy Griffith Show, season one | tv:#3853
dickvandyke | 1961 | The Dick Van Dyke Show, season one | tv:#3327
jetsons | 1962 | The Jetsons, season one | tv:#2145
hillbillies | 1962 | The Beverly Hillbillies, season one | tv:#2139
doctorwho | 1963 | Doctor Who, season one | tv:#766
gilligan | 1964 | Gilligan's Island, season one | tv:#4041
bewitched | 1964 | Bewitched, season one | tv:#826
addams | 1964 | The Addams Family, season one | tv:#4042
jeannie | 1965 | I Dream of Jeannie, season one | tv:#2000
getsmart | 1965 | Get Smart, season one | tv:#4340
startrek | 1966 | Star Trek, season one | tv:Star Trek
batman-tv | 1966 | Batman, season one | tv:#975
missionimp | 1966 | Mission: Impossible, season one | tv:#3620
sixtyminutes | 1968 | 60 Minutes, season one | tv:#4022
hawaii | 1968 | Hawaii Five-O, season one | tv:#962
brady | 1969 | The Brady Bunch, season one | tv:#1249
sesame | 1969 | Sesame Street, season one | tv:#6544
marytylermoore | 1970 | Mary Tyler Moore, season one | tv:#4050
allinfamily | 1971 | All in the Family, season one | tv:#1784
columbo | 1971 | Columbo, season one | tv:#466
mash | 1972 | M*A*S*H, season one | tv:M*A*S*H
sanford | 1972 | Sanford and Son, season one | tv:#7513
priceisright | 1972 | The Price Is Right, season one | tv:#6657
happydays | 1974 | Happy Days, season one | tv:#1474
littlehouse | 1974 | Little House on the Prairie, season one | tv:#2075
jeffersons | 1975 | The Jeffersons, season one | tv:#5389
wheel | 1975 | Wheel of Fortune, season one | tv:#2199
snl | 1975 | Saturday Night Live, season one | tv:#361
laverne | 1976 | Laverne & Shirley, season one | tv:#5814
angels | 1976 | Charlie's Angels, season one | tv:#474
muppetshow | 1976 | The Muppet Show, season one | tv:#3288
threescompany | 1977 | Three's Company, season one | tv:#4132
loveboat | 1977 | The Love Boat, season one | tv:#1484
dallas | 1978 | Dallas, season one | tv:#863
diffrent | 1978 | Diff'rent Strokes, season one | tv:#4606
hazzard | 1979 | The Dukes of Hazzard, season one | tv:#4284
magnum | 1980 | Magnum, P.I., season one | tv:#956
hillstreet | 1981 | Hill Street Blues, season one | tv:#3741
dynasty | 1981 | Dynasty, season one | tv:#5316
cheers | 1982 | Cheers, season one | tv:Cheers
familyties | 1982 | Family Ties, season one | tv:#950
knightrider | 1982 | Knight Rider, season one | tv:#825
ateam | 1983 | The A-Team, season one | tv:#1058
jeopardy | 1984 | Jeopardy!, season one | tv:#2193
miamivice | 1984 | Miami Vice, season one | tv:#760
murdershe | 1984 | Murder, She Wrote, season one | tv:#2083
goldengirls | 1985 | The Golden Girls, season one | tv:#722
macgyver | 1985 | MacGyver, season one | tv:#821
oprahshow | 1986 | The Oprah Winfrey Show, season one | tv:#6069
alf | 1986 | ALF, season one | tv:#848
married | 1987 | Married... with Children, season one | tv:#499
fullhouse | 1987 | Full House, season one | tv:#1251
nextgen | 1987 | Star Trek: The Next Generation, season one | tv:#491
wonderyears | 1988 | The Wonder Years, season one | tv:#1294
roseanne | 1988 | Roseanne, season one | tv:#690
simpsons | 1989 | The Simpsons, season one | tv:The Simpsons
seinfeld | 1989 | Seinfeld, season one | tv:#530
baywatch | 1989 | Baywatch, season one | tv:#1070
savedbell | 1989 | Saved by the Bell, season one | tv:#1252
twinpeaks | 1990 | Twin Peaks, season one | tv:#156
freshprince | 1990 | The Fresh Prince of Bel-Air, season one | tv:#582
laworder | 1990 | Law & Order, season one | tv:#562
ninetwoonezero | 1990 | Beverly Hills, 90210, season one | tv:#818
homeimp | 1991 | Home Improvement, season one | tv:#544
barney | 1992 | Barney & Friends, season one | tv:#15482
frasier | 1993 | Frasier, season one | tv:#540
xfiles | 1993 | The X-Files, season one | tv:#430
powerrangers | 1993 | Mighty Morphin Power Rangers, season one | tv:#794
friends | 1994 | Friends, season one | tv:Friends
er | 1994 | ER, season one | tv:#547
raymond | 1996 | Everybody Loves Raymond, season one | tv:#573
southpark | 1997 | South Park, season one | tv:#112
buffy | 1997 | Buffy the Vampire Slayer, season one | tv:#427
satc | 1998 | Sex and the City, season one | tv:#676
willgrace | 1998 | Will & Grace, season one | tv:#549
dawson | 1998 | Dawson's Creek, season one | tv:#845
sopranos | 1999 | The Sopranos, season one | tv:The Sopranos
westwing | 1999 | The West Wing, season one | tv:#523
spongebob | 1999 | SpongeBob SquarePants, season one | tv:#713
survivor | 2000 | Survivor, season one | tv:#114
csi | 2000 | CSI: Crime Scene Investigation, season one | tv:#109
gilmore | 2000 | Gilmore Girls, season one | tv:#525
twentyfour | 2001 | 24, season one | tv:#167
scrubs | 2001 | Scrubs, season one | tv:#532
bachelor | 2002 | The Bachelor, season one | tv:#914
idol | 2002 | American Idol, season one | tv:#288
ncis | 2003 | NCIS, season one | tv:#60
lost | 2004 | Lost, season one | tv:Lost
housewives | 2004 | Desperate Housewives, season one | tv:#550
office | 2005 | The Office, season one | tv:#526
greys | 2005 | Grey's Anatomy, season one | tv:#67
dwts | 2005 | Dancing with the Stars, season one | tv:#71
himym | 2005 | How I Met Your Mother, season one | tv:#171
thirtyrock | 2006 | 30 Rock, season one | tv:#537
bigbang | 2007 | The Big Bang Theory, season one | tv:#66
madmen | 2007 | Mad Men, season one | tv:#385
breakingbad | 2008 | Breaking Bad, season one | tv:Breaking Bad
glee | 2009 | Glee, season one | tv:#8
modernfamily | 2009 | Modern Family, season one | tv:#80
parksrec | 2009 | Parks and Recreation, season one | tv:#174
walkingdead | 2010 | The Walking Dead, season one | tv:#73
downton | 2010 | Downton Abbey, season one | tv:#251
got | 2011 | Game of Thrones, season one | tv:Game of Thrones
newgirl | 2011 | New Girl, season one | tv:#58
houseofcards | 2013 | House of Cards, season one | tv:#175
schitts | 2015 | Schitt's Creek, season one | tv:#1775
stranger | 2016 | Stranger Things, season one | tv:Stranger Things
crown | 2016 | The Crown, season one | tv:#3594
thisisus | 2016 | This Is Us, season one | tv:#17128
yellowstone | 2018 | Yellowstone, season one | tv:#27848
succession | 2018 | Succession, season one | tv:#23470
mandalorian | 2019 | The Mandalorian, season one | tv:#38963
tedlasso | 2020 | Ted Lasso, season one | tv:#44458
squidgame | 2021 | Squid Game, season one | tv:#43687`,
  albums: `
elvis56 | 1956 | Elvis Presley's first album | album:#2ebeec96-6ef7-3d4d-943c-0b4a2af1d7cc
kindofblue | 1959 | Kind of Blue by Miles Davis | album:#8e8a594f-2175-38c7-a871-abb68ec363e7
freewheelin | 1963 | The Freewheelin' Bob Dylan by Bob Dylan | album:#169b62aa-c3a5-3ed9-bed1-cc47c4bc51ad
meetbeatles | 1964 | Meet the Beatles! by The Beatles | album:#c2c696fc-6beb-3dfb-bb15-7bb021ebeb5d
harddays | 1964 | A Hard Day's Night by The Beatles | album:#06281c4d-112d-33b0-a25b-df63b420eae7
highway61 | 1965 | Highway 61 Revisited by Bob Dylan | album:#fb48b1dc-412f-36aa-8820-1023c08c46c6
rubbersoul | 1965 | Rubber Soul by The Beatles | album:#dca03435-8adb-30a5-ba82-5a162267ff38
petsounds | 1966 | Pet Sounds by The Beach Boys | album:Pet Sounds/The Beach Boys
revolver | 1966 | Revolver by The Beatles | album:#72d15666-99a7-321e-b1f3-a3f8c09dff9f
sgtpepper | 1967 | Sgt. Pepper's Lonely Hearts Club Band by The Beatles | album:#9f7a4c28-8fa2-3113-929c-c47a9f7982c3
thedoors | 1967 | The Doors' first album | album:#8ebffd15-06c3-3b88-a761-ec18c5513287
experienced | 1967 | Are You Experienced by The Jimi Hendrix Experience | album:#da40e720-2097-3730-8a7f-0c2ddbff4a96
folsom | 1968 | At Folsom Prison by Johnny Cash | album:#6b4ea595-3378-3019-be5f-058412670791
whitealbum | 1968 | The Beatles' White Album | album:#055be730-dcad-31bf-b550-45ba9c202aa3
cheapthrills | 1968 | Cheap Thrills by Big Brother and the Holding Company | album:#02de8887-e93b-3ea6-8b6d-de072a159bba
abbeyroad | 1969 | Abbey Road by The Beatles | album:Abbey Road/The Beatles
ledzep1 | 1969 | Led Zeppelin's first album | album:#0f18ec88-aa87-38a9-8a65-f03d81763560
tommy | 1969 | Tommy by The Who | album:#0e587339-406a-3d21-8678-73e46e250379
letitbleed | 1969 | Let It Bleed by The Rolling Stones | album:#784c0edd-0f37-33a2-9ca5-dff87b4f999c
letitbe | 1970 | Let It Be by The Beatles | album:#bff544a7-56e0-3ed6-9e0f-3b676cca9111
dejavu | 1970 | Déjà Vu by Crosby, Stills, Nash & Young | album:#3412fd44-c6e6-3a3b-b91a-964a055192ec
paranoid | 1970 | Paranoid by Black Sabbath | album:#cc053745-c447-3566-8f27-bed5438c9133
abraxas | 1970 | Abraxas by Santana | album:#43424c73-fc58-36b0-b9cf-f8b057ac0603
tapestry | 1971 | Tapestry by Carole King | album:#6e4f39e6-3403-39d7-81c6-8e61a990d509
whatsgoingon | 1971 | What's Going On by Marvin Gaye | album:#c1fa4d2c-ec62-37d5-b01d-6df7f8fd2c90
stickyfingers | 1971 | Sticky Fingers by The Rolling Stones | album:#4a4213d0-f224-3d51-bcca-476f61162681
ledzep4 | 1971 | Led Zeppelin IV by Led Zeppelin | album:#2e61da88-39e9-3473-81d2-c964cb394952
bluejoni | 1971 | Blue by Joni Mitchell | album:#42d725fb-a8b7-388c-8866-3b02789af326
harvest | 1972 | Harvest by Neil Young | album:#b25419cf-71bf-3a54-8cd4-2161c61056a0
exile | 1972 | Exile on Main St. by The Rolling Stones | album:#4838a3c9-fd2b-30a5-83eb-e32545b5d7fc
ziggy | 1972 | Ziggy Stardust by David Bowie | album:#6c9ae3dd-32ad-472c-96be-69d0a3536261
darkside | 1973 | The Dark Side of the Moon by Pink Floyd | album:The Dark Side of the Moon/Pink Floyd
yellowbrick | 1973 | Goodbye Yellow Brick Road by Elton John | album:#80df0f1b-4ce7-348a-aa1b-0d31ebff111a
innervisions | 1973 | Innervisions by Stevie Wonder | album:#e626b377-74c5-3b97-8f16-8cef5e1c04ea
bandonrun | 1973 | Band on the Run by Paul McCartney and Wings | album:#2b678170-1c4e-3e61-b18c-f889fc1537b3
bloodtracks | 1975 | Blood on the Tracks by Bob Dylan | album:#9c1b8072-eb1d-33d2-af8c-984d46e40902
wishyouwere | 1975 | Wish You Were Here by Pink Floyd | album:#1a272023-10d3-38ee-bab3-317b55fcc21d
horses | 1975 | Horses by Patti Smith | album:#ff8f533c-3cb3-3877-9209-11f433edaad2
kissalive | 1975 | Alive! by Kiss | album:#aa876c87-138c-339b-8176-abacb4e45259
hotelcal | 1976 | Hotel California by Eagles | album:Hotel California/Eagles
frampton | 1976 | Frampton Comes Alive! by Peter Frampton | album:#cbf9819e-4a0b-35f1-9b1c-ab34764cf10c
songskeylife | 1976 | Songs in the Key of Life by Stevie Wonder | album:#ea88b09b-fd34-33cf-a3e5-25a3a2fb4c6f
bostonlp | 1976 | Boston's first album | album:#f0371fc4-3e22-3d8d-8ce3-4af873ea6f1c
ramones | 1976 | The Ramones' first album | album:#7de1e321-4a53-3feb-b83e-f1dab88bf952
rumours | 1977 | Rumours by Fleetwood Mac | album:Rumours/Fleetwood Mac
batouthell | 1977 | Bat Out of Hell by Meat Loaf | album:#47616c4c-5d4b-30f6-83bc-60e1c696b099
feverlp | 1977 | Saturday Night Fever soundtrack | album:#6e9a06a8-c8bb-3ea9-877a-417e74bb1c2e
bollocks | 1977 | Never Mind the Bollocks by Sex Pistols | album:#e959a4b3-6306-3c45-9df6-e7241dae9ea3
stranger-albums | 1977 | The Stranger by Billy Joel | album:#735bcee6-6be6-3957-af15-d21ba2bd355b
aja | 1977 | Aja by Steely Dan | album:#8588c5a5-b491-37a4-8d51-2227346a072e
thecars | 1978 | The Cars' first album | album:#36172f3d-9b55-37f1-9fd4-0cbd2f3af0ce
parallellines | 1978 | Parallel Lines by Blondie | album:#0c1a4d70-5926-3ae8-aa25-466fe65639fe
vanhalen | 1978 | Van Halen's first album | album:#43a0e8b5-6059-397f-81e6-b8df5a648496
greaselp | 1978 | Grease soundtrack | album:#61cb81de-fc03-3437-8ba0-216730ff9c03
londoncalling | 1979 | London Calling by The Clash | album:#8d73e45e-7ca1-3cb4-ae28-6da76196c17c
offthewall | 1979 | Off the Wall by Michael Jackson | album:#ee749c63-5699-38e0-b565-7e84414648d9
thewall | 1979 | The Wall by Pink Floyd | album:#f2026101-945b-3d05-9ef4-aa718fc3feef
breakfastus | 1979 | Breakfast in America by Supertramp | album:#d584f7e7-55b4-39a1-87e9-af3b86773132
backinblack | 1980 | Back in Black by AC/DC | album:#d3bc1a64-7561-3787-b680-0003aa50f8f1
doublefantasy | 1980 | Double Fantasy by John Lennon and Yoko Ono | album:#790ec782-7344-366c-af67-4a427bcaf991
escapelp | 1981 | Escape by Journey | album:#89ed7ed6-4292-3892-b0de-c9c27005c08d
tattooyou | 1981 | Tattoo You by The Rolling Stones | album:#fdbc4f51-817d-33ab-af9f-4bcc22286932
thriller | 1982 | Thriller by Michael Jackson | album:Thriller/Michael Jackson
rio | 1982 | Rio by Duran Duran | album:#3c638420-8208-3c01-b723-f061b10e3f3a
synchronicity | 1983 | Synchronicity by The Police | album:#f6df6292-fd40-37c3-bd61-22c53abfe773
sounusual | 1983 | She's So Unusual by Cyndi Lauper | album:#46d415e9-39b7-3978-9e3d-d9d8a32c6751
bornusa | 1984 | Born in the U.S.A. by Bruce Springsteen | album:Born in the U.S.A./Bruce Springsteen
purplerain | 1984 | Purple Rain by Prince | album:#b93a7c47-a6d4-33f2-9034-53fdd991f4ba
brothersarms | 1985 | Brothers in Arms by Dire Straits | album:#b02f651e-32a1-30ae-bc23-070b59170278
graceland | 1986 | Graceland by Paul Simon | album:#19847822-1430-3380-9cf1-bc45545b34ac
slippery | 1986 | Slippery When Wet by Bon Jovi | album:#f07346e6-c889-33b8-83c8-ad987d7b14f6
licensedill | 1986 | Licensed to Ill by Beastie Boys | album:#57f5e7c8-2a6e-34a0-b4cd-0e77695bc36f
raisinghell | 1986 | Raising Hell by Run-DMC | album:#a209c0a5-e9b2-37ff-a76d-df5bc405a0e8
joshuatree | 1987 | The Joshua Tree by U2 | album:#6f3e9fa6-be7a-3de8-a2b2-2072ece8a54d
appetite | 1987 | Appetite for Destruction by Guns N' Roses | album:#a0b94d0a-210b-4b15-bd1d-93be2196c14a
badlp | 1987 | Bad by Michael Jackson | album:#a5711a77-42d1-3f4c-830c-e27a96f0800f
hysteria | 1987 | Hysteria by Def Leppard | album:#12fa3845-7c62-36e5-a8da-8be137155a72
compton | 1988 | Straight Outta Compton by N.W.A | album:#fed1608d-80b7-38d2-aeb8-c6357f0d4c23
likeaprayer | 1989 | Like a Prayer by Madonna | album:#1f75a8df-176c-3d23-8f1f-b0c8935682ec
fullmoon | 1989 | Full Moon Fever by Tom Petty | album:#ffbef03e-3651-39db-8a2f-e140dc5aa219
nevermind | 1991 | Nevermind by Nirvana | album:Nevermind/Nirvana
tenlp | 1991 | Ten by Pearl Jam | album:#cea5d18a-1924-3cda-bebc-38933834b25d
blackalbum | 1991 | Metallica's Black Album | album:#e8f70201-8899-3f0c-9e07-5d6495bc8046
achtung | 1991 | Achtung Baby by U2 | album:#744c7a1b-ac79-35c4-bd92-7e2c6a24c8d8
bloodsugar | 1991 | Blood Sugar Sex Magik by Red Hot Chili Peppers | album:#68bee70d-b425-3813-aca7-dd7b912c3d11
ropinwind | 1991 | Ropin' the Wind by Garth Brooks | album:#0532c91d-e099-3d5c-8fac-4711035f7297
bodyguard | 1992 | The Bodyguard soundtrack | album:#9577b974-cce5-35b2-82d0-0969e5484a73
siamese | 1993 | Siamese Dream by The Smashing Pumpkins | album:#a159e102-18bb-42ca-a59e-5f96a7eff241
dookie | 1994 | Dookie by Green Day | album:#314cffd4-daa5-3337-85e5-e54165a96113
illmatic | 1994 | Illmatic by Nas | album:#28298e2c-4d70-3eed-a0f5-a3280c662b3d
readytodie | 1994 | Ready to Die by The Notorious B.I.G. | album:#5afcfeac-118a-35e6-af0d-35ec9003354d
crazysexy | 1994 | CrazySexyCool by TLC | album:#3d886c06-a4c7-3431-be87-2b2940f07acd
bluealbum | 1994 | Weezer's Blue Album | album:#c7b245c9-8099-32ea-af95-893acedde2cf
jagged | 1995 | Jagged Little Pill by Alanis Morissette | album:Jagged Little Pill/Alanis Morissette
morningglory | 1995 | (What's the Story) Morning Glory? by Oasis | album:#cc7e6348-cc55-31fa-aeb2-748a46a81cb3
tragic | 1995 | Tragic Kingdom by No Doubt | album:#04b0b075-bed7-388b-b44b-cf34077ad96c
thescore | 1996 | The Score by Fugees | album:#dd2203dd-a149-316b-ad7f-a303dc4fc459
spicelp | 1996 | Spice by Spice Girls | album:#4180845c-8700-3fda-af8f-0b9f3a932009
comeonover | 1997 | Come On Over by Shania Twain | album:#45bcf3e0-a274-3bdd-9130-299a5ef780ea
okcomputer | 1997 | OK Computer by Radiohead | album:#b1392450-e666-3926-a536-22c65f834433
laurynhill | 1998 | The Miseducation of Lauryn Hill by Lauryn Hill | album:#8691d12c-abd8-385c-b1eb-d841190124f7
californication | 1999 | Californication by Red Hot Chili Peppers | album:#ca5dfcc3-83fb-3eee-9061-c27296b77b2c
supernatural | 1999 | Supernatural by Santana | album:#70e23797-9da2-33bb-be6f-a85e7b581b69
enemastate | 1999 | Enema of the State by Blink-182 | album:#cd367c59-eb86-384b-bbc7-62f6d2d677b9
mmlp | 2000 | The Marshall Mathers LP by Eminem | album:#b0fa91c8-0996-38f1-ab84-797f58d7c4eb
stankonia | 2000 | Stankonia by Outkast | album:#00d2cd53-21c9-3738-b683-56847b7b0040
nostrings | 2000 | No Strings Attached by NSYNC | album:#a648d0c2-1438-33d0-87d2-5fbab3c0990a
parachutes | 2000 | Parachutes by Coldplay | album:#1dc4c347-a1db-32aa-b14f-bc9cc507b843
hybridtheory | 2000 | Hybrid Theory by Linkin Park | album:#b5b4bb4b-8ba5-3acf-88cb-4cae2699d8da
songsaminor | 2001 | Songs in A Minor by Alicia Keys | album:#5701e04b-efc2-3429-b8af-c6596f1d08cf
comeaway | 2002 | Come Away with Me by Norah Jones | album:#6ccac9d2-22ed-33de-bd5d-f2aadcacf7f8
getrich | 2003 | Get Rich or Die Tryin' by 50 Cent | album:#f624ead2-e4ba-4e52-bea5-4362b1c67b14
elephantlp | 2003 | Elephant by The White Stripes | album:#d85b9684-4277-3565-b89b-115c8b4b7fd3
collegedrop | 2004 | The College Dropout by Kanye West | album:#8a01217e-6947-3927-a39b-6691104694f1
americanidiot | 2004 | American Idiot by Green Day | album:#de9bf827-a9b0-348b-a7c9-556c03c3fb07
usherconf | 2004 | Confessions by Usher | album:#0ee013ee-5f59-35d5-b6b8-26a0cb3e4372
hotfuss | 2004 | Hot Fuss by The Killers | album:#e8c09b4e-33ae-368b-8f70-24b4e14fb9ad
backtoblack | 2006 | Back to Black by Amy Winehouse | album:Back to Black/Amy Winehouse
blackparade | 2006 | The Black Parade by My Chemical Romance | album:#bcba43e7-2f72-3b60-b234-577e77fd2d9e
goodgirl | 2007 | Good Girl Gone Bad by Rihanna | album:#7e48f018-b774-32e6-a68b-b42db04535c0
fearless | 2008 | Fearless by Taylor Swift | album:#63eba062-847c-3b73-8b0f-6baf27bba6fa
thefame | 2008 | The Fame by Lady Gaga | album:#e5495719-b3ad-3eea-a533-fb70af43c23d
vivalavida | 2008 | Viva la Vida by Coldplay | album:#a1084754-8bb5-3ebc-bbd2-6a27d48e798a
teenagedream | 2010 | Teenage Dream by Katy Perry | album:#e6f683c9-fc85-412c-a352-d6e411fc2603
adele21 | 2011 | 21 by Adele | album:21/Adele
borntodie | 2012 | Born to Die by Lana Del Rey | album:#4b16a1bc-8644-48ae-9b3e-8ae36aa30cfc
randomaccess | 2013 | Random Access Memories by Daft Punk | album:#aa997ea0-2936-40bd-884d-3af8a0e064dc
ts1989 | 2014 | 1989 by Taylor Swift | album:#4d9ec1c2-58ec-48a4-aa0a-916718adead0
adele25 | 2015 | 25 by Adele | album:#5537624c-3d2f-4f5c-8099-df916082c85c
hamilton | 2015 | Hamilton cast recording | album:#4c615b1c-5af9-432b-9342-e39137ade143
topimp | 2015 | To Pimp a Butterfly by Kendrick Lamar | album:#d9103c72-3807-4378-9ce7-b6f3e8fdd547
lemonadelp | 2016 | Lemonade by Beyoncé | album:#c1f22e07-7bdf-4a4f-8b50-7747c1091ef6
dividelp | 2017 | Divide by Ed Sheeran | album:#e05f9927-e24b-41c5-928d-d0e008a12444
goldenhour | 2018 | Golden Hour by Kacey Musgraves | album:#56713bde-f9de-4097-bbe3-41d9d7af32c4
fallasleep | 2019 | When We All Fall Asleep, Where Do We Go? by Billie Eilish | album:#72375978-a9a1-4254-b957-85565c716b7e
folklore | 2020 | Folklore by Taylor Swift | album:#f1d08326-c23b-4b43-be3b-20b33ab10bf6
sourlp | 2021 | Sour by Olivia Rodrigo | album:#2ae2e504-7116-4b4f-b632-9748bb18ccd2
harryshouse | 2022 | Harry's House by Harry Styles | album:#d712ba0e-25fa-4c03-aecd-ec0c100deba5
midnights | 2022 | Midnights by Taylor Swift | album:#0dcc84fb-c592-46e9-ba92-a52bb44dd553
cowboycarter | 2024 | Cowboy Carter by Beyoncé | album:#fa566e7b-254a-4fab-8aa5-ebcb7592d7f2
shortsweet | 2024 | Short n' Sweet by Sabrina Carpenter | album:#c8bea388-c195-4177-bf9b-7469f6e695a1`,
  songs: `
whitechristmas | 1942 | White Christmas by Bing Crosby | Bing Crosby
clock | 1954 | Rock Around the Clock by Bill Haley | Bill Haley
tuttifrutti | 1955 | Tutti Frutti by Little Richard | Little Richard
walktheline | 1956 | I Walk the Line by Johnny Cash | Johnny Cash
hounddog | 1956 | Hound Dog by Elvis Presley | Elvis Presley
greatballs | 1957 | Great Balls of Fire by Jerry Lee Lewis | Jerry Lee Lewis
peggysue | 1957 | Peggy Sue by Buddy Holly | Buddy Holly
johnnybgoode | 1958 | Johnny B. Goode by Chuck Berry | Chuck Berry
labamba | 1958 | La Bamba by Ritchie Valens | Ritchie Valens
whatdisay | 1959 | What'd I Say by Ray Charles | Ray Charles
twist | 1960 | The Twist by Chubby Checker | Chubby Checker
crazy | 1961 | Crazy by Patsy Cline | Patsy Cline
standbyme | 1961 | Stand by Me by Ben E. King | Ben E. King
blowin | 1963 | Blowin' in the Wind by Bob Dylan | Bob Dylan
surfinusa | 1963 | Surfin' U.S.A. by The Beach Boys | The Beach Boys
holdyourhand | 1963 | I Want to Hold Your Hand by The Beatles | The Beatles
mygirl | 1964 | My Girl by The Temptations | The Temptations
babylove | 1964 | Baby Love by The Supremes | The Supremes
satisfaction | 1965 | Satisfaction by The Rolling Stones | The Rolling Stones
feelgood | 1965 | I Got You (I Feel Good) by James Brown | James Brown
respect | 1967 | Respect by Aretha Franklin | Aretha Franklin
lightmyfire | 1967 | Light My Fire by The Doors | The Doors
browneyed | 1967 | Brown Eyed Girl by Van Morrison | Van Morrison
wonderfulworld | 1967 | What a Wonderful World by Louis Armstrong | Louis Armstrong
dockbay | 1968 | Dock of the Bay by Otis Redding | Otis Redding
sweetcaroline | 1969 | Sweet Caroline by Neil Diamond | Neil Diamond
myway | 1969 | My Way by Frank Sinatra | Frank Sinatra
abc | 1970 | ABC by The Jackson 5 | The Jackson 5
troubledwater | 1970 | Bridge over Troubled Water by Simon & Garfunkel | Simon & Garfunkel
maggiemay | 1971 | Maggie May by Rod Stewart | Rod Stewart
americanpie | 1971 | American Pie by Don McLean | Don McLean
countryroads | 1971 | Take Me Home, Country Roads by John Denver | John Denver
stairway | 1971 | Stairway to Heaven by Led Zeppelin | Led Zeppelin
leanonme | 1972 | Lean on Me by Bill Withers | Bill Withers
sovain | 1972 | You're So Vain by Carly Simon | Carly Simon
rocketman | 1972 | Rocket Man by Elton John | Elton John
superstition | 1972 | Superstition by Stevie Wonder | Stevie Wonder
pianoman | 1973 | Piano Man by Billy Joel | Billy Joel
jolene | 1973 | Jolene by Dolly Parton | Dolly Parton
alabama | 1974 | Sweet Home Alabama by Lynyrd Skynyrd | Lynyrd Skynyrd
bohemian | 1975 | Bohemian Rhapsody by Queen | Queen (band)
borntorun | 1975 | Born to Run by Bruce Springsteen | Bruce Springsteen
walkthisway | 1975 | Walk This Way by Aerosmith | Aerosmith
dancingqueen | 1976 | Dancing Queen by ABBA | ABBA
margaritaville | 1977 | Margaritaville by Jimmy Buffett | Jimmy Buffett
dreams | 1977 | Dreams by Fleetwood Mac | Fleetwood Mac
stayinalive | 1977 | Stayin' Alive by Bee Gees | Bee Gees
ymca | 1978 | Y.M.C.A. by Village People | Village People
survive | 1978 | I Will Survive by Gloria Gaynor | Gloria Gaynor
september | 1978 | September by Earth, Wind & Fire | Earth, Wind & Fire
highwaytohell | 1979 | Highway to Hell by AC/DC | AC/DC
callme | 1980 | Call Me by Blondie | Blondie (band)
roadagain | 1980 | On the Road Again by Willie Nelson | Willie Nelson
physical | 1981 | Physical by Olivia Newton-John | Olivia Newton-John
believin | 1981 | Don't Stop Believin' by Journey | Journey (band)
airtonight | 1981 | In the Air Tonight by Phil Collins | Phil Collins
eyetiger | 1982 | Eye of the Tiger by Survivor | Survivor (band)
girlsfun | 1983 | Girls Just Want to Have Fun by Cyndi Lauper | Cyndi Lauper
sweetdreams | 1983 | Sweet Dreams by Eurythmics | Eurythmics
everybreath | 1983 | Every Breath You Take by The Police | The Police
dovescry | 1984 | When Doves Cry by Prince | Prince (musician)
virgin | 1984 | Like a Virgin by Madonna | Madonna
whatslove | 1984 | What's Love Got to Do with It by Tina Turner | Tina Turner
wakemeup | 1984 | Wake Me Up Before You Go-Go by Wham! | Wham!
prayer | 1986 | Livin' on a Prayer by Bon Jovi | Bon Jovi
egyptian | 1986 | Walk Like an Egyptian by The Bangles | The Bangles
dancesomebody | 1987 | I Wanna Dance with Somebody by Whitney Houston | Whitney Houston
nevergonna | 1987 | Never Gonna Give You Up by Rick Astley | Rick Astley
withoutyou | 1987 | With or Without You by U2 | U2
faith | 1987 | Faith by George Michael | George Michael
dontworry | 1988 | Don't Worry, Be Happy by Bobby McFerrin | Bobby McFerrin
lowplaces | 1990 | Friends in Low Places by Garth Brooks | Garth Brooks
canttouch | 1990 | U Can't Touch This by MC Hammer | MC Hammer
blackorwhite | 1991 | Black or White by Michael Jackson | Michael Jackson
losingreligion | 1991 | Losing My Religion by R.E.M. | R.E.M.
achybreaky | 1992 | Achy Breaky Heart by Billy Ray Cyrus | Billy Ray Cyrus
babygotback | 1992 | Baby Got Back by Sir Mix-a-Lot | Sir Mix-a-Lot
alliwant | 1994 | All I Want for Christmas Is You by Mariah Carey | Mariah Carey
wonderwall | 1995 | Wonderwall by Oasis | Oasis (band)
gangstas | 1995 | Gangsta's Paradise by Coolio | Coolio
wannabe | 1996 | Wannabe by Spice Girls | Spice Girls
heartgoeson | 1997 | My Heart Will Go On by Celine Dion | Celine Dion
mmmbop | 1997 | MMMBop by Hanson | Hanson (band)
believe | 1998 | Believe by Cher | Cher
babyonemore | 1998 | ...Baby One More Time by Britney Spears | Britney Spears
thatway | 1999 | I Want It That Way by Backstreet Boys | Backstreet Boys
vidaloca | 1999 | Livin' la Vida Loca by Ricky Martin | Ricky Martin
smooth | 1999 | Smooth by Carlos Santana | Carlos Santana
allstar | 1999 | All Star by Smash Mouth | Smash Mouth
dogsout | 2000 | Who Let the Dogs Out by Baha Men | Baha Men
complicated | 2002 | Complicated by Avril Lavigne | Avril Lavigne
loseyourself | 2002 | Lose Yourself by Eminem | Eminem
heyya | 2003 | Hey Ya! by Outkast | Outkast
crazyinlove | 2003 | Crazy in Love by Beyoncé | Beyoncé
beengone | 2004 | Since U Been Gone by Kelly Clarkson | Kelly Clarkson
hipslie | 2006 | Hips Don't Lie by Shakira | Shakira
umbrella | 2007 | Umbrella by Rihanna | Rihanna
pokerface | 2008 | Poker Face by Lady Gaga | Lady Gaga
gottafeeling | 2009 | I Gotta Feeling by Black Eyed Peas | Black Eyed Peas
partyusa | 2009 | Party in the U.S.A. by Miley Cyrus | Miley Cyrus
firework | 2010 | Firework by Katy Perry | Katy Perry
callmemaybe | 2011 | Call Me Maybe by Carly Rae Jepsen | Carly Rae Jepsen
gangnam | 2012 | Gangnam Style by Psy | Psy
happy | 2013 | Happy by Pharrell Williams | Pharrell Williams
shakeitoff | 2014 | Shake It Off by Taylor Swift | Taylor Swift
uptownfunk | 2014 | Uptown Funk by Bruno Mars | Bruno Mars
hello | 2015 | Hello by Adele | Adele
shapeofyou | 2017 | Shape of You by Ed Sheeran | Ed Sheeran
despacito | 2017 | Despacito by Luis Fonsi | Luis Fonsi
blindinglights | 2019 | Blinding Lights by The Weeknd | The Weeknd
badguy | 2019 | Bad Guy by Billie Eilish | Billie Eilish
driverslicense | 2021 | Drivers License by Olivia Rodrigo | Olivia Rodrigo
asitwas | 2022 | As It Was by Harry Styles | Harry Styles
espresso | 2024 | Espresso by Sabrina Carpenter | Sabrina Carpenter`,
  games: `
pong | 1972 | Pong | Pong
invaders | 1978 | Space Invaders | Space Invaders
asteroids | 1979 | Asteroids | Asteroids (video game)
pacman | 1980 | Pac-Man | Pac-Man
galaga | 1981 | Galaga | Galaga
donkeykong | 1981 | Donkey Kong | Donkey Kong (1981 video game)
frogger | 1981 | Frogger | Frogger
defender | 1981 | Defender | Defender (1981 video game)
qbert | 1982 | Q*bert | Q*bert
digdug | 1982 | Dig Dug | Dig Dug
pitfall | 1982 | Pitfall! | Pitfall!
joust | 1982 | Joust | Joust (video game)
poleposition | 1982 | Pole Position | Pole Position (video game)
dragonslair | 1983 | Dragon's Lair | Dragon's Lair (1983 video game)
duckhunt | 1984 | Duck Hunt | Duck Hunt
excitebike | 1984 | Excitebike | Excitebike
mario | 1985 | Super Mario Bros. | Super Mario Bros.
gauntlet | 1985 | Gauntlet | Gauntlet (1985 video game)
carmen | 1985 | Where in the World Is Carmen Sandiego? | Where in the World Is Carmen Sandiego? (1985 video game)
paperboy | 1985 | Paperboy | Paperboy (video game)
zelda | 1986 | The Legend of Zelda | The Legend of Zelda (video game)
metroid | 1986 | Metroid | Metroid (video game)
castlevania | 1986 | Castlevania | Castlevania (1986 video game)
bubblebobble | 1986 | Bubble Bobble | Bubble Bobble (video game)
contra | 1987 | Contra | Contra (video game)
megaman | 1987 | Mega Man | Mega Man (1987 video game)
doubledragon | 1987 | Double Dragon | Double Dragon (video game)
finalfantasy | 1987 | Final Fantasy | Final Fantasy (video game)
mario3 | 1988 | Super Mario Bros. 3 | Super Mario Bros. 3
princeofpersia | 1989 | Prince of Persia | Prince of Persia (1989 video game)
simcity | 1989 | SimCity | SimCity (1989 video game)
gbtetris | 1989 | Tetris on the Game Boy | Tetris (Game Boy video game)
marioworld | 1990 | Super Mario World | Super Mario World
solitaire | 1990 | Solitaire on Windows | Microsoft Solitaire
sonic | 1991 | Sonic the Hedgehog | Sonic the Hedgehog (1991 video game)
lemmings | 1991 | Lemmings | Lemmings (video game)
streetfighter2 | 1991 | Street Fighter II | Street Fighter II
civilization | 1991 | Civilization | Civilization (video game)
mortalkombat | 1992 | Mortal Kombat | Mortal Kombat (1992 video game)
mariokart | 1992 | Super Mario Kart | Super Mario Kart
kirby | 1992 | Kirby's Dream Land | Kirby's Dream Land
doom | 1993 | Doom | Doom (1993 video game)
nbajam | 1993 | NBA Jam | NBA Jam (1993 video game)
starfox | 1993 | Star Fox | Star Fox (1993 video game)
myst | 1993 | Myst | Myst
dkcountry | 1994 | Donkey Kong Country | Donkey Kong Country
warcraft | 1994 | Warcraft | Warcraft: Orcs & Humans
earthwormjim | 1994 | Earthworm Jim | Earthworm Jim (video game)
chronotrigger | 1995 | Chrono Trigger | Chrono Trigger
twistedmetal | 1995 | Twisted Metal | Twisted Metal (1995 video game)
mario64 | 1996 | Super Mario 64 | Super Mario 64
tombraider | 1996 | Tomb Raider | Tomb Raider (1996 video game)
crash | 1996 | Crash Bandicoot | Crash Bandicoot (video game)
quake | 1996 | Quake | Quake (video game)
residentevil | 1996 | Resident Evil | Resident Evil (1996 video game)
pokemonred | 1996 | The first Pokémon games | Pokémon Red, Blue, and Yellow
mariokart64 | 1996 | Mario Kart 64 | Mario Kart 64
goldeneye | 1997 | GoldenEye 007 | GoldenEye 007 (1997 video game)
ff7 | 1997 | Final Fantasy VII | Final Fantasy VII
granturismo | 1997 | Gran Turismo | Gran Turismo (1997 video game)
ageofempires | 1997 | Age of Empires | Age of Empires (video game)
gta1 | 1997 | The first Grand Theft Auto | Grand Theft Auto (video game)
ocarina | 1998 | Zelda: Ocarina of Time | The Legend of Zelda: Ocarina of Time
halflife | 1998 | Half-Life | Half-Life (video game)
starcraft | 1998 | StarCraft | StarCraft (video game)
metalgear | 1998 | Metal Gear Solid | Metal Gear Solid (1998 video game)
banjo | 1998 | Banjo-Kazooie | Banjo-Kazooie (video game)
spyro | 1998 | Spyro the Dragon | Spyro the Dragon
ddr | 1998 | Dance Dance Revolution | Dance Dance Revolution (1998 video game)
smashbros | 1999 | Super Smash Bros. | Super Smash Bros. (video game)
tonyhawk | 1999 | Tony Hawk's Pro Skater | Tony Hawk's Pro Skater (video game)
rct | 1999 | RollerCoaster Tycoon | RollerCoaster Tycoon (video game)
silenthill | 1999 | Silent Hill | Silent Hill (video game)
sims | 2000 | The Sims | The Sims (video game)
diablo2 | 2000 | Diablo II | Diablo II
halo | 2001 | Halo | Halo: Combat Evolved
gta3 | 2001 | Grand Theft Auto III | Grand Theft Auto III
luigi | 2001 | Luigi's Mansion | Luigi's Mansion
kingdomhearts | 2002 | Kingdom Hearts | Kingdom Hearts (video game)
vicecity | 2002 | Grand Theft Auto: Vice City | Grand Theft Auto: Vice City
callofduty | 2003 | Call of Duty | Call of Duty (video game)
wow | 2004 | World of Warcraft | World of Warcraft
halo2 | 2004 | Halo 2 | Halo 2
sanandreas | 2004 | Grand Theft Auto: San Andreas | Grand Theft Auto: San Andreas
guitarhero | 2005 | Guitar Hero | Guitar Hero (video game)
godofwar | 2005 | God of War | God of War (2005 video game)
nintendogs | 2005 | Nintendogs | Nintendogs
brainage | 2005 | Brain Age | Brain Age: Train Your Brain in Minutes a Day!
wiisports | 2006 | Wii Sports | Wii Sports
gearsofwar | 2006 | Gears of War | Gears of War (video game)
roblox | 2006 | Roblox | file:ROBLOX 2010 Logo.svg
halo3 | 2007 | Halo 3 | Halo 3
portal | 2007 | Portal | Portal (video game)
bioshock | 2007 | BioShock | BioShock
assassins | 2007 | Assassin's Creed | Assassin's Creed (video game)
rockband | 2007 | Rock Band | Rock Band (video game)
mariogalaxy | 2007 | Super Mario Galaxy | Super Mario Galaxy
wiifit | 2007 | Wii Fit | Wii Fit
gta4 | 2008 | Grand Theft Auto IV | Grand Theft Auto IV
mariokartwii | 2008 | Mario Kart Wii | Mario Kart Wii
angrybirds | 2009 | Angry Birds | Angry Birds (video game)
pvz | 2009 | Plants vs. Zombies | Plants vs. Zombies (video game)
farmville | 2009 | FarmVille | FarmVille
justdance | 2009 | Just Dance | Just Dance (video game)
wordsfriends | 2009 | Words with Friends | Words with Friends
reddead | 2010 | Red Dead Redemption | Red Dead Redemption
fruitninja | 2010 | Fruit Ninja | Fruit Ninja
minecraft | 2011 | Minecraft's full release | file:Minecraft Creeper (Crop).png
skyrim | 2011 | Skyrim | The Elder Scrolls V: Skyrim
templerun | 2011 | Temple Run | Temple Run
candycrush | 2012 | Candy Crush Saga | Candy Crush Saga
gta5 | 2013 | Grand Theft Auto V | Grand Theft Auto V
lastofus | 2013 | The Last of Us | The Last of Us (video game)
flappybird | 2013 | Flappy Bird | Flappy Bird
splatoon | 2015 | Splatoon | Splatoon (video game)
rocketleague | 2015 | Rocket League | Rocket League
pokemongo | 2016 | Pokémon Go | Pokémon Go
botw | 2017 | Zelda: Breath of the Wild | The Legend of Zelda: Breath of the Wild
fortnite | 2017 | Fortnite | file:Battling in fortnite.jpg
amongus | 2018 | Among Us | Among Us
newhorizons-game | 2020 | Animal Crossing: New Horizons | Animal Crossing: New Horizons
wordle | 2021 | Wordle | file:Wordle 196 example.svg
eldenring | 2022 | Elden Ring | Elden Ring`,
  events: `
teaparty | 1773 | Boston Tea Party | Boston Tea Party
declaration | 1776 | Declaration of Independence | United States Declaration of Independence
bastille | 1789 | Storming of the Bastille | Storming of the Bastille
waterloo | 1815 | Battle of Waterloo | Battle of Waterloo
alamo | 1836 | Battle of the Alamo | Battle of the Alamo
goldrush | 1848 | Gold is found in California | California gold rush
sumter | 1861 | The Civil War begins | Battle of Fort Sumter
gettysburg | 1863 | Gettysburg Address | Gettysburg Address
lincolnshot | 1865 | Lincoln is assassinated | Assassination of Abraham Lincoln
goldenspike | 1869 | Railroads join coast to coast | Golden spike
chicagofire | 1871 | Great Chicago Fire | Great Chicago Fire
custer | 1876 | Custer's last stand | Battle of the Little Bighorn
okcorral | 1881 | Gunfight at the O.K. Corral | Gunfight at the O.K. Corral
ellis | 1892 | Ellis Island opens | Ellis Island
wright | 1903 | The Wright brothers fly | Wright Flyer
sfquake | 1906 | San Francisco earthquake | 1906 San Francisco earthquake
southpole | 1911 | First people reach the South Pole | Amundsen's South Pole expedition
titanic | 1912 | The Titanic sinks | Sinking of the Titanic
ferdinand | 1914 | World War I begins | World War I
lusitania | 1915 | The Lusitania is sunk | Sinking of the RMS Lusitania
russianrev | 1917 | Russian Revolution | Russian Revolution
suffrage | 1920 | American women win the vote | file:Sewing stars on suffrage flag LCCN2016827559.jpg
tut | 1922 | King Tut's tomb is found | Discovery of the tomb of Tutankhamun
lindbergh | 1927 | Lindbergh flies the Atlantic | Charles Lindbergh
crash29 | 1929 | Wall Street crash | Wall Street crash of 1929
prohibition | 1933 | Prohibition ends | file:After End of Prohibition New York Times 1933 3.jpg
bonnieclyde | 1934 | Bonnie and Clyde's last ride | Bonnie and Clyde
hindenburg | 1937 | The Hindenburg disaster | Hindenburg disaster
earhart | 1937 | Amelia Earhart disappears | Amelia Earhart
warofworlds | 1938 | "War of the Worlds" radio scare | The War of the Worlds (1938 radio drama)
poland | 1939 | World War II begins | Invasion of Poland
dunkirk | 1940 | Dunkirk evacuation | Dunkirk evacuation
pearlharbor | 1941 | Attack on Pearl Harbor | Attack on Pearl Harbor
dday | 1944 | D-Day landings | Normandy landings
iwojima | 1945 | Flag raised on Iwo Jima | Raising the Flag on Iwo Jima
vjday | 1945 | The V-J Day kiss | V-J Day in Times Square
roswell | 1947 | The Roswell UFO story | Roswell incident
yeager | 1947 | Chuck Yeager breaks the sound barrier | Bell X-1
airlift | 1948 | Berlin Airlift | Berlin Blockade
dewey | 1948 | "Dewey Defeats Truman" | Dewey Defeats Truman
korea | 1950 | Korean War begins | Korean War
coronation | 1953 | Queen Elizabeth II's coronation | Coronation of Elizabeth II
everest | 1953 | First climb to the top of Everest | 1953 British Mount Everest expedition
rosaparks | 1955 | Rosa Parks keeps her seat | Rosa Parks
sputnik | 1957 | Sputnik launches | Sputnik 1
littlerock | 1957 | The Little Rock Nine | Little Rock Nine
gagarin | 1961 | First human in space | Yuri Gagarin
berlinup | 1961 | The Berlin Wall goes up | file:Berlin Wall 1961-11-20.jpg
glenn | 1962 | John Glenn orbits the Earth | Mercury-Atlas 6
cubanmissile | 1962 | Cuban Missile Crisis | Cuban Missile Crisis
washington | 1963 | March on Washington | March on Washington for Jobs and Freedom
jfkshot | 1963 | JFK is assassinated | Assassination of John F. Kennedy
civilrights | 1964 | Civil Rights Act is signed | file:Lyndon Johnson signing Civil Rights Act, 2 July, 1964.jpg
selma | 1965 | Selma marches | Selma to Montgomery marches
summerlove | 1967 | Summer of Love | Summer of Love
mlkshot | 1968 | Martin Luther King Jr. is killed | Assassination of Martin Luther King Jr.
earthrise | 1968 | The "Earthrise" photo | Earthrise
moon | 1969 | First Moon landing | Apollo 11
woodstock | 1969 | Woodstock | Woodstock
stonewall | 1969 | Stonewall uprising | Stonewall riots
apollo13 | 1970 | Apollo 13 makes it home | Apollo 13
earthday | 1970 | The first Earth Day | Earth Day
nixonchina | 1972 | Nixon visits China | 1972 visit by Richard Nixon to China
bluemarble | 1972 | The "Blue Marble" photo | The Blue Marble
nixonquits | 1974 | Nixon resigns | Resignation of Richard Nixon
saigon | 1975 | Fall of Saigon | Fall of Saigon
bicentennial | 1976 | America's Bicentennial | file:Amerigo vespucci 1976 nyc aufgetakelt.jpg
voyager | 1977 | Voyager heads for deep space | Voyager program
campdavid | 1978 | Camp David peace deal | Camp David Accords
threemile | 1979 | Three Mile Island accident | Three Mile Island accident
hostages | 1979 | Iran hostage crisis begins | Iran hostage crisis
sthelens | 1980 | Mount St. Helens erupts | 1980 eruption of Mount St. Helens
mtv | 1981 | MTV goes on the air | MTV
shuttle1 | 1981 | First space shuttle flight | STS-1
royalwedding | 1981 | Charles and Diana's wedding | Wedding of Prince Charles and Lady Diana Spencer
sallyride | 1983 | Sally Ride goes to space | Sally Ride
liveaid | 1985 | Live Aid | file:Live Aid at JFK Stadium, Philadelphia, PA.jpg
wreck | 1985 | The Titanic wreck is found | Wreck of the Titanic
challengerloss | 1986 | The Challenger disaster | Space Shuttle Challenger disaster
chernobyl | 1986 | Chernobyl disaster | Chernobyl disaster
teardown | 1987 | "Tear down this wall!" | Berlin Wall Speech
berlin | 1989 | The Berlin Wall falls | Fall of the Berlin Wall
exxon | 1989 | Exxon Valdez oil spill | Exxon Valdez oil spill
tankman | 1989 | Tank Man in Tiananmen Square | Tank Man
hubble | 1990 | Hubble telescope launches | Hubble Space Telescope
gulfwar | 1991 | Gulf War | Gulf War
ussrends | 1991 | The Soviet Union ends | file:RIAN archive 848095 Signing the Agreement to eliminate the USSR and establish the Commonwealth of Independent States.jpg
mandelapres | 1994 | Mandela becomes president | Nelson Mandela
dollysheep | 1996 | Dolly the sheep is born | Dolly (sheep)
marsrover | 1997 | The first Mars rover lands | file:Pathfinder01.jpg
dianadies | 1997 | Princess Diana's funeral | file:Princess Diana Funeral St James Park 1997.jpg
hongkong | 1997 | Hong Kong goes back to China | Handover of Hong Kong
iss | 1998 | Space Station building begins | International Space Station
recount | 2000 | Florida recount | 2000 United States presidential election recount in Florida
euro | 2002 | Euro cash arrives | Euro
saddam | 2003 | Saddam's statue comes down | Firdos Square statue destruction
tsunami | 2004 | Indian Ocean tsunami | 2004 Indian Ocean earthquake and tsunami
katrina | 2005 | Hurricane Katrina | Hurricane Katrina
pluto | 2006 | Pluto stops being a planet | Pluto
obamain | 2009 | Obama is sworn in | First inauguration of Barack Obama
hudson | 2009 | Miracle on the Hudson | US Airways Flight 1549
chileminers | 2010 | Chilean miners are rescued | 2010 Copiapó mining accident
deepwater | 2010 | Deepwater Horizon oil spill | Deepwater Horizon oil spill
williamkate | 2011 | William and Kate's wedding | Wedding of Prince William and Catherine Middleton
situation | 2011 | The Situation Room photo | Situation Room (photograph)
curiosity | 2012 | Curiosity lands on Mars | Curiosity (rover)
icebucket | 2014 | Ice Bucket Challenge | Ice Bucket Challenge
newhorizons | 2015 | First close look at Pluto | New Horizons
eclipse17 | 2017 | Great American Eclipse | Solar eclipse of August 21, 2017
thaicave | 2018 | Thai cave rescue | Tham Luang cave rescue
harrymeghan | 2018 | Harry and Meghan's wedding | Wedding of Prince Harry and Meghan Markle
blackhole | 2019 | First photo of a black hole | file:Black hole - Messier 87 crop max res.jpg
notredamefire | 2019 | Notre-Dame fire | Notre-Dame fire
covid | 2020 | COVID-19 is declared a pandemic | COVID-19 pandemic
evergiven | 2021 | A ship blocks the Suez Canal | 2021 Suez Canal obstruction
webb | 2021 | Webb telescope launches | James Webb Space Telescope
queendies | 2022 | Queen Elizabeth II dies | Death and state funeral of Elizabeth II
kingcharles | 2023 | King Charles III's coronation | Coronation of Charles III and Camilla`,
  landmarks: `
notredame | 1345 | Notre-Dame Cathedral, Paris | Notre-Dame de Paris
pisa | 1372 | Leaning Tower of Pisa | Leaning Tower of Pisa
forbidden | 1420 | The Forbidden City | Forbidden City
duomo | 1436 | Florence Cathedral's dome | Florence Cathedral
stbasil | 1561 | St. Basil's Cathedral, Moscow | Saint Basil's Cathedral
rialto | 1591 | Rialto Bridge, Venice | Rialto Bridge
stpeters | 1626 | St. Peter's Basilica | St. Peter's Basilica
tajmahal | 1653 | Taj Mahal | Taj Mahal
indhall | 1753 | Independence Hall, Philadelphia | Independence Hall
trevi | 1762 | Trevi Fountain, Rome | Trevi Fountain
brandenburg | 1791 | Brandenburg Gate, Berlin | Brandenburg Gate
whitehouse | 1800 | The White House opens | White House
arctriomphe | 1836 | Arc de Triomphe, Paris | Arc de Triomphe
bigben | 1859 | Big Ben | Big Ben
albert | 1871 | Royal Albert Hall, London | Royal Albert Hall
brooklyn | 1883 | Brooklyn Bridge | Brooklyn Bridge
washmonument | 1884 | Washington Monument | Washington Monument
liberty | 1886 | Statue of Liberty | Statue of Liberty
neuschwanstein | 1886 | Neuschwanstein Castle opens | Neuschwanstein Castle
eiffel | 1889 | Eiffel Tower | file:Tour Eiffel Wikimedia Commons.jpg
moulin | 1889 | Moulin Rouge, Paris | Moulin Rouge
forthbridge | 1890 | Forth Bridge, Scotland | Forth Bridge
frontenac | 1893 | Château Frontenac, Quebec | Château Frontenac
towerbridge | 1894 | Tower Bridge, London | Tower Bridge
biltmore | 1895 | Biltmore Estate opens | Biltmore Estate
flatiron | 1902 | Flatiron Building, New York | Flatiron Building
fenway | 1912 | Fenway Park, Boston | Fenway Park
grandcentral | 1913 | Grand Central Terminal | Grand Central Terminal
woolworth | 1913 | Woolworth Building, New York | file:The Woolworth Building in New York City LCCN2013650474.jpg
mermaidstatue | 1913 | The Little Mermaid statue, Copenhagen | The Little Mermaid (statue)
wrigley | 1914 | Wrigley Field, Chicago | Wrigley Field
panamacanal | 1914 | Panama Canal opens | file:Agua Clara Locks 09 2019 0822.jpg
sacrecoeur | 1914 | Sacré-Cœur, Paris | Sacré-Cœur, Paris
lincolnmem | 1922 | Lincoln Memorial | Lincoln Memorial
hollywood | 1923 | Hollywood Sign | Hollywood Sign
indiagate | 1924 | Gateway of India, Mumbai | Gateway of India
chrysler | 1930 | Chrysler Building, New York | file:Chrysler Building 1965 (cropped).tif
empire | 1931 | Empire State Building | Empire State Building
christ | 1931 | Christ the Redeemer, Rio | Christ the Redeemer (statue)
harbourbridge | 1932 | Sydney Harbour Bridge | Sydney Harbour Bridge
radiocity | 1932 | Radio City Music Hall | Radio City Music Hall
alcatraz | 1934 | Alcatraz becomes a federal prison | Alcatraz Federal Penitentiary
hoover | 1936 | Hoover Dam | Hoover Dam
baybridge | 1936 | San Francisco Bay Bridge | San Francisco–Oakland Bay Bridge
goldengate | 1937 | Golden Gate Bridge | Golden Gate Bridge
rushmore | 1941 | Mount Rushmore | Mount Rushmore
jeffersonmem | 1943 | Jefferson Memorial | Jefferson Memorial
pentagon | 1943 | The Pentagon | The Pentagon
disneyland | 1955 | Disneyland opens | Disneyland
mackinac | 1957 | Mackinac Bridge, Michigan | Mackinac Bridge
tokyotower | 1958 | Tokyo Tower | Tokyo Tower
atomium | 1958 | Atomium, Brussels | Atomium
vegassign | 1959 | Welcome to Las Vegas sign | Welcome to Fabulous Las Vegas sign
guggenheim | 1959 | Guggenheim Museum, New York | Solomon R. Guggenheim Museum
needle | 1962 | Space Needle | Space Needle
unisphere | 1964 | Unisphere, New York | Unisphere
verrazzano | 1964 | Verrazzano Bridge, New York | Verrazzano-Narrows Bridge
arch | 1965 | Gateway Arch | Gateway Arch
astrodome | 1965 | Astrodome, Houston | Astrodome
caesars | 1966 | Caesars Palace, Las Vegas | file:Caesars Palace and fountains, Las Vegas - April 2026.jpg
msg | 1968 | Madison Square Garden | Madison Square Garden
hancock | 1969 | John Hancock Center, Chicago | 875 North Michigan Avenue
magickingdom | 1971 | Disney World's Magic Kingdom opens | Magic Kingdom
transamerica | 1972 | Transamerica Pyramid, San Francisco | Transamerica Pyramid
sydney | 1973 | Sydney Opera House | Sydney Opera House
twintowers | 1973 | The Twin Towers open | World Trade Center (1973–2001)
willis | 1974 | Sears Tower, Chicago | Willis Tower
superdome | 1975 | Superdome, New Orleans | Caesars Superdome
cntower | 1976 | CN Tower, Toronto | file:CN Tower from Puente de Luz, Toronto, Ontario, 2025-08-25 01.jpg
pompidou | 1977 | Pompidou Centre, Paris | file:Pompidou center.jpg
epcot | 1982 | Epcot opens | Epcot
vietnamwall | 1982 | Vietnam Veterans Memorial | Vietnam Veterans Memorial
lotus | 1986 | Lotus Temple, Delhi | Lotus Temple
louvrepyramid | 1989 | Louvre Pyramid, Paris | Louvre Pyramid
bull | 1989 | Wall Street's Charging Bull | Charging Bull
mallamerica | 1992 | Mall of America | Mall of America
hassan | 1993 | Hassan II Mosque, Casablanca | Hassan II Mosque
luxor | 1993 | Luxor hotel, Las Vegas | Luxor Las Vegas
chunnel | 1994 | Channel Tunnel opens | Channel Tunnel
rockhall | 1995 | Rock & Roll Hall of Fame | Rock and Roll Hall of Fame
stratosphere | 1996 | Stratosphere Tower, Las Vegas | The Strat
bilbao | 1997 | Guggenheim Museum, Bilbao | Guggenheim Museum Bilbao
getty | 1997 | Getty Center, Los Angeles | file:2024 Getty Center 08.jpg
bellagio | 1998 | Bellagio, Las Vegas | file:Bellagio Fountains at night.jpg
burjalarab | 1999 | Burj Al Arab, Dubai | Burj Al Arab
londoneye | 2000 | London Eye | London Eye
disneyhall | 2003 | Walt Disney Concert Hall | Walt Disney Concert Hall
taipei101 | 2004 | Taipei 101 | file:101.portrait.altonthompson.jpg
millau | 2004 | Millau Viaduct, France | Millau Viaduct
bean | 2006 | "The Bean" in Chicago | Cloud Gate
birdsnest | 2008 | Bird's Nest stadium, Beijing | Beijing National Stadium
highline | 2009 | The High Line, New York | High Line
burj | 2010 | Burj Khalifa | file:Burj Khalifa (16260269606).jpg
marinabay | 2010 | Marina Bay Sands, Singapore | Marina Bay Sands
memorial911 | 2011 | 9/11 Memorial | National September 11 Memorial & Museum
shard | 2012 | The Shard, London | The Shard
skytree | 2012 | Tokyo Skytree | Tokyo Skytree
onewtc | 2014 | One World Trade Center | file:One World Trade Center, New York (33224081040).jpg
unity | 2018 | Statue of Unity, India | Statue of Unity
vessel | 2019 | The Vessel, New York | Vessel (structure)
sphere | 2023 | Sphere, Las Vegas | Sphere (venue)`,
  art: `
arnolfini | 1434 | The Arnolfini Portrait | Arnolfini Portrait
lastsupper | 1498 | The Last Supper | The Last Supper (Leonardo)
durerhare | 1502 | Young Hare | Young Hare
monalisa | 1503 | The Mona Lisa is begun | Mona Lisa
athens | 1511 | The School of Athens | The School of Athens
adam | 1512 | The Creation of Adam | The Creation of Adam
babel | 1563 | The Tower of Babel | The Tower of Babel (Bruegel)
nightwatch | 1642 | The Night Watch | The Night Watch
meninas | 1656 | Las Meninas | Las Meninas
pearl | 1665 | Girl with a Pearl Earring | Girl with a Pearl Earring
swing | 1767 | The Swing | The Swing (Fragonard)
blueboy | 1770 | The Blue Boy | The Blue Boy
marat | 1793 | The Death of Marat | The Death of Marat
napoleonalps | 1801 | Napoleon Crossing the Alps | file:Jacques-Louis David - Napoleon Crossing the Alps - Schloss Charlottenburg.jpg
thirdmay | 1814 | The Third of May 1808 | The Third of May 1808
wanderer | 1818 | Wanderer above the Sea of Fog | Wanderer above the Sea of Fog
raft | 1819 | The Raft of the Medusa | The Raft of the Medusa
wave | 1831 | The Great Wave | The Great Wave off Kanagawa
temeraire | 1839 | The Fighting Temeraire | The Fighting Temeraire
delaware | 1851 | Washington Crossing the Delaware | Washington Crossing the Delaware (1851 painting)
ophelia | 1852 | Ophelia | file:John Everett Millais - Ophelia - Google Art Project.jpg
gleaners | 1857 | The Gleaners | The Gleaners
whistler | 1871 | Whistler's Mother | Whistler's Mother
sunrise | 1872 | Impression, Sunrise | Impression, Sunrise
danceclass | 1874 | The Dance Class | The Dance Class (Degas, Metropolitan Museum of Art)
galette | 1876 | Dance at the Moulin de la Galette | Bal du moulin de la Galette
parisrain | 1877 | Paris Street; Rainy Day | Paris Street; Rainy Day
boatingparty | 1881 | Luncheon of the Boating Party | Luncheon of the Boating Party
foliesbar | 1882 | A Bar at the Folies-Bergère | A Bar at the Folies-Bergère
madamex | 1884 | Portrait of Madame X | Portrait of Madame X
grandejatte | 1886 | A Sunday on La Grande Jatte | A Sunday Afternoon on the Island of La Grande Jatte
cafeterrace | 1888 | Café Terrace at Night | Café Terrace at Night
sunflowers | 1888 | Van Gogh's Sunflowers | Sunflowers (Van Gogh series)
starry | 1889 | The Starry Night | The Starry Night
almond | 1890 | Almond Blossoms | Almond Blossoms
scream | 1893 | The Scream | The Scream
dogspoker | 1903 | Dogs Playing Poker | Dogs Playing Poker
kiss | 1908 | The Kiss | The Kiss (Klimt)
matissedance | 1910 | Dance by Matisse | Dance (Matisse)
unclesam | 1917 | "I Want You" Uncle Sam poster | Uncle Sam
fountain | 1917 | Fountain, the urinal | Fountain (Duchamp)
pipe | 1929 | "This is not a pipe" | The Treachery of Images
gothic | 1930 | American Gothic | American Gothic
mondrian | 1930 | Composition with Red, Blue and Yellow | file:Piet Mondriaan, 1930 - Mondrian Composition II in Red, Blue, and Yellow.jpg
clocks | 1931 | The Persistence of Memory | The Persistence of Memory
migrant | 1936 | Migrant Mother | Migrant Mother
guernica | 1937 | Guernica | Guernica (Picasso)
twofridas | 1939 | The Two Fridas | The Two Fridas
nighthawks | 1942 | Nighthawks | Nighthawks (Hopper)
freedomwant | 1943 | Freedom from Want | Freedom from Want
rosie | 1943 | "We Can Do It!" poster | We Can Do It!
boogie | 1943 | Broadway Boogie Woogie | Broadway Boogie Woogie
christina | 1948 | Christina's World | Christina's World
pollock | 1948 | Jackson Pollock's "drip" painting No. 5 | No. 5, 1948
soupcans | 1962 | Campbell's Soup Cans | Campbell's Soup Cans
marilyns | 1962 | Marilyn Diptych | Marilyn Diptych
whaam | 1963 | Whaam! | Whaam!
drowninggirl | 1963 | Drowning Girl | Drowning Girl
sonofman | 1964 | The Son of Man | The Son of Man
splash | 1967 | A Bigger Splash | A Bigger Splash
spiraljetty | 1970 | Spiral Jetty | Spiral Jetty
balloongirl | 2002 | Girl with Balloon | Girl with Balloon
hopeposter | 2008 | Obama "Hope" poster | Barack Obama "Hope" poster`,
  sport: `
olympics1 | 1896 | The first modern Olympics | file:Schuhmann lotta atene 1896.jpg
tour1 | 1903 | The first Tour de France | file:Maurice Garin Meurisse BNF Gallica.jpg
worldseries1 | 1903 | The first World Series | 1903 World Series
indy1 | 1911 | The first Indianapolis 500 | 1911 Indianapolis 500
winterg1 | 1924 | The first Winter Olympics | 1924 Winter Olympics
ruth60 | 1927 | Babe Ruth hits 60 home runs | Babe Ruth
worldcup1 | 1930 | The first World Cup | file:Uruguay goal v argentina 1930.jpg
masters1 | 1934 | The first Masters | file:The Masters.jpg
owens | 1936 | Jesse Owens wins in Berlin | Jesse Owens
seabiscuit | 1938 | Seabiscuit beats War Admiral | Seabiscuit
joelouis | 1938 | Joe Louis knocks out Schmeling | Joe Louis
gehrig | 1939 | Lou Gehrig's farewell speech | Lou Gehrig
dimaggio | 1941 | DiMaggio's 56-game hitting streak | Joe DiMaggio
tedwilliams | 1941 | Ted Williams bats .406 | Ted Williams
robinson | 1947 | Jackie Robinson's first season | Jackie Robinson
bannister | 1954 | The first four-minute mile | file:Roger Bannister 1953.jpg
mays | 1954 | Willie Mays makes "The Catch" | The Catch (baseball)
larsen | 1956 | Don Larsen's perfect World Series game | Don Larsen's perfect game
billrussell | 1957 | Bill Russell's first NBA title | Bill Russell
palmer | 1958 | Arnold Palmer's first Masters win | Arnold Palmer
daytona1 | 1959 | The first Daytona 500 | 1959 Daytona 500
wilma | 1960 | Wilma Rudolph wins three golds | Wilma Rudolph
maris | 1961 | Roger Maris hits 61 home runs | Roger Maris
wilt100 | 1962 | Wilt Chamberlain scores 100 | Wilt Chamberlain's 100-point game
liston | 1964 | Cassius Clay beats Sonny Liston | Sonny Liston
koufax | 1965 | Sandy Koufax's perfect game | Sandy Koufax
england66 | 1966 | England wins the World Cup | 1966 FIFA World Cup final
superbowl | 1967 | The first Super Bowl | file:Super Bowl I halftime rehearsal (1).jpg
switzer | 1967 | Kathrine Switzer runs Boston | file:Kathrine Switzer, Boston Marathon.jpg
salute68 | 1968 | The Olympic podium salute | 1968 Olympics Black Power salute
beamon | 1968 | Bob Beamon's giant long jump | file:Bob Beamon 1968.jpg
fosbury | 1968 | The Fosbury Flop wins gold | Dick Fosbury
namath | 1969 | Joe Namath guarantees a win | Joe Namath
mets69 | 1969 | The Miracle Mets win it all | file:Tom Seaver Mets.jpg
pele70 | 1970 | Pelé's third World Cup win | Pelé
orr | 1970 | Bobby Orr's flying goal | file:BobbyOrr1970.png
frazier | 1971 | Ali and Frazier's first fight | Fight of the Century
spitz | 1972 | Mark Spitz wins seven golds | file:Mark Spitz 1972.jpg
fischer | 1972 | Bobby Fischer wins the chess title | Bobby Fischer
secretariat | 1973 | Secretariat's Triple Crown | Secretariat (horse)
billiejean | 1973 | Billie Jean King's "Battle of the Sexes" | Battle of the Sexes (tennis)
rumble | 1974 | Ali beats Foreman | Muhammad Ali
aaron715 | 1974 | Hank Aaron passes Babe Ruth | Hank Aaron
thrilla | 1975 | Thrilla in Manila | file:Ali vs frazier elgrafico.jpg
ashe | 1975 | Arthur Ashe wins Wimbledon | Arthur Ashe
fisk | 1975 | Carlton Fisk waves it fair | Carlton Fisk
nadia | 1976 | Nadia's perfect 10 | file:Nadia Comăneci Montreal1976c.jpg
reggie | 1977 | Reggie Jackson's three-homer game | Reggie Jackson
espn | 1979 | ESPN goes on the air | file:ESPN wordmark.svg
miracle | 1980 | Miracle on Ice | Miracle on Ice
heiden | 1980 | Eric Heiden wins five golds | Eric Heiden
borg | 1980 | Björn Borg's fifth Wimbledon in a row | file:Björn Borg (1979) cropped.jpg
fernando | 1981 | Fernandomania | Fernando Valenzuela
catch49 | 1982 | Montana to Clark: "The Catch" | file:1986 Jeno's Pizza - 28 - Roger Craig (Joe Montana crop).jpg
retton | 1984 | Mary Lou Retton's perfect vault | file:Mary Lou Retton doing a beam routine.jpg
carllewis | 1984 | Carl Lewis wins four golds | file:Carl Lewis as a University of Houston athlete.jpg
rose | 1985 | Pete Rose breaks the hits record | Pete Rose
bears | 1986 | The '85 Bears win the Super Bowl | file:1986 Jeno's Pizza - 12 - Walter Payton.jpg
nicklaus | 1986 | Jack Nicklaus wins his last Masters | file:Jack Nicklaus en 1973.jpg
handofgod | 1986 | Maradona's "Hand of God" | Diego Maradona
tyson | 1986 | Mike Tyson becomes champion | file:Mike Tyson in 1987 cropped.jpg
flojo | 1988 | Flo-Jo's world records | Florence Griffith Joyner
gretzky | 1988 | Gretzky is traded to Los Angeles | file:Gretzky1988.png
lemond | 1989 | Greg LeMond wins the Tour by 8 seconds | file:GregLeMond.1989 Tour de France st 21.TT-crop (2).jpg
magic91 | 1991 | Magic Johnson's HIV announcement | file:Magic Johnson Steve Lipofsky.jpg
dreamteam | 1992 | The Dream Team | file:Dream Team at the 1992 Summer Olympics.JPEG
kerrigan | 1994 | Nancy Kerrigan wins silver | Nancy Kerrigan
wc94 | 1994 | The World Cup comes to America | file:Usa94mascot.png
ripken | 1995 | Cal Ripken Jr. breaks the streak record | file:Cal Ripken Jr. in 1993.jpg
jordan | 1996 | Jordan's fourth title | file:Michael Jordan - 1984 (1).jpg
tiger | 1997 | Tiger's first Masters | file:TigerWoods1997.jpg
homerchase | 1998 | McGwire and Sosa's home run race | 1998 Major League Baseball home run record chase
chastain | 1999 | Brandi Chastain wins the World Cup | file:Brandi Chastain.jpg
serena99 | 1999 | Serena's first major title | file:SWilliams-SYD-1.jpg
freeman | 2000 | Cathy Freeman's Sydney gold | file:Cathy Freeman 2000 olympics.jpg
brady1 | 2002 | Tom Brady's first Super Bowl win | file:Tom Brady 2011.JPG
redsox | 2004 | The Red Sox break the curse | file:World Series Trophy (48266104832).jpg
kobe81 | 2006 | Kobe Bryant scores 81 | file:Lipofsky Kobe (high quality).jpg
zidane | 2006 | Zidane's World Cup headbutt | file:Zinedine zidane wcf 2006-edit.jpg
shaunwhite | 2006 | Shaun White's first gold | file:Shaun White 27913015 (cropped).jpg
phelps8 | 2008 | Michael Phelps wins eight golds | file:Michael Phelps wins 8th gold medal.jpg
helmetcatch | 2008 | The Helmet Catch | Helmet Catch
bolt | 2009 | Bolt runs 9.58 | file:Usain Bolt smiling Berlin 2009.JPG
thedecision | 2010 | LeBron James takes his talents to Miami | file:LeBron James 2011-03-30.jpg
linsanity | 2012 | Linsanity | file:Jeremy Lin with the Knicks and reporters.jpg
pharoah | 2015 | American Pharoah's Triple Crown | American Pharoah
cubs | 2016 | The Cubs end their long wait | file:The Cubs celebrate after winning the 2016 World Series. (30709972906).jpg
leicester | 2016 | Leicester City's miracle title | 2015–16 Leicester City F.C. season
biles | 2016 | Simone Biles wins four golds | file:Simone Biles at the 2016 Olympics all-around gold medal podium (28262782114).jpg
comeback51 | 2017 | The Patriots' 28–3 comeback | file:Confetti after Super Bowl LI.jpg
osaka | 2018 | Naomi Osaka's first US Open | file:Naomi Osaka (42699829781) (cropped).jpg
rapinoe | 2019 | Megan Rapinoe's World Cup | file:Megan Rapinoe Crystal Dunn (47288621861).jpg
messi22 | 2022 | Messi wins the World Cup | Lionel Messi
clark | 2024 | Caitlin Clark's scoring record | Caitlin Clark
ohtani | 2024 | Ohtani's 50–50 season | Shohei Ohtani`,
  faces: `
davinci | 1452 | Leonardo da Vinci is born | Leonardo da Vinci
shakespeare | 1564 | William Shakespeare is born | William Shakespeare
franklin | 1706 | Benjamin Franklin is born | Benjamin Franklin
gwashington | 1732 | George Washington is born | George Washington
jeffersont | 1743 | Thomas Jefferson is born | Thomas Jefferson
mozart | 1756 | Mozart is born | Wolfgang Amadeus Mozart
napoleon | 1769 | Napoleon is born | Napoleon
beethoven | 1770 | Beethoven is born | Ludwig van Beethoven
lincoln | 1809 | Abraham Lincoln is born | Abraham Lincoln
dickens | 1812 | Charles Dickens is born | Charles Dickens
victoria | 1819 | Queen Victoria is born | Queen Victoria
twain | 1835 | Mark Twain is born | Mark Twain
edison | 1847 | Thomas Edison is born | Thomas Edison
vangogh | 1853 | Vincent van Gogh is born | Vincent van Gogh
freud | 1856 | Sigmund Freud is born | Sigmund Freud
tesla | 1856 | Nikola Tesla is born | Nikola Tesla
troosevelt | 1858 | Theodore Roosevelt is born | Theodore Roosevelt
henryford | 1863 | Henry Ford is born | Henry Ford
curie | 1867 | Marie Curie is born | Marie Curie
gandhi | 1869 | Mahatma Gandhi is born | Mahatma Gandhi
churchill | 1874 | Winston Churchill is born | Winston Churchill
houdini | 1874 | Harry Houdini is born | Harry Houdini
einstein | 1879 | Albert Einstein is born | Albert Einstein
helenkeller | 1880 | Helen Keller is born | Helen Keller
picasso | 1881 | Pablo Picasso is born | Pablo Picasso
fdr | 1882 | Franklin D. Roosevelt is born | Franklin D. Roosevelt
chanel | 1883 | Coco Chanel is born | Coco Chanel
chaplin | 1889 | Charlie Chaplin is born | Charlie Chaplin
hitchcock | 1899 | Alfred Hitchcock is born | Alfred Hitchcock
disney | 1901 | Walt Disney is born | Walt Disney
armstrongl | 1901 | Louis Armstrong is born | Louis Armstrong
seuss | 1904 | Dr. Seuss is born | Dr. Seuss
khepburn | 1907 | Katharine Hepburn is born | Katharine Hepburn
frida | 1907 | Frida Kahlo is born | Frida Kahlo
reagan | 1911 | Ronald Reagan is born | Ronald Reagan
lucilleball | 1911 | Lucille Ball is born | Lucille Ball
juliachild | 1912 | Julia Child is born | Julia Child
rosap | 1913 | Rosa Parks is born | Rosa Parks
nixon | 1913 | Richard Nixon is born | Richard Nixon
sinatra | 1915 | Frank Sinatra is born | Frank Sinatra
jfk | 1917 | John F. Kennedy is born | John F. Kennedy
mandela | 1918 | Nelson Mandela is born | Nelson Mandela
johnpaul | 1920 | Pope John Paul II is born | Pope John Paul II
bettywhite | 1922 | Betty White is born | Betty White
stanlee | 1922 | Stan Lee is born | Stan Lee
bush41 | 1924 | George H. W. Bush is born | George H. W. Bush
carter | 1924 | Jimmy Carter is born | Jimmy Carter
dickvandyke-faces | 1925 | Dick Van Dyke is born | Dick Van Dyke
queen | 1926 | Queen Elizabeth II is born | Elizabeth II
marilyn | 1926 | Marilyn Monroe is born | Marilyn Monroe
attenborough | 1926 | David Attenborough is born | David Attenborough
mrrogers | 1928 | Mr. Rogers is born | Fred Rogers
mlk | 1929 | Martin Luther King Jr. is born | Martin Luther King Jr.
audrey | 1929 | Audrey Hepburn is born | Audrey Hepburn
jackieo | 1929 | Jackie Kennedy is born | Jacqueline Kennedy Onassis
annefrank | 1929 | Anne Frank is born | Anne Frank
neil | 1930 | Neil Armstrong is born | Neil Armstrong
eastwood | 1930 | Clint Eastwood is born | Clint Eastwood
connery | 1930 | Sean Connery is born | Sean Connery
jamesdean | 1931 | James Dean is born | James Dean
rbg | 1933 | Ruth Bader Ginsburg is born | Ruth Bader Ginsburg
goodall | 1934 | Jane Goodall is born | Jane Goodall
elvis | 1935 | Elvis Presley is born | Elvis Presley
julieandrews | 1935 | Julie Andrews is born | Julie Andrews
popefrancis | 1936 | Pope Francis is born | Pope Francis
redford | 1936 | Robert Redford is born | Robert Redford
freemanm | 1937 | Morgan Freeman is born | Morgan Freeman
tinaturner | 1939 | Tina Turner is born | Tina Turner
lennon | 1940 | John Lennon is born | John Lennon
brucelee | 1940 | Bruce Lee is born | Bruce Lee
trebek | 1940 | Alex Trebek is born | Alex Trebek
mccartney | 1942 | Paul McCartney is born | Paul McCartney
aliborn | 1942 | Muhammad Ali is born | Muhammad Ali
hendrix | 1942 | Jimi Hendrix is born | Jimi Hendrix
aretha | 1942 | Aretha Franklin is born | Aretha Franklin
streisand | 1942 | Barbra Streisand is born | Barbra Streisand
harrisonford | 1942 | Harrison Ford is born | Harrison Ford
hawking | 1942 | Stephen Hawking is born | Stephen Hawking
jagger | 1943 | Mick Jagger is born | Mick Jagger
georgelucas | 1944 | George Lucas is born | George Lucas
marley | 1945 | Bob Marley is born | Bob Marley
dolly | 1946 | Dolly Parton is born | Dolly Parton
cher | 1946 | Cher is born | Cher
trump | 1946 | Donald Trump is born | Donald Trump
bush43 | 1946 | George W. Bush is born | George W. Bush
clintonb | 1946 | Bill Clinton is born | Bill Clinton
spielberg | 1946 | Steven Spielberg is born | Steven Spielberg
hillary | 1947 | Hillary Clinton is born | Hillary Clinton
eltonj | 1947 | Elton John is born | Elton John
stephenking | 1947 | Stephen King is born | Stephen King
arnold | 1947 | Arnold Schwarzenegger is born | Arnold Schwarzenegger
charles3 | 1948 | King Charles III is born | Charles III
stevienicks | 1948 | Stevie Nicks is born | Stevie Nicks
streep | 1949 | Meryl Streep is born | Meryl Streep
springsteen | 1949 | Bruce Springsteen is born | Bruce Springsteen
billmurray | 1950 | Bill Murray is born | Bill Murray
robinw | 1951 | Robin Williams is born | Robin Williams
oprah | 1954 | Oprah Winfrey is born | Oprah Winfrey
stevejobs | 1955 | Steve Jobs is born | Steve Jobs
billgates | 1955 | Bill Gates is born | Bill Gates
hanks | 1956 | Tom Hanks is born | Tom Hanks
madonna | 1958 | Madonna is born | Madonna
prince | 1958 | Prince is born | Prince (musician)
mjackson | 1958 | Michael Jackson is born | Michael Jackson
diana | 1961 | Princess Diana is born | Diana, Princess of Wales
obama | 1961 | Barack Obama is born | Barack Obama
eddiemurphy | 1961 | Eddie Murphy is born | Eddie Murphy
clooney | 1961 | George Clooney is born | George Clooney
cruise | 1962 | Tom Cruise is born | Tom Cruise
mjordan | 1963 | Michael Jordan is born | Michael Jordan
whitney | 1963 | Whitney Houston is born | Whitney Houston
bradpitt | 1963 | Brad Pitt is born | Brad Pitt
bullock | 1964 | Sandra Bullock is born | Sandra Bullock
keanu | 1964 | Keanu Reeves is born | Keanu Reeves
rowling | 1965 | J. K. Rowling is born | J. K. Rowling
juliaroberts | 1967 | Julia Roberts is born | Julia Roberts
cobain | 1967 | Kurt Cobain is born | Kurt Cobain
willsmith | 1968 | Will Smith is born | Will Smith
jlo | 1969 | Jennifer Lopez is born | Jennifer Lopez
aniston | 1969 | Jennifer Aniston is born | Jennifer Aniston
musk | 1971 | Elon Musk is born | Elon Musk
shaq | 1972 | Shaquille O'Neal is born | Shaquille O'Neal
therock | 1972 | Dwayne "The Rock" Johnson is born | Dwayne Johnson
dicaprio | 1974 | Leonardo DiCaprio is born | Leonardo DiCaprio
tigerw | 1975 | Tiger Woods is born | Tiger Woods
jolie | 1975 | Angelina Jolie is born | Angelina Jolie
reese | 1976 | Reese Witherspoon is born | Reese Witherspoon
kobeb | 1978 | Kobe Bryant is born | Kobe Bryant
beyonce | 1981 | Beyoncé is born | Beyoncé
britney | 1981 | Britney Spears is born | Britney Spears
serenab | 1981 | Serena Williams is born | Serena Williams
princewilliam | 1982 | Prince William is born | William, Prince of Wales
kate | 1982 | Kate Middleton is born | Catherine, Princess of Wales
princeharry | 1984 | Prince Harry is born | Prince Harry, Duke of Sussex
lebron | 1984 | LeBron James is born | LeBron James
gaga | 1986 | Lady Gaga is born | Lady Gaga
adele | 1988 | Adele is born | Adele
taylorswift | 1989 | Taylor Swift is born | Taylor Swift
bieber | 1994 | Justin Bieber is born | Justin Bieber
bilesb | 1997 | Simone Biles is born | Simone Biles
eilish | 2001 | Billie Eilish is born | Billie Eilish`,
};
