// The deck. Each line: id | year | label on the card | where the picture comes from
//   a plain name        -> lead picture of that Wikipedia article
//   file:Name.jpg      -> that exact file on Wikimedia Commons
//   food:barcode       -> front of the pack from Open Food Facts (food cards show packaging, not food)
//   tv:Show name        -> poster from TVmaze (or tv:#431 for one exact show)
//   album:Title/Artist  -> front cover from MusicBrainz + Cover Art Archive
// After a change here, run:  npm run cards
export const BUCKETS = [
  { id: 'stuff', name: 'Stuff we bought', cats: ['cars', 'toys', 'gadgets', 'candy', 'snacks', 'drinks'] },
  { id: 'fun', name: 'Entertainment', cats: ['films', 'tv', 'albums', 'songs', 'games'] },
  { id: 'places', name: 'History and places', cats: ['events', 'landmarks', 'art'] },
  { id: 'people', name: 'People', cats: ['sport', 'faces'] },
];
export const CATS = {
  cars: 'Cars', toys: 'Toys', gadgets: 'Gadgets', candy: 'Candy', snacks: 'Snacks', drinks: 'Drinks', films: 'Movies', tv: 'TV shows',
  albums: 'Albums', songs: 'Songs', games: 'Video games', events: 'Big events', landmarks: 'Landmarks', art: 'Art',
  sport: 'Sports', faces: 'Famous births',
};
// Designed artwork is never cropped: the shape is part of the picture.
export const NEVER_CROP = ['films', 'tv', 'albums', 'songs', 'games', 'art'];

