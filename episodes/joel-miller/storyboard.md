# Storyboard: joel-miller (v1)

Times are estimates from word counts (no voice yet). They will be re-timed to the real voice with Whisper.

## Audit against the reference

| Measure | Ours | Reference |
|---|---|---|
| Shots | 178 | 245 (14:16) |
| Cuts per minute | 16.6 | 17.1 |
| Median shot | 3.48 s | 2.93 s |
| p10 / p90 shot | 1.46 / 6.11 s | 1.81 / 5.71 s |
| Shortest / longest | 0.95 / 11.51 s | 0.27 / 24.2 s |
| Shots over 8 s / under 1 s | 4 / 6 | 11 / 5 |
| Sentences that start a new shot | 55% | ~60 % |
| Locations | 54 | - |
| Inserts (object close-ups) | 32 | - |
| Flashes / dips / chapter breaks | 16 / 9 / 10 | 14 / 3 / 10 |

- [x] cuts per minute 14-20
- [x] median shot 2.5-3.5 s
- [x] at least 3 shots over 8 s (or fine for a 10-min edit: >= 1)
- [x] at least 5 shots under 1 s
- [x] no shot over 15 s
- [x] every sentence covered once

## Per chapter

| Chapter | Shots | Length | Cuts/min | Anchor location | Locations |
|---|---|---|---|---|---|
| HOOK | 3 | 18.4 s | 9.8 | hook-overpass ×1 | 3 |
| PROLOGUE · Austin | 13 | 44.1 s | 17.7 | miller-house ×3 | 8 |
| CHAPTER I · Your Birthday | 21 | 77.5 s | 16.3 | miller-house ×7 | 8 |
| CHAPTER II · Twenty Years | 15 | 53.6 s | 16.8 | hideout ×6 | 6 |
| CHAPTER III · Cargo | 18 | 60.9 s | 17.7 | capitol ×5 | 6 |
| CHAPTER IV · The Road | 16 | 53.4 s | 18 | lincoln-town ×5 | 5 |
| CHAPTER V · Brothers | 14 | 46.2 s | 18.2 | jackson-dam ×5 | 4 |
| CHAPTER VI · Winter | 17 | 58.9 s | 17.3 | university ×5 | 6 |
| CHAPTER VII · Giraffes | 8 | 40.6 s | 11.8 | salt-lake ×4 | 3 |
| CHAPTER VIII · The Hospital | 23 | 71.2 s | 19.4 | operating-room ×5 | 9 |
| CHAPTER IX · Jackson | 26 | 89.9 s | 17.4 | lodge ×6 | 9 |
| OUTRO | 4 | 25.9 s | 9.3 | studio ×2 | 3 |

## HOOK

| # | Time | Line(s) | Shot | On screen | Text / props | Camera | Out |
|---|---|---|---|---|---|---|---|
| 1 | 0:00.0 (4.2 s) | If you were born as Joel Miller, you'd lose your daughter on your birthday. | WIDE · hook-overpass | Joel 2033 back to camera on a broken overpass, ruined city at sunset | - | slow push in | cut |
| 2 | 0:04.2 (6.5 s) | Then spend twenty years smuggling guns behind military walls. Then cross America with a girl who might save the human race. | INSERT · route-map | Joel's hand drags a finger west across an old paper map | BOSTON · SALT LAKE CITY, red route line draws on "cross America" | drift right | cut |
| 3 | 0:10.8 (7.6 s) | And what finally kills you? Not the infected. One choice you made for her. | WIDE · hospital-corridor | silhouette of Joel carrying Ellie towards camera, red exit light; then a step in to his face as he looks up | - | slow push, step in on "One choice" | flash |

## PROLOGUE · Austin

| # | Time | Line(s) | Shot | On screen | Text / props | Camera | Out |
|---|---|---|---|---|---|---|---|
| 4 | 0:18.4 (5.7 s) | But first, you're just a kid in Austin, Texas. No gun. No beard. No scars. | WIDE · austin-street | kid Joel on a sunny suburban sidewalk; then three step zooms on "No gun / No beard / No scars" ending on his eyes | tag AUSTIN, TEXAS · 1991 | step zoom x3 | cut |
| 5 | 0:24.1 (4.3 s) | The games never show your childhood. So here's what we can piece together. | INSERT · photo-album | old photo album, empty photo slots marked "?" | album page | push in | cut |
| 6 | 0:28.4 (5.2 s) | You grow up with a little brother. His name is Tommy. He follows you everywhere. | WIDE · austin-street | kid Joel walks; kid Tommy runs in behind and copies his walk | label TOMMY | track right (street scrolls) | cut |
| 7 | 0:33.6 (1.9 s) | Into fights. Into trouble. | WIDE · austin-yard | the boys push back a bigger kid; then a baseball smashes a window and they run | broken window | hold, whip on "trouble" | whip |
| 8 | 0:35.5 (1.5 s) | Later, into much worse. | WIDE · austin-yard | the boys' shadows on a wall grow into two grown men's shadows | - | slow push | cut |
| 9 | 0:37.0 (5.4 s) | You're still young when you become a dad. Barely twenty. A daughter. Sarah. | MEDIUM · hospital-ward-2001 | young Joel holds a newborn; then the baby's hand grabs his finger | tag 2001 · AGE 20, label SARAH | slow push | cut |
| 10 | 0:42.4 (2.0 s) | Her mother isn't in the picture. | INSERT · miller-house | framed photo: Joel and baby, the other side of the photo torn away | photo frame | push in | cut |
| 11 | 0:44.4 (4.2 s) | So it's just the two of you, in a small house in the suburbs. | WIDE · miller-house-ext | small suburban house; Joel and little Sarah on the porch steps | tag AUSTIN · 2006 | drift left | cut |
| 12 | 0:48.7 (3.1 s) | You work construction. Long days. Small money. | WIDE · construction-site | Joel on scaffolding in a hard hat; the sun races across the sky; a pay stub slides into the corner | PAY $412.60 | pan right | cut |
| 13 | 0:51.8 (0.9 s) | Late nights. | WIDE · miller-house-ext | Joel's truck pulls in under the street light, night | clock 11:40 PM | hold | cut |
| 14 | 0:52.7 (1.2 s) | You miss games. | WIDE · soccer-field | kids' soccer game, one empty seat on the bleachers | DAD sign on the empty seat | drift right | cut |
| 15 | 0:53.9 (1.2 s) | You miss dinners. | INSERT · miller-house | plate under foil on the counter | note: DINNER'S IN THE FRIDGE ♥ S | push in | cut |
| 16 | 0:55.1 (7.4 s) | Sarah notices. She always notices. But she never stops waiting up for you. | WIDE · miller-house | Sarah at the window looking out; then asleep on the couch as headlights sweep the room | - | slow push | CHAPTER |

