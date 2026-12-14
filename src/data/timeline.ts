import img1875 from '@assets/images/newspaper/1875.png';
import img1890 from '@assets/images/newspaper/1890.png';
import img1893 from '@assets/images/newspaper/1893.png';
import img1898 from '@assets/images/newspaper/1898.png';
import img1907 from '@assets/images/newspaper/1907.png';
import img1942 from '@assets/images/newspaper/1942.png';
import img1946 from '@assets/images/newspaper/1946.png';
import img1949 from '@assets/images/newspaper/1949.png';
import img2011 from '@assets/images/newspaper/2011.png';
import img2013 from '@assets/images/newspaper/2013.png';

type ImageSource = typeof img1875;

export type TimelineEntry = {
  id: number;
  year: string;
  title: string;
  markdown: string;
  image: ImageSource;
};

export const timelineEntries: TimelineEntry[] = [
  {
    id: 1,
    year: '1875',
    image: img1875,
    title: 'When the Burnett Introduced Itself',
    markdown: `Every town has that one character who promises they've settled down, only to prove otherwise the first chance they get. Around North Bundaberg, that character has always been the Burnett River.

Back in **1875**, the river climbed out of its banks and wandered through the fledgling settlement as if it owned the place. For many locals, it was the first real reminder that living beside a beautiful river came with a few conditions attached.

Now, plenty of communities would've packed up and headed for higher ground. Not here. The locals simply marked the highest waterline they could find, nodded thoughtfully and probably muttered, "Well... that's handy to know."

That flood became the benchmark against which every flood afterwards would be measured. Little did anyone realise the Burnett treated benchmarks less like records and more like personal challenges.`,
  },
  {
    id: 2,
    year: '1890',
    image: img1890,
    title: 'The River Came Back for Another Round',
    markdown: `If the Burnett River expected applause for its performance in 1875, it clearly felt the audience deserved an encore.

In **January 1890**, floodwaters swept through North Bundaberg once again, washing away riverbank infrastructure and cutting the community off from the southern side of town. Perry Street felt the full force of Mother Nature reminding everyone who really owned the waterfront.

Some folks later claimed they watched sheds float past like lazy houseboats. Others insisted the fish were practically knocking on front doors asking for directions. As with all good pub stories, the details may have grown over the years—but the flood certainly did.

The river had made its point. Thankfully, the people of North Bundaberg were just as stubborn.`,
  },
  {
    id: 3,
    year: '1893',
    image: img1893,
    title: "As If Once Wasn't Enough",
    markdown: `You'd think one major flood would satisfy any river.

Not the Burnett.

In **February 1893**, two flood peaks rolled through in rapid succession. Just as people began sweeping mud from their verandahs, the river decided it wasn't quite finished and came back for another lap.

It's said that by the second flood, the locals had almost stopped asking, "How high will it get?" and started asking, "Who's shouting the first round when this is over?"

When a community survives two floods in quick succession and still sticks around, you know you're dealing with Queenslanders.`,
  },
  {
    id: 4,
    year: '1898',
    image: img1898,
    title: 'The Globe Hotel Rises',
    markdown: `Sometime around the turn of the century, someone looked at a flood-prone riverside settlement and had what can only be described as a magnificent idea.

"What this place needs," they probably said, "is a proper pub."

And so the Globe Hotel was built—a classic two-storey timber hotel that welcomed river workers, farmers, travellers and anyone else looking for a cold drink, a hot meal or a warm bed.

It quickly became far more than a watering hole. It became the place where business deals were struck, celebrations were held, friendships were made and, every now and then, a story grew just a little bigger with every retelling.

Good pubs don't just serve beer. They become part of the family history.`,
  },
  {
    id: 5,
    year: '1907',
    image: img1907,
    title: 'A Place Called Home',
    markdown: `By **1907**, the Globe Hotel wasn't simply somewhere to have a drink—it had become home for many people living and working in North Bundaberg.

That year saw the passing of Terence Aubrey Murray, a resident of Bundaberg for more than three decades, who died at his residence within the Globe Hotel.

It's a quiet reminder that country pubs have always been more than bars. They've been boarding houses, meeting places and homes where generations have shared both life's celebrations and its farewells.

Every old pub collects stories. Some are loud enough to fill the public bar. Others are remembered more quietly, but they're no less important.`,
  },
  {
    id: 6,
    year: '1942',
    image: img1942,
    title: 'War Abroad, Flood at Home',
    markdown: `The world was at war in **1942**, but while headlines were filled with distant battles, North Bundaberg found itself fighting something much closer to home.

Heavy rains pushed the Burnett River over its banks yet again, sending floodwaters racing through the streets while many local families already had loved ones serving overseas.

The Globe stood through it all. It had already weathered decades of floods, and this was simply another chapter in its long-running argument with the river.

History often remembers wars and heroes. Around here, people also remember who had a dry floor, a hot meal and a place to gather when everything outside was under water.`,
  },
  {
    id: 7,
    year: '1946',
    image: img1946,
    title: 'Saying Goodbye to the Publican',
    markdown: `Every great pub is remembered by its publicans.

Some are remembered because they poured a decent beer. Others because they remembered every customer's name. The very best managed both.

In **December 1946**, licensee Erik John Olsen passed away after guiding the Globe Hotel through the difficult war years.

A publican does far more than pull handles behind a bar. They settle disagreements, celebrate milestones, lend an ear when it's needed and somehow know exactly when someone is due for "just one more."

When people remember an old pub fondly, chances are they're remembering the people behind the bar just as much as the building itself.`,
  },
  {
    id: 8,
    year: '1949',
    image: img1949,
    title: 'The Day the Government Found the Pub',
    markdown: `By **1949**, the Globe Hotel had been standing for decades.

Finally, the Queensland Department of Health opened an official inspection and licensing file documenting the hotel's ongoing operation and improvements.

The locals probably weren't too surprised. As far as they were concerned, the Globe had always been there. Government paperwork was simply catching up with what everyone already knew.

After all, anyone can write history in a filing cabinet. A pub writes its history one conversation at a time.`,
  },
  {
    id: 9,
    year: '2011',
    image: img2011,
    title: 'The Flood Everyone Remembers',
    markdown: `Ask ten locals about the **2010–2011 La Niña floods**, and you'll likely hear ten different stories.

One remembers the speed of the water. Another remembers neighbours helping neighbours. Someone else remembers rescuing the family photo albums before worrying about anything else.

The Burnett once again pushed into major flood territory, affecting homes, businesses and the heart of North Bundaberg.

What everyone agrees on is this: when the water finally disappeared, the community rolled up its sleeves, grabbed a shovel and got to work. That's always been the North Bundaberg way.`,
  },
  {
    id: 10,
    year: '2013',
    image: img2013,
    title: 'The Day the Globe Refused to Sink',
    markdown: `If the Burnett River had been keeping score, **January 2013** was its biggest swing yet.

Ex-Tropical Cyclone Oswald drove the river to a record **9.53 metres**, forcing the evacuation of North Bundaberg and leaving destruction across the suburb. It was the biggest flood most locals had ever seen.

But old Queensland pubs are funny things. They creak, they groan, they collect a century's worth of stories in their walls—and they don't give up easily. The Globe's timber frame stood firm through the torrent, adding yet another chapter to a history already overflowing with remarkable tales.

Maybe that's the real story of the Globe Hotel.

Not that it never faced hardship.

It's that every time life, history or the Burnett River threw its worst at the old place, someone swept the floor, opened the doors, poured the first beer and welcomed everyone back inside.

Because that's what a proper Australian pub has always done.`,
  },
];
