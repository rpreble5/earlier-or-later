// The deck. Each line: id | year | label on the card | where the picture comes from
//   a plain name        -> lead picture of that Wikipedia article
//   file:Name.jpg      -> that exact file on Wikimedia Commons
//   food:barcode       -> front of the pack from Open Food Facts (food cards show packaging, not food)
//   tv:Show name        -> poster from TVmaze
//   album:Title/Artist  -> front cover from MusicBrainz + Cover Art Archive
// After a change here, run:  npm run cards
export const BUCKETS = [
  { id: 'stuff', name: 'Stuff we bought', cats: ['cars', 'toys', 'gadgets', 'candy', 'snacks', 'drinks'] },
  { id: 'fun', name: 'Entertainment', cats: ['films', 'tv', 'albums', 'games'] },
  { id: 'places', name: 'History and places', cats: ['events', 'landmarks', 'art'] },
  { id: 'people', name: 'People', cats: ['sport', 'faces'] },
];
export const CATS = {
  cars: 'Cars', toys: 'Toys', gadgets: 'Gadgets', candy: 'Candy', snacks: 'Snacks', drinks: 'Drinks', films: 'Movies', tv: 'TV shows',
  albums: 'Albums', games: 'Video games', events: 'Big events', landmarks: 'Landmarks', art: 'Art',
  sport: 'Sports', faces: 'Famous births',
};
// Designed artwork is never cropped: the shape is part of the picture.
export const NEVER_CROP = ['films', 'tv', 'albums', 'games', 'art'];

// Packaging loves to print its founding year. These patches are smoothed over so the picture
// doesn't give the answer away: [left, top, right, bottom] as fractions, then brush size.
export const HIDE = {
  drpepper: [[.578, .445, .67, .503, 27], [.66, .422, .745, .48, 27]],
  awroot: [[.19, .28, .275, .47, 15], [.415, .28, .51, .47, 15]],
  hershey: [[.103, .24, .1365, .425, 21]],
  gummybear: [[.54, .395, .715, .49, 27]],
  cornflakes: [[.10, .495, .44, .57, 19]],
};
// Pale boxes that the white-background check would mistake for empty space.
export const AS_IS = ['cornflakes', 'twinkie', 'crystalpepsi'];
// Things that look best cut out and stood on a tinted tile.
export const OBJECTS = ['toys', 'gadgets', 'candy', 'snacks', 'drinks'];