## CHAPTER I · Your Birthday

| # | Time | Line(s) | Shot | On screen | Text / props | Camera | Out |
|---|---|---|---|---|---|---|---|
| 17 | 1:02.5 (2.1 s) | September, 2013. You turn thirty-two. | INSERT · miller-house | kitchen calendar, then tilt down to a cupcake with a candle | SEPTEMBER 2013, 26 circled "DAD'S BIRTHDAY", candle "32" | tilt down | cut |
| 18 | 1:04.6 (4.0 s) | You come home late, again. Sarah is half asleep on the couch. | WIDE · miller-house | Joel 2013 comes in the front door; Sarah half asleep on the couch, TV glow (ANCHOR) | clock 11:52 PM | slow push | cut |
| 19 | 1:08.7 (2.3 s) | She's been saving up for a present. | MEDIUM · miller-house | Sarah holds up a small wrapped box | - | hold | cut |
| 20 | 1:10.9 (0.9 s) | A watch. | INSERT · miller-house | box opens: a new watch | - | push in | cut |
| 21 | 1:11.9 (3.5 s) | Your old one broke, she says. You put it on. | MEDIUM · miller-house | Sarah talks, points at his old broken watch; Joel clicks the new one on his wrist | old watch on table | hold | cut |
| 22 | 1:15.4 (4.0 s) | You promise her a movie night. She falls asleep before it starts. | WIDE · miller-house | both on the couch; Sarah falls asleep on his shoulder, Joel smiles | TV menu | hold, Sarah leans | dip |
| 23 | 1:19.4 (4.9 s) | A few hours later, the phone rings. It's Tommy, shouting. Something about the neighbours. | CLOSE · miller-house | phone buzzing on the counter, then Joel answering in the dark kitchen, worried | screen TOMMY · 2:13 AM | shake, then push in | cut |
| 24 | 1:24.3 (3.5 s) | On TV, the hospitals are full. People are attacking people. | INSERT · tv-news | TV news screen, crowd silhouettes running | BREAKING · HOSPITALS OVERWHELMED | push in | cut |
| 25 | 1:27.8 (6.3 s) | A fungus called Cordyceps has jumped from insects to humans. It grows inside the brain. And it takes over. | INSERT · diagram | drawn diagram: ant > arrow > human; then a brain outline as fungus threads cover it | CORDYCEPS | hold, lines draw on | cut |
| 26 | 1:34.2 (2.3 s) | Your neighbour smashes through the back door. | WIDE · miller-kitchen | back door glass smashes; a runner (the neighbour) bursts in | - | shake | flash |
| 27 | 1:36.4 (3.2 s) | You shoot him. The first man you've ever killed. | MEDIUM · miller-kitchen | Joel fires (muzzle flash fills the frame); then his shaking hand lowers the gun, body out of frame | - | hold | cut |
| 28 | 1:39.6 (4.3 s) | Tommy pulls up in his truck. The three of you drive into chaos. | MEDIUM · truck-cab | Tommy driving, Sarah in the middle, Joel at the window | - | handheld shake | cut |
| 29 | 1:44.0 (1.7 s) | The town is on fire. | WIDE · burning-town | through the windshield: houses burning | - | push (driving) | cut |
| 30 | 1:45.7 (3.4 s) | A family waves for help on the side of the road. | MEDIUM · burning-town | a family waving for help slides past the side window | - | track left | cut |
| 31 | 1:49.1 (4.0 s) | You tell Tommy not to stop. You've got a kid with you. | MEDIUM · truck-cab | Joel tells Tommy to keep driving; Sarah looks back | - | hold | cut |
| 32 | 1:53.1 (2.0 s) | Then a car slams into you. | WIDE · burning-town | a car slams into the truck | - | whip | flash |
| 33 | 1:55.2 (3.8 s) | Sarah's leg is broken. You carry her through the burning streets. | WIDE · burning-town | Sarah on the road holding her leg; Joel lifts her and runs through burning streets | - | track right (street scrolls) | cut |
| 34 | 1:58.9 (5.4 s) | At the edge of the highway, a soldier stops you. He gets an order over the radio. | WIDE · highway-edge | a soldier in a gas mask steps out, flashlight; his helmet radio blinks | - | slow push | cut |
| 35 | 2:04.3 (1.2 s) | And he fires. | WIDE · highway-edge | soldier silhouette, two muzzle flashes | - | hold | flash |
| 36 | 2:05.5 (6.2 s) | Sarah is hit. You hold her on the grass. Begging her to stay with you. She doesn't. | WIDE · highway-edge | Sarah on the grass, Joel kneeling over her, begging; ash starts to fall; long hold | - | very slow push in | dip |
| 37 | 2:11.7 (8.3 s) | You keep the watch. The glass is cracked. You never fix it. Remember that watch. | EXTREME CLOSE · insert-watch | the watch on Joel's wrist; a crack runs across the glass; ash settles on it | crack draws on | slow push | CHAPTER |