// Packaging loves to print its founding year. These patches are smoothed over so the picture
// doesn't give the answer away: [left, top, right, bottom] as fractions, then brush size.
export const HIDE = {
  drpepper: [[.578, .445, .67, .503, 27], [.66, .422, .745, .48, 27]],
  awroot: [[.19, .28, .275, .47, 15], [.415, .28, .51, .47, 15]],
  hershey: [[.103, .24, .1365, .425, 21]],
  gummybear: [[.54, .395, .715, .49, 27]],
  cinderella: [[.036, .034, .185, .134, 81]],
  drumstick: [[.60, .222, .75, .275, 23], [.73, .238, .87, .318, 23]],
  life: [[.19, .197, .43, .24, 13]],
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
goodplenty | 1893 | Good & Plenty | food:0010700608208
juicyfruit | 1893 | Juicy Fruit gum | food:0022000115737
hershey | 1900 | Hershey bar | file:2020-07-22 10 32 43 A wrapped Hershey's Milk Chocolate bar in the Dulles section of Sterling, Loudoun County, Virginia.jpg
tootsie | 1907 | Tootsie Roll | food:0071720007112
hersheykiss | 1907 | Hershey's Kisses | food:0768395495503
toblerone | 1908 | Toblerone | food:7614500034033
lifesavers | 1912 | Life Savers | food:0022000013378
doublemint | 1914 | Doublemint gum | food:02266600
mounds | 1920 | Mounds | food:0003400000031
ohhenry | 1920 | Oh Henry! | food:0028000089092
gummybear | 1922 | Haribo gummy bears | food:0501203595244
butterfinger | 1923 | Butterfinger | food:0009990010087
dumdums | 1924 | Dum-Dums | food:0030800184006
mrgoodbar | 1925 | Mr. Goodbar | food:0034000193417
charleston | 1925 | Charleston Chew | food:0071720531082
raisinets | 1927 | Raisinets | food:0099900711154
pez | 1927 | Pez | food:0073621000452
reeses | 1928 | Reese's Peanut Butter Cups | food:0077567201744
milkduds | 1928 | Milk Duds | food:0010700021526
dubblebubble | 1928 | Dubble Bubble | food:0059642364032
heath | 1928 | Heath bar | food:0001070006080
twizzlers | 1929 | Twizzlers | food:0003400053104
snickers | 1930 | Snickers | food:0040000524311
tootsiepop | 1931 | Tootsie Pops | food:0071720077450
musketeers | 1932 | 3 Musketeers | food:0004000042208
payday | 1932 | PayDay | food:0010700808769
mentos | 1932 | Mentos | food:4800214061271
kitkat | 1935 | Kit Kat | food:0034000002290
fifthavenue | 1936 | 5th Avenue bar | food:03428807
rolo | 1937 | Rolo | food:0034000379248
crunch | 1938 | Nestlé Crunch | food:0099900722181
yorkpattie | 1940 | York Peppermint Pattie | food:0003400000330
mikeike | 1940 | Mike and Ike | food:0070970471254
mms | 1941 | M&M's | food:0004000000031
dots | 1945 | Dots | food:0071720850008
almondjoy | 1946 | Almond Joy | food:0003400000320
bazooka | 1947 | Bazooka bubble gum | food:0041116206016
juniormints | 1949 | Junior Mints | food:0071720539446
whoppers | 1949 | Whoppers | food:0010700023858
smarties | 1949 | Smarties | food:0011206003764
jollyrancher | 1949 | Jolly Ranchers | food:0010700156808
hottamales | 1950 | Hot Tamales | food:0070970449949
peeps | 1953 | Peeps | food:0070970000041
nowlater | 1962 | Now and Later | food:0041420528910
lemonhead | 1962 | Lemonhead | food:0041420031892
sweetarts | 1963 | SweeTarts | food:0079200244538
twix | 1967 | Twix | food:0004000000435
tictac | 1969 | Tic Tac | food:0009800007639
kindersurprise | 1974 | Kinder Surprise | food:06202644
jellybelly | 1976 | Jelly Belly jelly beans | food:0071567980098
bubblicious | 1977 | Bubblicious | food:0012546915199
reesespieces | 1978 | Reese's Pieces | food:0096619255696
whatchamacallit | 1978 | Whatchamacallit | food:0034000297078
skittles | 1979 | Skittles reach America | food:0022000279705
hubbabubba | 1979 | Hubba Bubba | food:0064900429668
bigleaguechew | 1980 | Big League Chew | food:0042897661605
skor | 1981 | Skor | food:0056600782488
sourpatch | 1985 | Sour Patch Kids | food:0057700215067
airheads | 1985 | Airheads | food:0007339000407
bubbletape | 1988 | Bubble Tape | food:0022000016935
warheads | 1993 | Warheads reach America | food:0032134215319
take5 | 2004 | Take 5 | food:0003400000386`,
  snacks: `
fignewtons | 1891 | Fig Newtons | food:0044999046526
crackerjack | 1896 | Cracker Jack | food:0028400099714
jello | 1897 | Jell-O | food:0043000201350
grapenuts | 1897 | Grape-Nuts | food:0884912004710
animalcrackers | 1902 | Barnum's Animals | food:0044000007461
triscuit | 1903 | Triscuit | food:71395265
cornflakes | 1906 | Kellogg's Corn Flakes | food:5053827184687
planters | 1906 | Planters peanuts | food:0029000015449
oreo | 1912 | Oreo | food:0044000033279
cupcakes | 1919 | Hostess CupCakes | food:0008810911485
cheezit | 1921 | Cheez-It | food:0024100226429
klondike | 1922 | Klondike bar | food:0075856024159
wheaties | 1924 | Wheaties | food:0016000275652
drumstick | 1928 | Drumstick | food:0072554000225
ricekrispies | 1928 | Rice Krispies | food:0038000291210
slimjim | 1929 | Slim Jim | food:0026200144412
twinkie | 1930 | Twinkie | food:0888109000110
fritos | 1932 | Fritos | food:0028400327305
skippy | 1932 | Skippy peanut butter | food:08242507
ritz | 1934 | Ritz Crackers | food:0044000031121
spam | 1937 | Spam | food:0037600349536
kix | 1937 | Kix | food:0016000625709
cheerios | 1941 | Cheerios | food:0016000125414
wheatthins | 1947 | Wheat Thins | food:0066721002600
cheetos | 1948 | Cheetos | food:0028400314091
eggo | 1953 | Eggo waffles | food:0038000766060
trix | 1954 | Trix | food:0016000161979
cocoapuffs | 1956 | Cocoa Puffs | food:0016000151543
life | 1961 | Life cereal | food:0030000316009
goldfish | 1962 | Goldfish crackers reach America | food:0014100073352
chipsahoy | 1963 | Chips Ahoy! | food:0044000007522
froot | 1963 | Froot Loops | food:0038000219740
capncrunch | 1963 | Cap'n Crunch | food:0030000573303
poptarts | 1964 | Pop-Tarts | food:0038000223006
nutella | 1964 | Nutella | food:8000500082379
doritos | 1964 | Doritos | food:0028400517799
luckycharms | 1964 | Lucky Charms | food:0016000275348
bugles | 1966 | Bugles | food:0016000283701
dingdongs | 1967 | Ding Dongs | food:0888109111977
pringles | 1968 | Pringles | file:Pizza Pringles.jpg
funyuns | 1969 | Funyuns | food:0028400351393
nutterbutter | 1969 | Nutter Butter | food:0044000041083
topramen | 1970 | Top Ramen | food:0070662055038
cupnoodles | 1971 | Cup Noodles | food:0070662038031
countchocula | 1971 | Count Chocula | food:0016000151536
benjerry | 1978 | Ben & Jerry's | food:0076840108008
honeynut | 1979 | Honey Nut Cheerios | food:0016000169685
hotpockets | 1983 | Hot Pockets | food:0043695796100
toastcrunch | 1984 | Cinnamon Toast Crunch | food:00169133
toasterstrudel | 1985 | Toaster Strudel | food:0018000426980
smartfood | 1985 | Smartfood popcorn | food:0028400020008
piratesbooty | 1987 | Pirate's Booty | food:0015665601325
lunchables | 1988 | Lunchables go nationwide | food:0044700360019
teddygrahams | 1988 | Teddy Grahams | food:0044000045579
dippindots | 1988 | Dippin' Dots | food:0073321051174
dunkaroos | 1990 | Dunkaroos | food:0016000129283
gushers | 1991 | Fruit Gushers | food:0065633225558
clifbar | 1992 | Clif Bar | food:0722252660046
digiorno | 1995 | DiGiorno pizza | food:0071921744007
takis | 1999 | Takis | food:0608866242482
kindbar | 2004 | Kind bars | food:0602652431142
chobani | 2007 | Chobani yogurt | food:0000103783001`,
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