export const DECK = {
  cars: `
model-t | 1908 | Ford Model T | Ford Model T
beetle | 1938 | Volkswagen Beetle | Volkswagen Beetle
corvette | 1953 | Chevrolet Corvette | Chevrolet Corvette (C1)
mini | 1959 | The Mini | Mini
mustang | 1964 | Ford Mustang | Ford Mustang (first generation)
delorean | 1981 | DeLorean | DMC DeLorean
miata | 1989 | Mazda Miata | Mazda MX-5 (NA)
prius | 1997 | Toyota Prius | Toyota Prius (XW10)
model-s | 2012 | Tesla Model S | Tesla Model S`,
  toys: `
monopoly | 1935 | Monopoly | Monopoly (game)
slinky | 1945 | Slinky | Slinky
potato-head | 1952 | Mr. Potato Head | Mr. Potato Head
lego | 1958 | The Lego brick | file:Lego bricks.jpg
barbie | 1959 | Barbie | Barbie
etch | 1960 | Etch A Sketch | Etch A Sketch
rubik | 1980 | Rubik's Cube goes worldwide | Rubik's Cube
tamagotchi | 1996 | Tamagotchi | Tamagotchi
furby | 1998 | Furby | file:1998 Furby yayyyy.jpg`,
  gadgets: `
brownie | 1900 | Kodak Brownie camera | Brownie (camera)
sx70 | 1972 | Polaroid SX-70 | Polaroid SX-70
walkman | 1979 | Sony Walkman | file:Original Sony Walkman TPS-L2.JPG
c64 | 1982 | Commodore 64 | Commodore 64
gameboy | 1989 | Game Boy | Game Boy
nokia | 2000 | Nokia 3310 | file:Nokia 3310 blue.jpg
ipod | 2001 | iPod | file:IPod 1G.jpg
iphone | 2007 | The first iPhone | IPhone (1st generation)
ipad | 2010 | The first iPad | IPad (1st generation)`,
  candy: `
hershey | 1900 | Hershey bar | file:2020-07-22 10 32 43 A wrapped Hershey's Milk Chocolate bar in the Dulles section of Sterling, Loudoun County, Virginia.jpg
tootsie | 1907 | Tootsie Roll | food:0071720007112
toblerone | 1908 | Toblerone | food:7614500034033
lifesavers | 1912 | Life Savers | food:0022000013378
gummybear | 1922 | Haribo gummy bears | food:0501203595244
butterfinger | 1923 | Butterfinger | food:0009990010087
reeses | 1928 | Reese's Peanut Butter Cups | food:0077567201744
snickers | 1930 | Snickers | food:0040000524311
musketeers | 1932 | 3 Musketeers | food:0004000042208
kitkat | 1935 | Kit Kat | food:0034000002290
mms | 1941 | M&M's | food:0004000000031
peeps | 1953 | Peeps | food:0070970000041
twix | 1967 | Twix | food:0004000000435
tictac | 1969 | Tic Tac | food:0009800007639
jellybelly | 1976 | Jelly Belly jelly beans | food:0071567980098
skittles | 1979 | Skittles reach America | food:0022000279705
sourpatch | 1985 | Sour Patch Kids | food:0057700215067`,
  snacks: `
crackerjack | 1896 | Cracker Jack | food:0028400099714
jello | 1897 | Jell-O | food:0043000201350
triscuit | 1903 | Triscuit | food:71395265
cornflakes | 1906 | Kellogg's Corn Flakes | food:5053827184687
oreo | 1912 | Oreo | food:0044000033279
cheezit | 1921 | Cheez-It | food:0024100226429
twinkie | 1930 | Twinkie | food:0888109000110
fritos | 1932 | Fritos | food:0028400327305
ritz | 1934 | Ritz Crackers | food:0044000031121
spam | 1937 | Spam | food:0037600349536
cheerios | 1941 | Cheerios | food:0016000125414
cheetos | 1948 | Cheetos | food:0028400314091
goldfish | 1962 | Goldfish crackers reach America | food:0014100073352
chipsahoy | 1963 | Chips Ahoy! | food:0044000007522
poptarts | 1964 | Pop-Tarts | food:0038000223006
nutella | 1964 | Nutella | food:8000500082379
doritos | 1964 | Doritos | food:0028400517799
pringles | 1968 | Pringles | file:Pizza Pringles.jpg
cupnoodles | 1971 | Cup Noodles | food:0070662038031
benjerry | 1978 | Ben & Jerry's | food:0076840108008
hotpockets | 1983 | Hot Pockets | food:0043695796100
lunchables | 1988 | Lunchables go nationwide | food:0044700360019`,
  drinks: `
drpepper | 1885 | Dr Pepper | file:Dr Pepper Dose 2024.jpg
coke | 1886 | Coca-Cola | Coca-Cola
pepsi | 1898 | Pepsi-Cola gets its name | file:Pepsi 355 ml, 591 ml, and 710 ml, Canada (obverse), 2026-03-05.jpg
awroot | 1919 | A&W Root Beer | file:A&W Root Beer (14152516125).jpg
koolaid | 1927 | Kool-Aid | food:0043000082201
fanta | 1940 | Fanta | food:8847100560094
tang | 1959 | Tang goes on sale | food:0043000059050
sprite | 1961 | Sprite arrives in America | food:0049000050158
tab | 1963 | Tab | file:Tab can.png
gatorade | 1965 | Gatorade | file:GSeries.jpg
caprisun | 1969 | Capri Sun | food:4000177012529
snapple | 1972 | Snapple | food:0076183323748
dietcoke | 1982 | Diet Coke | file:Diet Coke Products.JPG
redbull | 1987 | Red Bull | file:Red Bull energy drinks.jpg
crystalpepsi | 1992 | Crystal Pepsi | food:01266805
frappuccino | 1995 | Starbucks Frappuccino | food:01218002
monster | 2002 | Monster Energy | food:4265178570816`,
  films: `
oz | 1939 | The Wizard of Oz | The Wizard of Oz
casablanca | 1942 | Casablanca | Casablanca (film)
psycho | 1960 | Psycho | Psycho (1960 film)
godfather | 1972 | The Godfather | The Godfather
jaws | 1975 | Jaws | Jaws (film)
starwars | 1977 | Star Wars | Star Wars (film)
et | 1982 | E.T. | E.T. the Extra-Terrestrial
bttf | 1985 | Back to the Future | Back to the Future
jurassic | 1993 | Jurassic Park | Jurassic Park (film)
toystory | 1995 | Toy Story | Toy Story
titanic-film | 1997 | Titanic | Titanic (1997 film)
matrix | 1999 | The Matrix | The Matrix
avatar | 2009 | Avatar | Avatar (2009 film)`,
  tv: `
lucy | 1951 | I Love Lucy, season one | tv:I Love Lucy
startrek | 1966 | Star Trek, season one | tv:Star Trek
mash | 1972 | M*A*S*H, season one | tv:M*A*S*H
cheers | 1982 | Cheers, season one | tv:Cheers
simpsons | 1989 | The Simpsons, season one | tv:The Simpsons
friends | 1994 | Friends, season one | tv:Friends
sopranos | 1999 | The Sopranos, season one | tv:The Sopranos
lost | 2004 | Lost, season one | tv:Lost
breakingbad | 2008 | Breaking Bad, season one | tv:Breaking Bad
got | 2011 | Game of Thrones, season one | tv:Game of Thrones
stranger | 2016 | Stranger Things, season one | tv:Stranger Things`,
  albums: `
petsounds | 1966 | Pet Sounds | album:Pet Sounds/The Beach Boys
abbeyroad | 1969 | Abbey Road | album:Abbey Road/The Beatles
darkside | 1973 | The Dark Side of the Moon | album:The Dark Side of the Moon/Pink Floyd
hotelcal | 1976 | Hotel California | album:Hotel California/Eagles
rumours | 1977 | Rumours | album:Rumours/Fleetwood Mac
thriller | 1982 | Thriller | album:Thriller/Michael Jackson
bornusa | 1984 | Born in the U.S.A. | album:Born in the U.S.A./Bruce Springsteen
nevermind | 1991 | Nevermind | album:Nevermind/Nirvana
jagged | 1995 | Jagged Little Pill | album:Jagged Little Pill/Alanis Morissette
backtoblack | 2006 | Back to Black | album:Back to Black/Amy Winehouse
adele21 | 2011 | 21 by Adele | album:21/Adele`,
  games: `
pong | 1972 | Pong | Pong
invaders | 1978 | Space Invaders | Space Invaders
pacman | 1980 | Pac-Man | Pac-Man
mario | 1985 | Super Mario Bros. | Super Mario Bros.
sonic | 1991 | Sonic the Hedgehog | Sonic the Hedgehog (1991 video game)
doom | 1993 | Doom | Doom (1993 video game)
goldeneye | 1997 | GoldenEye 007 | GoldenEye 007 (1997 video game)
sims | 2000 | The Sims | The Sims (video game)
wiisports | 2006 | Wii Sports | Wii Sports
angrybirds | 2009 | Angry Birds | Angry Birds (video game)`,
  events: `
wright | 1903 | The Wright brothers fly | Wright Flyer
titanic | 1912 | The Titanic sinks | Sinking of the Titanic
hindenburg | 1937 | The Hindenburg disaster | Hindenburg disaster
dday | 1944 | D-Day landings | Normandy landings
washington | 1963 | March on Washington | March on Washington for Jobs and Freedom
moon | 1969 | First Moon landing | Apollo 11
woodstock | 1969 | Woodstock | Woodstock
sthelens | 1980 | Mount St. Helens erupts | 1980 eruption of Mount St. Helens
berlin | 1989 | The Berlin Wall falls | Fall of the Berlin Wall
hubble | 1990 | Hubble telescope launches | Hubble Space Telescope`,
  landmarks: `
bigben | 1859 | Big Ben | Big Ben
brooklyn | 1883 | Brooklyn Bridge | Brooklyn Bridge
liberty | 1886 | Statue of Liberty | Statue of Liberty
eiffel | 1889 | Eiffel Tower | file:Tour Eiffel Wikimedia Commons.jpg
empire | 1931 | Empire State Building | Empire State Building
goldengate | 1937 | Golden Gate Bridge | Golden Gate Bridge
needle | 1962 | Space Needle | Space Needle
arch | 1965 | Gateway Arch | Gateway Arch
sydney | 1973 | Sydney Opera House | Sydney Opera House
burj | 2010 | Burj Khalifa | file:Burj Khalifa (16260269606).jpg`,
  art: `
pearl | 1665 | Girl with a Pearl Earring | Girl with a Pearl Earring
wave | 1831 | The Great Wave | The Great Wave off Kanagawa
whistler | 1871 | Whistler's Mother | Whistler's Mother
starry | 1889 | The Starry Night | The Starry Night
scream | 1893 | The Scream | The Scream
kiss | 1908 | The Kiss | The Kiss (Klimt)
gothic | 1930 | American Gothic | American Gothic
guernica | 1937 | Guernica | Guernica (Picasso)
nighthawks | 1942 | Nighthawks | Nighthawks (Hopper)`,
  sport: `
owens | 1936 | Jesse Owens wins in Berlin | Jesse Owens
robinson | 1947 | Jackie Robinson's first season | Jackie Robinson
superbowl | 1967 | The first Super Bowl | file:Super Bowl I halftime rehearsal (1).jpg
secretariat | 1973 | Secretariat's Triple Crown | Secretariat (horse)
rumble | 1974 | Ali beats Foreman | Muhammad Ali
nadia | 1976 | Nadia's perfect 10 | file:Nadia Comăneci Montreal1976c.jpg
miracle | 1980 | Miracle on Ice | Miracle on Ice
jordan | 1996 | Jordan's fourth title | file:Michael Jordan - 1984 (1).jpg
tiger | 1997 | Tiger's first Masters | file:TigerWoods1997.jpg
bolt | 2009 | Bolt runs 9.58 | file:Usain Bolt smiling Berlin 2009.JPG`,
  faces: `
einstein | 1879 | Albert Einstein is born | Albert Einstein
chaplin | 1889 | Charlie Chaplin is born | Charlie Chaplin
disney | 1901 | Walt Disney is born | Walt Disney
bettywhite | 1922 | Betty White is born | Betty White
queen | 1926 | Queen Elizabeth II is born | Elizabeth II
mlk | 1929 | Martin Luther King Jr. is born | Martin Luther King Jr.
elvis | 1935 | Elvis Presley is born | Elvis Presley
mccartney | 1942 | Paul McCartney is born | Paul McCartney
dolly | 1946 | Dolly Parton is born | Dolly Parton
oprah | 1954 | Oprah Winfrey is born | Oprah Winfrey
diana | 1961 | Princess Diana is born | Diana, Princess of Wales`,
};