## CHAPTER II · Twenty Years

| # | Time | Line(s) | Shot | On screen | Text / props | Camera | Out |
|---|---|---|---|---|---|---|---|
| 38 | 2:19.9 (4.4 s) | Now jump twenty years. 2033. The world you knew is gone. | WIDE · ruined-city | watch hands spin fast and dissolve into an overgrown, empty city | year counter 2013 > 2033 | slow pan right | cut |
| 39 | 2:24.4 (2.6 s) | Over half of humanity is dead or infected. | INSERT · route-map | map of America; red infection spreads | OVER HALF counter | push in | cut |
| 40 | 2:26.9 (3.5 s) | The infected come in stages. Runners, who sprint and scream. | MEDIUM · ruined-city | a runner sprints across the street | label RUNNER · STAGE 1 | track left | cut |
| 41 | 2:30.4 (3.8 s) | Clickers, blind, who hunt by sound. One bite, and you're next. | MEDIUM · ruined-city | a clicker, sound rings pulse from its head; then a bite icon pulses in the corner | label CLICKER · STAGE 3 | hold | cut |
| 42 | 2:34.2 (5.1 s) | What's left of the living hides in quarantine zones, run by the military. Yours is Boston. | WIDE · qz-wall | huge grey walls, watchtowers, searchlights; gate sign | BOSTON QUARANTINE ZONE · tag BOSTON · 2033 | tilt down | cut |
| 43 | 2:39.3 (2.9 s) | Gray walls. Ration cards. Public executions. | WIDE · qz-street | grey street; a ration card slides into the corner; far away, soldiers in a row by a wall (silhouettes) | RATION CARD · ZONE B | drift right | cut |
| 44 | 2:42.2 (3.2 s) | You're fifty-two now. And you don't build anything anymore. | MEDIUM · qz-street | Joel 2033 walks past an unfinished, rusting building frame and glances up | label JOEL · 52 | track right | cut |
| 45 | 2:45.4 (1.2 s) | You're a smuggler. | WIDE · hideout | Joel loading a crate in the hideout (ANCHOR) | - | slow push | cut |
| 46 | 2:46.6 (3.1 s) | Guns. Pills. Anything that pays. | INSERT · hideout | the table: guns, then pills, then cash slide in | - | punch in x3 | cut |
| 47 | 2:49.6 (4.6 s) | Your partner is a woman named Tess. She's tough, quick and smarter than you. | WIDE · hideout | Tess walks in and counts the cash faster than Joel, smirk | label TESS | hold | cut |
| 48 | 2:54.2 (2.9 s) | She's the closest thing you have to a friend. | MEDIUM · hideout | two-shot across the table, Joel's half smile | - | slow push | cut |
| 49 | 2:57.1 (1.9 s) | Tommy? Gone. | INSERT · hideout | old photo of Tommy pinned to the wall; it slips and falls face down | - | tilt down | cut |
| 50 | 2:59.0 (2.6 s) | He joined a rebel group called the Fireflies. | INSERT · qz-street | stencil on a wall: a firefly symbol | FIREFLIES | push in | cut |
| 51 | 3:01.6 (5.5 s) | You two haven't spoken in years. You don't talk about Sarah. You don't talk about anything. | WIDE · hideout | Joel alone at the window, night; a drawer with Sarah's photo face down slides shut | - | hold | cut |
| 52 | 3:07.0 (6.5 s) | But look at your wrist. The cracked watch is still there. | CLOSE · insert-watch | Joel's wrist: the cracked watch | - | push in | CHAPTER |

## CHAPTER III · Cargo

| # | Time | Line(s) | Shot | On screen | Text / props | Camera | Out |
|---|---|---|---|---|---|---|---|
| 53 | 3:13.5 (5.1 s) | A dealer named Robert sells your guns to someone else. You and Tess track him down. | WIDE · warehouse | Robert counting crates at the docks; Joel and Tess walk in | label ROBERT | hold | cut |
| 54 | 3:18.6 (2.9 s) | And you make sure he never sells anything again. | WIDE · warehouse | Robert cornered; their shadows on the wall; cut on the shot | - | hold | flash |
| 55 | 3:21.5 (5.5 s) | The buyer was Marlene. The leader of the Fireflies. She's wounded, and she needs a favour. | WIDE · firefly-den | Marlene steps out of the shadows, hand on a bandaged side, firefly pendant | label MARLENE | slow push | cut |
| 56 | 3:27.0 (4.0 s) | Get a package out of the city. Pay is double the guns. | INSERT · route-map | a box icon slides out past the city wall; cash doubles | x2 count-up | drift | cut |
| 57 | 3:31.0 (4.6 s) | The package is a girl. Fourteen. Smart mouth. Ellie. | WIDE · firefly-den | a door opens: Ellie on a crate, arms crossed, talking back | tag AGE 14, label ELLIE | push in | cut |
| 58 | 3:35.6 (3.5 s) | To you, she's cargo. Deliver it, get paid, forget it. | INSERT · firefly-den | shipping tag on Ellie's backpack; a CARGO stamp slams onto it | CARGO | punch in | cut |
| 59 | 3:39.1 (2.0 s) | That night, a patrol stops you. | WIDE · checkpoint | night patrol; flashlights hit the three of them | - | hold | cut |
| 60 | 3:41.1 (2.0 s) | A scanner checks her for infection. | INSERT · checkpoint | scanner screen counting | SCANNING... | push in | cut |
| 61 | 3:43.1 (2.6 s) | And you see the bite on her arm. | CLOSE · checkpoint | Ellie's sleeve pushed back: a bite on her forearm | - | push in | cut |
| 62 | 3:45.7 (3.8 s) | Three weeks old. Anyone else would have turned in two days. | INSERT · diagram | two bars on paper | OTHERS 2 DAYS · ELLIE 3 WEEKS+ | bars grow | cut |
| 63 | 3:49.4 (2.1 s) | She didn't. Ellie is immune. | CLOSE · checkpoint | Ellie, chin up | label IMMUNE | hold | cut |
| 64 | 3:51.6 (2.0 s) | Her blood might hold the cure. | INSERT · diagram | a glass vial | CURE? | push in | cut |
| 65 | 3:53.6 (3.4 s) | You cross the ruins of Boston to the old Capitol building. | INSERT · route-map | route line draws to the old Capitol | - | drift | cut |
| 66 | 3:57.0 (2.0 s) | The Fireflies there are already dead. | WIDE · capitol | grand ruined hall; covered shapes on the floor, no bodies seen | - | slow pan | cut |
| 67 | 3:59.0 (4.3 s) | And then Tess shows you her neck. She was bitten on the way. | CLOSE · capitol | Tess pulls down her collar: a bite; Joel's face falls | - | push in | cut |
| 68 | 4:03.3 (3.8 s) | The soldiers are coming. She stays behind to hold them off. | WIDE · capitol | flashlights sweep the tall windows; Tess sits at a desk, revolver ready | - | hold | cut |
| 69 | 4:07.1 (2.0 s) | Her last words are an order. | CLOSE · capitol | Tess, grit | - | slow push | cut |
| 70 | 4:09.1 (5.3 s) | Get the girl where she needs to go. | WIDE · capitol | Joel and Ellie run down a back corridor; gunfire flashes behind them | - | track | CHAPTER |

## CHAPTER IV · The Road

| # | Time | Line(s) | Shot | On screen | Text / props | Camera | Out |
|---|---|---|---|---|---|---|---|
| 71 | 4:14.4 (1.5 s) | So you head west. | INSERT · route-map | red line draws west from Boston | LINCOLN | drift | cut |
| 72 | 4:15.8 (5.1 s) | First, a dead town called Lincoln, and an old contact named Bill. Bill trusts no one. | WIDE · lincoln-town | dead town: wire, cans on strings; Bill steps out with a shotgun, squinting | label BILL | hold | cut |
| 73 | 4:21.0 (2.3 s) | His whole town is wired with traps. | INSERT · lincoln-town | tripwire and bottles | - | track right | cut |
| 74 | 4:23.3 (3.2 s) | He owes you, so he helps you. Barely. | MEDIUM · lincoln-town | Bill argues, then shrugs | - | hold | cut |
| 75 | 4:26.5 (4.0 s) | You find his partner, Frank, hanging from a rope. Bitten, and done. | WIDE · lincoln-town | a rope's shadow on a wall, Bill looks away; a letter on the table | FRANK | hold | cut |
| 76 | 4:30.6 (2.0 s) | Bill gives you a car anyway. | MEDIUM · lincoln-town | Bill tosses truck keys to Joel | - | hold | cut |
| 77 | 4:32.6 (4.0 s) | In Pittsburgh, a man waves you down for help. It's a trap. | WIDE · pittsburgh | through the windshield: a man waving in the road; the windshield cracks | tag PITTSBURGH | push (driving) | flash |
| 78 | 4:36.6 (3.0 s) | Hunters. They kill travellers for their supplies. | WIDE · pittsburgh | hunters on the rooftops; a pile of travellers' backpacks | label HUNTERS | tilt up | cut |
| 79 | 4:39.6 (2.3 s) | You fight your way through the city. | WIDE · pittsburgh | Joel fighting, silhouettes against a burning car | - | shake | flash |
| 80 | 4:41.9 (3.8 s) | And you end up with two brothers. Henry, and little Sam. | MEDIUM · pittsburgh | Henry and Sam step out of an alley | labels HENRY · SAM | hold | cut |
| 81 | 4:45.6 (6.6 s) | For one night, it feels like a family. Sam and Ellie play like normal kids. They talk about growing up. | WIDE · hotel-room | four of them around a candle; Sam and Ellie laugh over a comic book; long hold | - | very slow push | dip |
| 82 | 4:52.2 (2.0 s) | In the morning, Sam is bitten. | MEDIUM · hotel-room | morning: Sam on the bed with his back turned; a bite shows on his arm | - | push in | cut |
| 83 | 4:54.2 (0.9 s) | He turns. | WIDE · hotel-room | Sam's silhouette jerks; Ellie screams | - | shake | flash |
| 84 | 4:55.2 (2.7 s) | Henry shoots his own brother. Then himself. | WIDE · hotel-room | the window: two flashes, then an empty doorway | - | hold | dip |
| 85 | 4:57.9 (2.9 s) | Ellie watches all of it. So do you. | CLOSE · hotel-room | Ellie, shocked; then Joel, sad | - | hold | cut |
| 86 | 5:00.8 (7.0 s) | And for the first time in twenty years, you're scared of losing someone. | WIDE · graves | Joel and Ellie by two stone piles on a hill | - | slow pull out | CHAPTER |

## CHAPTER V · Brothers

| # | Time | Line(s) | Shot | On screen | Text / props | Camera | Out |
|---|---|---|---|---|---|---|---|
| 87 | 5:07.8 (0.9 s) | Fall. | WIDE · fall-road | the two on horseback, orange trees | tag FALL 2033 | track right | cut |
| 88 | 5:08.8 (3.5 s) | You finally find Tommy. He left the Fireflies years ago. | WIDE · jackson-dam | Tommy on the dam walkway; the brothers hug | label TOMMY · 48 | push in | cut |
| 89 | 5:12.2 (2.6 s) | He's married now, to a woman named Maria. | MEDIUM · jackson-dam | Maria walks up | label MARIA | hold | cut |
| 90 | 5:14.8 (3.4 s) | They run a town in Jackson, Wyoming, around an old dam. | WIDE · jackson-town | the town behind wooden walls, lights on | tag JACKSON, WYOMING | pan right | cut |
| 91 | 5:18.2 (2.9 s) | Power. Horses. Kids. | INSERT · jackson-town | a light bulb switches on; horses; kids playing | - | punch in x3 | cut |
| 92 | 5:21.1 (1.2 s) | A real town. | WIDE · jackson-town | the town gate | - | pull out | cut |
| 93 | 5:22.3 (4.3 s) | Tommy offers you a photo of Sarah. You won't even look at it. | CLOSE · jackson-dam | Tommy holds out a photo of Sarah; Joel looks away | - | hold | cut |
| 94 | 5:26.6 (5.5 s) | So you make a plan. Tommy takes Ellie the rest of the way. You go home. | MEDIUM · jackson-dam | Joel and Tommy at a table with a map; Joel stands up | - | hold | cut |
| 95 | 5:32.1 (1.2 s) | Ellie finds out. | MEDIUM · jackson-dam | Ellie listening behind a door | - | push in | cut |
| 96 | 5:33.2 (2.0 s) | She steals a horse and runs. | WIDE · fall-road | a horse gallops away into the trees | - | track left | cut |
| 97 | 5:35.3 (5.7 s) | When you find her, she screams at you. Everyone she's cared for has either died or left her. | WIDE · ranch-house | Ellie shouting at Joel in an empty room | - | push in | cut |
| 98 | 5:41.0 (4.9 s) | You tell her she's not your daughter. And you sure as hell aren't her dad. | CLOSE · ranch-house | Joel, hard; Ellie turns away | - | hold | cut |
| 99 | 5:45.8 (4.0 s) | Tommy saddles up to take her. And you can't let her go. | WIDE · ranch-house | Tommy saddles a horse; Joel watches Ellie through the window | - | push in | cut |
| 100 | 5:49.9 (4.2 s) | You take her yourself. | MEDIUM · ranch-house | Joel takes the reins from Tommy; Ellie's small smile | - | hold | CHAPTER |

## CHAPTER VI · Winter

| # | Time | Line(s) | Shot | On screen | Text / props | Camera | Out |
|---|---|---|---|---|---|---|---|
| 101 | 5:54.0 (4.7 s) | A university in Colorado. The Fireflies were supposed to be here. They're gone. | WIDE · university | empty autumn campus; an empty lab with the firefly symbol crossed out | tag COLORADO | slow pan | cut |
| 102 | 5:58.7 (2.3 s) | On the way out, bandits jump you. | WIDE · university | bandits' silhouettes on a balcony | - | hold | cut |
| 103 | 6:01.0 (1.7 s) | You fall from a balcony. | WIDE · university | Joel falls | - | whip tilt down | flash |
| 104 | 6:02.8 (2.6 s) | A steel bar goes straight through your stomach. | CLOSE · university | Joel's face in pain, red glow, a bar's shadow (no wound shown) | - | shake | cut |
| 105 | 6:05.3 (3.5 s) | Ellie gets you onto the horse. Then everything goes dark. | WIDE · university | Ellie pushes Joel up onto the horse in the rain; everything goes dark | - | hold | dip |
| 106 | 6:08.8 (6.3 s) | Now it's winter. You're on a mattress, burning with fever. And the girl you were protecting is protecting you. | WIDE · winter-cabin | Joel on a mattress by the fire, fever; Ellie in the doorway with a rifle (ANCHOR) | tag WINTER | slow push | cut |
| 107 | 6:15.1 (3.8 s) | Ellie hunts alone in the snow. She brings down a deer. | WIDE · snow-forest | Ellie hunting alone; a deer silhouette drops after a rifle flash | - | track right | flash |
| 108 | 6:18.9 (3.8 s) | Two strangers find her. Their leader is a man named David. | WIDE · snow-forest | two men walk out of the trees | label DAVID | hold | cut |
| 109 | 6:22.6 (3.9 s) | He's kind. He's calm. He gives her medicine for you. | MEDIUM · snow-forest | David, calm, hands open; a medicine bottle passes to Ellie | - | slow push | cut |
| 110 | 6:26.6 (1.5 s) | And he's a cannibal. | CLOSE · snow-forest | David's smile; the light turns cold | - | slow push | cut |
| 111 | 6:28.0 (2.3 s) | You wake up, barely able to stand. | WIDE · winter-cabin | Joel staggers up holding his side | - | hold | cut |
| 112 | 6:30.3 (6.3 s) | You find two of David's men. And you make them tell you where she is. They don't survive it. | WIDE · basement | two of David's men tied to chairs, one swinging bulb, Joel over them; darkness | - | hold | dip |
| 113 | 6:36.6 (2.0 s) | Ellie is in a burning restaurant. | WIDE · restaurant | a burning restaurant in the snow, night | - | push in | cut |
| 114 | 6:38.7 (4.3 s) | She's just killed David with a machete. And she can't stop hitting him. | WIDE · restaurant | Ellie's silhouette against the fire, machete raised again and again (no body shown) | - | hold | flash |
| 115 | 6:43.0 (2.6 s) | You pull her off. You hold her. | WIDE · restaurant | Joel pulls her away and holds her | - | slow push | cut |
| 116 | 6:45.6 (2.0 s) | And you call her baby girl. | CLOSE · restaurant | Joel's face, gentle | - | hold | cut |
| 117 | 6:47.6 (5.3 s) | The last person you called that was Sarah. | INSERT · miller-house | a frozen frame of Sarah on the couch, tinted | - | hold | CHAPTER |

## CHAPTER VII · Giraffes

| # | Time | Line(s) | Shot | On screen | Text / props | Camera | Out |
|---|---|---|---|---|---|---|---|
| 118 | 6:52.9 (5.1 s) | Spring. You can walk again. Ellie is quiet now. She barely talks. | WIDE · spring-field | green fields; Joel walks on his own, Ellie behind with her eyes on the ground | tag SPRING 2034 | track right | cut |
| 119 | 6:58.0 (4.3 s) | Then, in the ruins of Salt Lake City, she runs ahead. And stops. | WIDE · salt-lake | ruined Salt Lake City; Ellie climbs ahead and stops | tag SALT LAKE CITY | track right | cut |
| 120 | 7:02.3 (5.2 s) | A herd of giraffes, walking through the streets. For a minute she's just a kid again. | WIDE · salt-lake | a herd of giraffes walking through the ruins; Ellie strokes one, smiling; long hold | - | slow pan right | cut |
| 121 | 7:07.5 (9.3 s) | And you say what you've been thinking for weeks. You don't have to do this. You could turn around. Go back to Jackson. Live a quiet life. | MEDIUM · salt-lake | Joel and Ellie on a rooftop; a dotted route back to Jackson draws in the sky like a map | - | very slow push | cut |
| 122 | 7:16.7 (5.5 s) | She says no. After everything she's lost, it can't be for nothing. So you keep going. | CLOSE · salt-lake | Ellie, determined; then the two walk towards a far hospital | - | pull out | cut |
| 123 | 7:22.2 (4.3 s) | In a flooded tunnel, the water pulls Ellie under. You drag her out. | WIDE · flooded-tunnel | water drags Ellie under; Joel pulls her up | - | shake | cut |
| 124 | 7:26.5 (1.2 s) | She's not breathing. | CLOSE · flooded-tunnel | Ellie limp, not breathing | - | slow push | cut |
| 125 | 7:27.7 (5.8 s) | And before you can help her, someone knocks you out. | CLOSE · flooded-tunnel | a flashlight hits Joel's face; a rifle butt; black | - | shake | CHAPTER |

## CHAPTER VIII · The Hospital

| # | Time | Line(s) | Shot | On screen | Text / props | Camera | Out |
|---|---|---|---|---|---|---|---|
| 126 | 7:33.5 (4.4 s) | You wake up in a hospital bed. Fireflies. Marlene is there. | CLOSE · hospital-room | Joel wakes, blurry; focus pulls to a guard and Marlene in the door | label FIREFLIES | focus pull | cut |
| 127 | 7:38.0 (2.0 s) | They're already preparing Ellie for surgery. | WIDE · operating-room | through glass: Ellie on the table, staff preparing | - | slow push | cut |
| 128 | 7:40.0 (5.1 s) | The fungus grows in her brain. To make a cure, they have to take it out. | INSERT · diagram | brain outline with fungus; a dotted cut line draws | - | push in | cut |
| 129 | 7:45.1 (1.5 s) | She won't wake up. | CLOSE · operating-room | Ellie asleep, monitor line beeping | - | hold | cut |
| 130 | 7:46.6 (2.6 s) | Marlene says she's sorry. She's already decided. | CLOSE · hospital-room | Marlene, sorry but set | - | hold | cut |
| 131 | 7:49.2 (2.0 s) | Ellie never even got a say. | INSERT · operating-room | Ellie's sneakers on the floor under the table | - | push in | cut |
| 132 | 7:51.2 (1.7 s) | You don't hear the rest. | CLOSE · hospital-room | Joel, sound goes dull, edges darken | - | slow push | cut |
| 133 | 7:53.0 (3.5 s) | You fight your way through the whole hospital. Every guard. | WIDE · hospital-corridor | Joel fighting down a corridor; a guard's silhouette drops | - | shake | flash |
| 134 | 7:56.5 (0.9 s) | Every hallway. | WIDE · hospital-corridor | long corridor, Joel running | - | track right | cut |
| 135 | 7:57.5 (2.9 s) | In the operating room, the surgeon raises a scalpel. | WIDE · operating-room | the surgeon raises a scalpel, nurses behind | label THE SURGEON | push in | cut |
| 136 | 8:00.3 (1.2 s) | You kill him. | WIDE · operating-room | cut on the shot | - | hold | flash |
| 137 | 8:01.5 (3.2 s) | You lift Ellie off the table. And you run. | WIDE · hospital-corridor | Joel lifts Ellie off the table and runs | - | track right | cut |
| 138 | 8:04.7 (2.3 s) | The cracked watch is on your wrist. | CLOSE · insert-watch | the cracked watch on the wrist under Ellie's back | - | push in | cut |
| 139 | 8:07.0 (3.1 s) | Twenty years ago, you carried another girl just like this. | WIDE · split | split screen: 2013 Joel carrying Sarah (fire) / 2034 Joel carrying Ellie | 2013 · 2034 | hold | cut |
| 140 | 8:10.1 (3.5 s) | You didn't save that one. You won't lose this one. | CLOSE · hospital-corridor | Joel, grit | - | slow push | cut |
| 141 | 8:13.6 (5.5 s) | In the garage, Marlene blocks your way. She says Ellie would want this. She's probably right. | WIDE · parking-garage | Marlene steps out from a pillar, pistol, pleading | - | hold | cut |
| 142 | 8:19.1 (1.5 s) | You shoot her anyway. | WIDE · parking-garage | muzzle flash; Marlene drops out of frame | - | hold | flash |
| 143 | 8:20.5 (4.0 s) | Then you finish it. So no one can ever come after Ellie. | CLOSE · parking-garage | Joel's face, cold | - | hold | cut |
| 144 | 8:24.6 (4.0 s) | On the drive back, Ellie wakes up. You tell her a story. | MEDIUM · car-night | Ellie wakes in the back seat; Joel driving | - | hold | cut |
| 145 | 8:28.6 (6.5 s) | There are dozens of kids like her, you say. Immune. It didn't work. The Fireflies gave up. | INSERT · route-map | dozens of dots appear across the map; then go out one by one | - | push in | cut |
| 146 | 8:35.1 (4.6 s) | She asks you to swear it's true. And you look her in the eye. | CLOSE · car-night | Ellie asks through the mirror; Joel looks back | - | push in | cut |
| 147 | 8:39.6 (0.9 s) | "I swear." | EXTREME CLOSE · car-night | Joel's eyes | I SWEAR. (serif) | hold | cut |
| 148 | 8:40.6 (4.2 s) | Remember those two words. | WIDE · car-night | the car drives off into the dark | - | slow pull out | CHAPTER |

## CHAPTER IX · Jackson

| # | Time | Line(s) | Shot | On screen | Text / props | Camera | Out |
|---|---|---|---|---|---|---|---|
| 149 | 8:44.8 (4.6 s) | You make it back to Jackson. And for a few years, it almost works. | WIDE · jackson-town | Jackson; seasons change on the same view | tag JACKSON · 2034, year counter | hold | cut |
| 150 | 8:49.3 (2.0 s) | You go on patrols with Tommy. | WIDE · snow-trail | Joel and Tommy on patrol on horseback | - | track right | cut |
| 151 | 8:51.4 (3.5 s) | You find Ellie a guitar. You teach her to play. | MEDIUM · porch | Joel hands Ellie a guitar and shows her a chord (ANCHOR: the porch) | - | slow push | cut |
| 152 | 8:54.8 (4.1 s) | On her birthday, you take her to an old museum. Dinosaurs. | WIDE · museum | an old museum; a dinosaur skeleton hall with two tiny figures | tag ELLIE'S BIRTHDAY | tilt up | cut |
| 153 | 8:58.9 (3.5 s) | A real space capsule. She puts on an astronaut helmet. | WIDE · museum | a space capsule; Ellie puts on an astronaut helmet | - | push in | cut |
| 154 | 9:02.4 (2.0 s) | You've never seen her that happy. | CLOSE · museum | Joel watching, half smile | - | slow push | cut |
| 155 | 9:04.4 (1.7 s) | But Ellie keeps asking questions. | MEDIUM · porch | Ellie alone on the porch, thinking | - | hold | cut |
| 156 | 9:06.1 (4.3 s) | And one day, she sneaks back to the hospital. You follow her there. | WIDE · jackson-town | Ellie rides out of the gate at night; Joel follows | - | track left | cut |
| 157 | 9:10.5 (1.7 s) | She finds the surgeon's recordings. | INSERT · hospital-room | a tape recorder in a ruined room | - | push in | cut |
| 158 | 9:12.2 (2.6 s) | And she makes you tell her the truth. | WIDE · hospital-room | Ellie faces Joel in the ruins | - | hold | cut |
| 159 | 9:14.8 (2.0 s) | That "I swear" was a lie. | INSERT · diagram | the words I SWEAR. crack and crumble | - | hold | cut |
| 160 | 9:16.8 (7.4 s) | So you finally tell her what happened. And that if the Lord gave you a second chance, you'd do it all over again. | CLOSE · hospital-room | Joel tells her, steady | - | slow push | cut |
| 161 | 9:24.2 (2.3 s) | She says her life could have mattered. | CLOSE · hospital-room | Ellie, in tears | - | hold | cut |
| 162 | 9:26.5 (2.6 s) | For two years, she barely speaks to you. | WIDE · porch | the porch, empty chair; calendar pages blow past | 2 YEARS | hold | cut |
| 163 | 9:29.1 (9.7 s) | Then one night, after a town dance, she finds you on your porch. She can't forgive you. But she'd like to try. That's the last real talk you ever have. | WIDE · porch | night, string lights from a dance far off; Ellie walks up the steps and sits beside him; long hold | - | very slow push | dip |
| 164 | 9:38.8 (4.6 s) | The next day, a blizzard. You and Tommy save a stranger from a horde. | WIDE · blizzard | blizzard over the hills; Joel and Tommy pull a stranger onto a horse, infected shapes in the snow | - | track left | cut |
| 165 | 9:43.4 (1.7 s) | A young woman named Abby. | CLOSE · blizzard | Abby | label ABBY | hold | cut |
| 166 | 9:45.2 (4.9 s) | She takes you to a lodge full of her friends. Tommy tells them your names. | WIDE · lodge | a lodge full of strangers around a fire; Tommy talking, friendly | - | slow push | cut |
| 167 | 9:50.0 (1.5 s) | That's all she needed. | CLOSE · lodge | Abby's eyes narrow | - | push in | cut |
| 168 | 9:51.5 (4.0 s) | Abby is the surgeon's daughter. The man you killed to save Ellie. | INSERT · lodge | a photo in Abby's hand: a man in surgical scrubs | - | push in | cut |
| 169 | 9:55.5 (1.5 s) | She shoots your leg. | WIDE · lodge | a shotgun flash from off screen; Joel falls out of frame | - | shake | flash |
| 170 | 9:57.0 (2.6 s) | And she beats you with a golf club. | WIDE · lodge | the shadow of a raised golf club on the wall; cut before it lands | - | hold | flash |
| 171 | 9:59.5 (4.3 s) | Ellie breaks in, too late. They hold her down and make her watch. | WIDE · lodge | Ellie bursts through the door and is held down, screaming | - | shake | cut |
| 172 | 10:03.9 (2.0 s) | You die in front of her. | INSERT · insert-watch | Joel's hand on the floorboards, the cracked watch | - | slow push | dip |
| 173 | 10:05.9 (2.6 s) | Not even sixty. Twenty-five years after Sarah. | WIDE · blizzard | the lodge outside, quiet snow; the old photo of Joel and Sarah fades over it | - | hold | cut |
| 174 | 10:08.5 (6.1 s) | And Ellie spends the next year hunting every one of them. | WIDE · blizzard | Ellie walks into the snow with a backpack | - | slow pull out | CHAPTER |

## OUTRO

| # | Time | Line(s) | Shot | On screen | Text / props | Camera | Out |
|---|---|---|---|---|---|---|---|
| 175 | 10:14.6 (2.9 s) | In the games, you were voiced by Troy Baker. | INSERT · studio | studio microphone with a name card | TROY BAKER · VOICE OF JOEL (GAMES) | push in | cut |
| 176 | 10:17.5 (6.6 s) | In the TV show, Pedro Pascal plays you. And Troy Baker shows up anyway. As James, one of David's men. | INSERT · studio | an old TV showing our Joel; then a winter camp scene with a label on one man | PEDRO PASCAL · HBO SERIES (2023), then JAMES · TROY BAKER | push in | cut |
| 177 | 10:24.1 (4.9 s) | Twenty years of losing everyone. Then one girl. And one lie to keep her. | INSERT · insert-watch | the cracked watch; Ellie's silhouette with a giraffe; the words I SWEAR. | - | hold, quick changes | cut |
| 178 | 10:29.0 (11.5 s) | So be honest. Would you have saved her? Or let the world have its cure? And whose life should we live next? Tell me in the comments, here on [CHANNEL NAME]. | WIDE · end-card | end card: the route map pinned to a wall; the question changes | WOULD YOU HAVE SAVED HER? then WHOSE LIFE IS NEXT? · subscribe | slow push | dip |

## Build list: places and inserts

54 places or insert types. Each is drawn once in code and reused; the count is how many shots use it.

| Place / insert | Shots | Used in |
|---|---|---|
| miller-house | 11 | PROLOGUE Â· Austin, CHAPTER I Â· Your Birthday, CHAPTER VI Â· Winter |
| hospital-room | 7 | CHAPTER VIII Â· The Hospital, CHAPTER IX Â· Jackson |
| lodge | 6 | CHAPTER IX Â· Jackson |
| route-map | 6 | HOOK, CHAPTER II Â· Twenty Years, CHAPTER III Â· Cargo, CHAPTER IV Â· The Road, CHAPTER VIII Â· The Hospital |
| hideout | 6 | CHAPTER II Â· Twenty Years |
| insert-watch | 5 | CHAPTER I Â· Your Birthday, CHAPTER II Â· Twenty Years, CHAPTER VIII Â· The Hospital, CHAPTER IX Â· Jackson, OUTRO |
| lincoln-town | 5 | CHAPTER IV Â· The Road |
| capitol | 5 | CHAPTER III Â· Cargo |
| hotel-room | 5 | CHAPTER IV Â· The Road |
| university | 5 | CHAPTER VI Â· Winter |
| operating-room | 5 | CHAPTER VIII Â· The Hospital |
| jackson-dam | 5 | CHAPTER V Â· Brothers |
| jackson-town | 5 | CHAPTER V Â· Brothers, CHAPTER IX Â· Jackson |
| diagram | 5 | CHAPTER I Â· Your Birthday, CHAPTER III Â· Cargo, CHAPTER VIII Â· The Hospital, CHAPTER IX Â· Jackson |
| hospital-corridor | 5 | HOOK, CHAPTER VIII Â· The Hospital |
| car-night | 4 | CHAPTER VIII Â· The Hospital |
| salt-lake | 4 | CHAPTER VII Â· Giraffes |
| blizzard | 4 | CHAPTER IX Â· Jackson |
| checkpoint | 4 | CHAPTER III Â· Cargo |
| pittsburgh | 4 | CHAPTER IV Â· The Road |
| restaurant | 4 | CHAPTER VI Â· Winter |
| burning-town | 4 | CHAPTER I Â· Your Birthday |
| ranch-house | 4 | CHAPTER V Â· Brothers |
| snow-forest | 4 | CHAPTER VI Â· Winter |
| porch | 4 | CHAPTER IX Â· Jackson |
| parking-garage | 3 | CHAPTER VIII Â· The Hospital |
| flooded-tunnel | 3 | CHAPTER VII Â· Giraffes |
| qz-street | 3 | CHAPTER II Â· Twenty Years |
| ruined-city | 3 | CHAPTER II Â· Twenty Years |
| highway-edge | 3 | CHAPTER I Â· Your Birthday |
| firefly-den | 3 | CHAPTER III Â· Cargo |
| museum | 3 | CHAPTER IX Â· Jackson |
| winter-cabin | 2 | CHAPTER VI Â· Winter |
| miller-kitchen | 2 | CHAPTER I Â· Your Birthday |
| austin-street | 2 | PROLOGUE Â· Austin |
| fall-road | 2 | CHAPTER V Â· Brothers |
| miller-house-ext | 2 | PROLOGUE Â· Austin |
| warehouse | 2 | CHAPTER III Â· Cargo |
| austin-yard | 2 | PROLOGUE Â· Austin |
| truck-cab | 2 | CHAPTER I Â· Your Birthday |
| studio | 2 | OUTRO |
| end-card | 1 | OUTRO |
| split | 1 | CHAPTER VIII Â· The Hospital |
| snow-trail | 1 | CHAPTER IX Â· Jackson |
| soccer-field | 1 | PROLOGUE Â· Austin |
| tv-news | 1 | CHAPTER I Â· Your Birthday |
| construction-site | 1 | PROLOGUE Â· Austin |
| photo-album | 1 | PROLOGUE Â· Austin |
| hospital-ward-2001 | 1 | PROLOGUE Â· Austin |
| basement | 1 | CHAPTER VI Â· Winter |
| spring-field | 1 | CHAPTER VII Â· Giraffes |
| graves | 1 | CHAPTER IV Â· The Road |
| qz-wall | 1 | CHAPTER II Â· Twenty Years |
| hook-overpass | 1 | HOOK |
