/* =============================================
   DaySpot – script.js
   Full 2026 Calendar — All 12 Months
   Data inspired by daysoftheyear.com
   isBig: true = bold + highlighted card
   ============================================= */

const yearData = {

  January: [
    { day:1,  emoji:"🎉", name:"New Year's Day",                    type:"Holiday",     isBig:true,  desc:"The world rings in a brand new year with fireworks, parties, and fresh resolutions. A global celebration of hope and new beginnings." },
    { day:2,  emoji:"🚀", name:"National Science Fiction Day",      type:"Pop Culture", isBig:false, desc:"Celebrate the genre that dares to imagine tomorrow — from robots to rockets, parallel universes to time travel." },
    { day:2,  emoji:"🤫", name:"World Introvert Day",               type:"Lifestyle",   isBig:false, desc:"A day to honor the quiet power of introverts who recharge through solitude, deep thinking, and meaningful one-on-one connections." },
    { day:3,  emoji:"📖", name:"JRR Tolkien Day",                   type:"Literature",  isBig:false, desc:"Celebrate the birthday of the father of modern fantasy — author of The Hobbit and The Lord of the Rings. One Ring to rule them all!" },
    { day:3,  emoji:"😴", name:"Festival of Sleep Day",             type:"Lifestyle",   isBig:false, desc:"After all the New Year excitement, today is officially your excuse to sleep in and do absolutely nothing." },
    { day:4,  emoji:"🍝", name:"National Spaghetti Day",            type:"Food",        isBig:false, desc:"Twirl your fork and enjoy a generous bowl of everyone's favorite pasta dish — with meatballs, bolognese, or just butter and parmesan." },
    { day:5,  emoji:"🐦", name:"National Bird Day",                 type:"Nature",      isBig:false, desc:"Appreciate the incredible diversity of birds around the world — from mighty eagles to colorful parrots to tiny hummingbirds." },
    { day:6,  emoji:"👑", name:"Three Kings Day",                   type:"Holiday",     isBig:true,  desc:"Epiphany celebrates the arrival of the Three Wise Men bearing gifts. A major holiday across Latin America, Spain, and Italy." },
    { day:6,  emoji:"✨", name:"Epiphany",                          type:"Religious",   isBig:true,  desc:"A Christian feast day celebrated worldwide marking the revelation of Jesus Christ to the Magi — the end of the Christmas season." },
    { day:14, emoji:"🌐", name:"World Logic Day",                   type:"Education",   isBig:false, desc:"UNESCO day honoring the discipline of logic and its fundamental role in human knowledge, science, and technology." },
    { day:15, emoji:"✊", name:"Martin Luther King Jr. Day",        type:"Holiday",     isBig:true,  desc:"The USA honors the legacy of the greatest civil rights leader who championed equality, justice, and non-violent resistance." },
    { day:20, emoji:"🐧", name:"Penguin Awareness Day",             type:"Animals",     isBig:false, desc:"Learn about the adorable tuxedo birds of the Southern Hemisphere and support conservation efforts for all 18 penguin species." },
    { day:21, emoji:"🤗", name:"National Hugging Day",              type:"Lifestyle",   isBig:false, desc:"Science proves hugs reduce stress and boost happiness! Go ahead and give your loved ones a long, warm embrace today." },
    { day:24, emoji:"😊", name:"National Compliment Day",           type:"Lifestyle",   isBig:false, desc:"Say something kind and genuine to someone today — a heartfelt compliment can completely change someone's whole day." },
    { day:25, emoji:"🏴󠁧󠁢󠁳󠁣󠁴󠁿", name:"Burns Night",                      type:"Cultural",   isBig:false, desc:"Scotland celebrates the life and poetry of Robert Burns with haggis, neeps, tatties, whisky, and the reading of Auld Lang Syne." },
    { day:27, emoji:"🕯️", name:"Holocaust Remembrance Day",        type:"Memorial",    isBig:true,  desc:"International day to remember the 6 million victims of the Holocaust and reaffirm our commitment to never let it happen again." },
  ],

  February: [
    { day:1,  emoji:"🔑", name:"Change Your Password Day",          type:"Technology",  isBig:false, desc:"A timely reminder to update your passwords and strengthen your online security before cybercriminals get there first." },
    { day:2,  emoji:"🎸", name:"World Ukulele Day",                 type:"Music",       isBig:false, desc:"This cheerful little instrument can turn any frown upside down — pick one up and strum your way to happiness!" },
    { day:3,  emoji:"🐕", name:"National Golden Retriever Day",     type:"Animals",     isBig:false, desc:"Celebrate the world's most lovable dog breed — loyal, gentle, endlessly enthusiastic, and basically made of sunshine." },
    { day:4,  emoji:"🫀", name:"World Cancer Day",                  type:"Health",      isBig:true,  desc:"A global day to raise awareness about cancer prevention, detection, and treatment — and celebrate survivors worldwide." },
    { day:5,  emoji:"🍫", name:"World Nutella Day",                 type:"Food",        isBig:false, desc:"The world's most beloved chocolate-hazelnut spread gets its own special day — slather it on toast, crepes, or a spoon!" },
    { day:7,  emoji:"🍦", name:"Ice Cream For Breakfast Day",       type:"Food",        isBig:false, desc:"On the first Saturday of February, rules are officially suspended — ice cream IS a perfectly acceptable breakfast." },
    { day:9,  emoji:"🍕", name:"National Pizza Day",                type:"Food",        isBig:true,  desc:"Celebrate the world's most universally loved dish — whether deep dish, thin crust, or folded New York style." },
    { day:11, emoji:"💡", name:"Inventors' Day",                    type:"Education",   isBig:false, desc:"Honoring the brilliant minds who changed history through curiosity, creativity, and a refusal to accept 'impossible'." },
    { day:13, emoji:"📻", name:"World Radio Day",                   type:"Media",       isBig:false, desc:"UNESCO celebrates the enduring power of radio to connect communities, preserve cultures, and inform billions daily." },
    { day:14, emoji:"❤️",  name:"Valentine's Day",                  type:"Holiday",     isBig:true,  desc:"The most romantic day of the year! Celebrate love in all its forms with flowers, chocolates, and heartfelt messages." },
    { day:17, emoji:"🌟", name:"Random Acts of Kindness Day",       type:"Lifestyle",   isBig:false, desc:"Do something unexpectedly kind today — buy a stranger coffee, hold the door, leave a kind note, or simply smile more." },
    { day:20, emoji:"⚖️", name:"World Day of Social Justice",       type:"Social",      isBig:false, desc:"A day to promote fair treatment, equal opportunity, and the elimination of barriers of gender, age, race, and religion." },
    { day:22, emoji:"🐾", name:"National Walking the Dog Day",      type:"Animals",     isBig:false, desc:"Grab the leash and take your furry best friend on an extra-long, exploratory walk through the neighborhood today." },
    { day:28, emoji:"🦁", name:"Rare Disease Day",                  type:"Health",      isBig:false, desc:"Raising awareness for the 300 million people worldwide living with rare diseases, many without treatments or cures." },
  ],

  March: [
    { day:1,  emoji:"☕", name:"National Barista Day",              type:"Food",        isBig:false, desc:"Honor the skilled artists who transform humble coffee beans into your perfect daily cup of liquid motivation." },
    { day:2,  emoji:"📚", name:"Dr. Seuss Day",                     type:"Literature",  isBig:false, desc:"Celebrate the whimsical genius of Dr. Seuss and the pure joy of reading. A day for children and adults alike." },
    { day:6,  emoji:"🍪", name:"National Oreo Cookie Day",          type:"Food",        isBig:false, desc:"Twist it, lick it, dunk it! America's best-selling sandwich cookie marks its birthday — grab a glass of milk!" },
    { day:8,  emoji:"♀️", name:"International Women's Day",         type:"Holiday",     isBig:true,  desc:"A global celebration of women's achievements and a powerful call for gender equality, equity, and opportunity worldwide." },
    { day:9,  emoji:"💤", name:"National Napping Day",              type:"Lifestyle",   isBig:false, desc:"The day after Daylight Saving Time begins — officially the most approved day to take an extra long afternoon nap." },
    { day:14, emoji:"🥧", name:"Pi Day",                            type:"Science",     isBig:true,  desc:"3.14159… Mathematicians and pie lovers unite! Celebrate the infinite, irrational, magnificent number π in all its glory." },
    { day:17, emoji:"🍀", name:"St. Patrick's Day",                 type:"Holiday",     isBig:true,  desc:"Wear green or get pinched! Celebrate Irish culture with parades, shamrocks, traditional music, and a pint of Guinness." },
    { day:20, emoji:"😊", name:"International Day of Happiness",    type:"Holiday",     isBig:false, desc:"The UN reminds us that happiness is a fundamental human goal — today focus on joy, gratitude, and well-being." },
    { day:20, emoji:"🌸", name:"Spring Equinox",                    type:"Nature",      isBig:true,  desc:"The first day of spring! Day and night are equal, and from today the light wins — flowers bloom, birds sing, warmth returns." },
    { day:21, emoji:"📝", name:"World Poetry Day",                  type:"Arts",        isBig:false, desc:"Celebrate the power of poetry to move hearts, preserve dying languages, and capture moments no other art form can." },
    { day:22, emoji:"💧", name:"World Water Day",                   type:"Environment", isBig:false, desc:"Over 2 billion people lack access to safe drinking water. Today we raise awareness and call for global action." },
    { day:25, emoji:"🧇", name:"International Waffle Day",          type:"Food",        isBig:false, desc:"Crispy on the outside, fluffy on the inside, and perfect with maple syrup — waffles deserve their own holiday!" },
    { day:26, emoji:"🌏", name:"Earth Hour",                        type:"Environment", isBig:true,  desc:"At 8:30 PM, millions worldwide switch off lights for one hour in the largest environmental action on the planet." },
  ],

  April: [
    { day:1,  emoji:"🤡", name:"April Fools' Day",                  type:"Holiday",     isBig:true,  desc:"The one day of the year where pranks are officially encouraged. Watch your back — and your coffee cup!" },
    { day:2,  emoji:"📖", name:"International Children's Book Day", type:"Literature",  isBig:false, desc:"Celebrating the magic of children's literature and inspiring a lifelong love of reading in young minds everywhere." },
    { day:3,  emoji:"🎉", name:"World Party Day",                   type:"Lifestyle",   isBig:false, desc:"A global invitation to celebrate life, connect with others, and bring a little more joy and dancing into the world." },
    { day:4,  emoji:"🐣", name:"Easter Sunday",                     type:"Holiday",     isBig:true,  desc:"The most important Christian holiday, celebrating the resurrection of Jesus Christ. Also a time for Easter eggs, chocolate bunnies, and family feasts." },
    { day:5,  emoji:"🌿", name:"Easter Monday",                     type:"Holiday",     isBig:true,  desc:"A public holiday in many countries to extend the Easter celebrations — rest, family, and leftover Easter chocolate." },
    { day:7,  emoji:"🌍", name:"World Health Day",                  type:"Health",      isBig:true,  desc:"The World Health Organization's annual day raising awareness about global health priorities and the right to healthcare for all." },
    { day:10, emoji:"👫", name:"National Siblings Day",             type:"Lifestyle",   isBig:false, desc:"Give your brother or sister a call, a hug, or a throwback photo — celebrate the bond that only siblings share." },
    { day:11, emoji:"🐾", name:"National Pet Day",                  type:"Animals",     isBig:false, desc:"Spoil your fur babies extra today — they give unconditional love every single day and deserve all the treats." },
    { day:18, emoji:"🏛️", name:"World Heritage Day",               type:"Cultural",    isBig:false, desc:"UNESCO celebrates architectural and cultural treasures across the globe that must be preserved for future generations." },
    { day:22, emoji:"🌍", name:"Earth Day",                         type:"Holiday",     isBig:true,  desc:"Over 1 billion people in 193 countries unite for the largest civic event on Earth. Plant a tree. Clean a beach. Make a change." },
    { day:23, emoji:"📚", name:"World Book Day",                    type:"Holiday",     isBig:true,  desc:"UNESCO celebrates the transformative power of books and reading. Grab a new book or share your all-time favorite with someone!" },
    { day:25, emoji:"🪖", name:"ANZAC Day",                         type:"Memorial",    isBig:true,  desc:"Australia and New Zealand honor the soldiers of the ANZAC corps who served and made the ultimate sacrifice in WWI." },
    { day:30, emoji:"🐕", name:"Adopt a Shelter Pet Day",           type:"Animals",     isBig:false, desc:"Millions of animals in shelters need loving homes. Today is the perfect day to become someone's hero forever." },
  ],

  May: [
    { day:1,  emoji:"✊", name:"International Workers' Day",        type:"Holiday",     isBig:true,  desc:"Also known as Labour Day or May Day — celebrating the hard-won achievements of workers and the global labour movement." },
    { day:3,  emoji:"🗞️", name:"World Press Freedom Day",          type:"Social",      isBig:false, desc:"UNESCO defends press freedom and remembers the journalists who risk their lives every day to report the truth." },
    { day:4,  emoji:"⭐", name:"Star Wars Day",                     type:"Pop Culture", isBig:true,  desc:"May the 4th be with you! Fans across the galaxy celebrate with movie marathons, costumes, and epic lightsaber duels." },
    { day:5,  emoji:"🚀", name:"National Astronaut Day",            type:"Science",     isBig:false, desc:"Honor the brave men and women who venture beyond Earth's atmosphere to explore the final frontier of space." },
    { day:5,  emoji:"🌮", name:"Cinco de Mayo",                     type:"Cultural",    isBig:true,  desc:"Celebrate Mexican culture and the victory at the Battle of Puebla in 1862 with tacos, music, and vibrant festivities." },
    { day:5,  emoji:"⚔️", name:"Revenge of the Fifth",             type:"Pop Culture", isBig:false, desc:"The Star Wars dark side gets its day! Fans celebrate the villains and morally complex characters of the galaxy." },
    { day:5,  emoji:"🎨", name:"National Cartoonists Day",          type:"Arts",        isBig:false, desc:"Revisit beloved cartoons like Calvin and Hobbes or Peanuts, and honor the artists who make the world laugh." },
    { day:8,  emoji:"❤️‍🩹","name":"World Red Cross Day",           type:"Social",      isBig:false, desc:"Honoring the incredible humanitarian work of the International Red Cross and Red Crescent Movement globally." },
    { day:10, emoji:"👩", name:"Mother's Day",                      type:"Holiday",     isBig:true,  desc:"The second Sunday of May — celebrate the incredible mothers, grandmothers, and mother figures who shaped your world." },
    { day:15, emoji:"👨‍👩‍👧", name:"International Day of Families",  type:"Social",      isBig:false, desc:"The UN celebrates families as the fundamental unit of society and advocates for their health and well-being." },
    { day:20, emoji:"🐝", name:"World Bee Day",                     type:"Nature",      isBig:false, desc:"Bees pollinate one-third of all our food! Today we raise awareness about protecting these absolutely vital creatures." },
    { day:25, emoji:"🌍", name:"Africa Day",                        type:"Cultural",    isBig:false, desc:"Celebrating the diversity, resilience, culture, and extraordinary progress of the African continent." },
    { day:31, emoji:"🚭", name:"World No Tobacco Day",              type:"Health",      isBig:false, desc:"WHO's annual call to highlight the deadly health risks of tobacco and encourage the 1.3 billion smokers to quit." },
  ],

  June: [
    { day:1,  emoji:"👶", name:"International Children's Day",      type:"Holiday",     isBig:true,  desc:"Celebrated in over 50 countries, this day champions the rights, well-being, and happiness of children everywhere." },
    { day:3,  emoji:"🚲", name:"World Bicycle Day",                 type:"Lifestyle",   isBig:false, desc:"The UN celebrates cycling as a simple, clean, affordable way to improve health, the environment, and quality of life." },
    { day:5,  emoji:"🌿", name:"World Environment Day",             type:"Holiday",     isBig:true,  desc:"The UN's principal platform for encouraging awareness and action for the protection of our precious environment." },
    { day:8,  emoji:"🌊", name:"World Oceans Day",                  type:"Environment", isBig:true,  desc:"Celebrating the ocean that covers 71% of our planet and calling for stronger protection of all marine ecosystems." },
    { day:14, emoji:"🩸", name:"World Blood Donor Day",             type:"Health",      isBig:false, desc:"Thanking the millions of volunteer blood donors who silently and selflessly save up to 3 lives with every donation." },
    { day:15, emoji:"🌻", name:"Nature Photography Day",            type:"Arts",        isBig:false, desc:"Grab your camera and capture the breathtaking beauty of the natural world — every photograph tells a unique story." },
    { day:19, emoji:"🍒", name:"National Juneteenth",               type:"Holiday",     isBig:true,  desc:"Commemorating the emancipation of enslaved African Americans in the United States on June 19, 1865." },
    { day:20, emoji:"🏠", name:"World Refugee Day",                 type:"Social",      isBig:false, desc:"The UN honors the courage and resilience of refugees who have been forced to flee their homeland worldwide." },
    { day:21, emoji:"☀️", name:"Summer Solstice",                   type:"Nature",      isBig:true,  desc:"The longest day of the year! The sun reaches its peak — a moment celebrated with festivals since ancient times." },
    { day:21, emoji:"🎵", name:"World Music Day",                   type:"Music",       isBig:true,  desc:"Fête de la Musique — free concerts fill streets worldwide as musicians celebrate the universal language of music." },
    { day:21, emoji:"🧘", name:"International Yoga Day",            type:"Health",      isBig:false, desc:"Over 300 million people practice yoga worldwide. Today, roll out your mat, breathe deeply, and find your inner peace." },
    { day:23, emoji:"🏅", name:"Olympic Day",                       type:"Sports",      isBig:false, desc:"Celebrating the Olympic spirit of excellence, respect, and friendship that transcends borders and unites humanity." },
  ],

  July: [
    { day:1,  emoji:"🍁", name:"Canada Day",                        type:"Holiday",     isBig:true,  desc:"Happy Birthday Canada! The nation celebrates Confederation in 1867 with fireworks, parades, and enormous national pride." },
    { day:4,  emoji:"🇺🇸", name:"Independence Day (USA)",            type:"Holiday",     isBig:true,  desc:"America's birthday! Fireworks explode, BBQs sizzle, and patriotic pride fills the air across the United States." },
    { day:7,  emoji:"🍫", name:"World Chocolate Day",               type:"Food",        isBig:true,  desc:"Allegedly the day chocolate arrived in Europe in 1550 — celebrate with your favorite bar, truffle, or hot cocoa." },
    { day:11, emoji:"🌍", name:"World Population Day",              type:"Social",      isBig:false, desc:"The UN draws attention to population issues and their profound impact on development and human rights globally." },
    { day:17, emoji:"😊", name:"World Emoji Day",                   type:"Technology",  isBig:false, desc:"🎉🥳🎊 The calendar emoji shows July 17! Celebrate the tiny icons that revolutionized how billions communicate daily." },
    { day:18, emoji:"✊", name:"Nelson Mandela International Day",  type:"Memorial",    isBig:true,  desc:"Honor Madiba's legacy by dedicating 67 minutes to community service — one minute for each year of his activism." },
    { day:20, emoji:"🌕", name:"Moon Day",                          type:"Science",     isBig:false, desc:"On July 20, 1969, Neil Armstrong became the first human to walk on the Moon. One small step for man..." },
    { day:22, emoji:"🥭", name:"National Mango Day",                type:"Food",        isBig:false, desc:"The king of fruits gets its royal day! Celebrate with fresh mango slices, smoothies, and mango sticky rice." },
    { day:28, emoji:"💉", name:"World Hepatitis Day",               type:"Health",      isBig:false, desc:"WHO day raising awareness about viral hepatitis, which affects an estimated 354 million people worldwide." },
    { day:30, emoji:"🕊️", name:"International Day of Friendship",  type:"Social",      isBig:false, desc:"The UN celebrates the power of friendship to bridge divides and build peace between peoples and nations." },
  ],

  August: [
    { day:1,  emoji:"🏳️", name:"World Scout Day",                   type:"Education",   isBig:false, desc:"Celebrating the global Scout movement and its 57-million-member mission to build skills and character in young people." },
    { day:8,  emoji:"🐱", name:"International Cat Day",             type:"Animals",     isBig:true,  desc:"The purr-fect holiday! Celebrate our feline overlords with extra treats, playtime, and an absolutely absurd number of photos." },
    { day:9,  emoji:"🌏", name:"International Day of Indigenous Peoples",type:"Social", isBig:false, desc:"The UN celebrates the rights, cultures, languages, and extraordinary contributions of the world's indigenous communities." },
    { day:12, emoji:"🐘", name:"World Elephant Day",                type:"Animals",     isBig:false, desc:"Raise awareness about the critical plight of African and Asian elephants and support efforts to end poaching." },
    { day:12, emoji:"🧑", name:"International Youth Day",           type:"Social",      isBig:false, desc:"Celebrating the energy and power of young people as essential partners in building a better, fairer world." },
    { day:15, emoji:"🇮🇳", name:"India Independence Day",            type:"Holiday",     isBig:true,  desc:"India celebrates 79 years of independence from British rule with flag hoisting ceremonies and national pride." },
    { day:19, emoji:"📸", name:"World Photography Day",             type:"Arts",        isBig:false, desc:"Celebrating the art of photography and the way a single image can capture emotion, history, and the human experience." },
    { day:26, emoji:"🐶", name:"International Dog Day",             type:"Animals",     isBig:true,  desc:"Every dog deserves a loving home! Celebrate man's best friend with extra walks, belly rubs, and all the treats." },
    { day:31, emoji:"🌸", name:"International Overdose Awareness Day",type:"Health",    isBig:false, desc:"The world's largest annual campaign to end overdose — remembering those lost and reducing stigma around addiction." },
  ],

  September: [
    { day:5,  emoji:"🤝", name:"International Day of Charity",      type:"Social",      isBig:false, desc:"The UN encourages charitable activities and reminds us all of the power of giving to build a more equitable world." },
    { day:7,  emoji:"👷", name:"Labor Day (USA & Canada)",           type:"Holiday",     isBig:true,  desc:"The first Monday of September — North America honors the social and economic achievements of the labor movement." },
    { day:8,  emoji:"📚", name:"International Literacy Day",        type:"Education",   isBig:false, desc:"UNESCO highlights that 773 million adults lack basic literacy skills — reading and writing are life-changing superpowers." },
    { day:10, emoji:"💚", name:"World Suicide Prevention Day",      type:"Health",      isBig:false, desc:"A global day for raising awareness and promoting action to prevent suicide. Remember: you are not alone, help is available." },
    { day:13, emoji:"🍫", name:"International Chocolate Day",       type:"Food",        isBig:false, desc:"Another excuse to eat chocolate! Today marks Milton Hershey's birthday — the man who made chocolate affordable for all." },
    { day:15, emoji:"🗳️", name:"International Day of Democracy",    type:"Social",      isBig:false, desc:"Celebrating democracy as a universal value and reminding governments everywhere to uphold democratic principles." },
    { day:16, emoji:"🌍", name:"World Ozone Day",                   type:"Environment", isBig:false, desc:"Marking the Montreal Protocol and celebrating remarkable progress in protecting the Earth's ozone layer since 1987." },
    { day:21, emoji:"🕊️", name:"International Day of Peace",        type:"Holiday",     isBig:true,  desc:"The UN dedicates this day to strengthening peace ideals — 24 hours of ceasefire and non-violence around the world." },
    { day:22, emoji:"🍂", name:"Autumn Equinox",                    type:"Nature",      isBig:true,  desc:"The first day of autumn! Days shorten, leaves turn golden and crimson, temperatures drop, and pumpkin season officially begins." },
    { day:27, emoji:"✈️", name:"World Tourism Day",                 type:"Cultural",    isBig:false, desc:"Celebrating the cultural exchange, economic impact, and pure joy that comes from exploring our magnificent world." },
    { day:28, emoji:"📖", name:"Ask a Stupid Question Day",         type:"Fun",         isBig:false, desc:"There are no stupid questions! Today is officially your day to ask anything you've always been too embarrassed to ask." },
  ],

  October: [
    { day:1,  emoji:"🌍", name:"International Day of Older Persons", type:"Social",     isBig:false, desc:"Celebrating the contributions of elderly people and raising awareness about the challenges of aging in today's world." },
    { day:1,  emoji:"🎵", name:"International Music Day",            type:"Music",       isBig:true,  desc:"A day to celebrate music in every single one of its magnificent forms — from classical to hip-hop to folk." },
    { day:2,  emoji:"🕊️", name:"Gandhi Jayanti / World Non-Violence Day",type:"Holiday",isBig:true,  desc:"Mahatma Gandhi's birthday is observed as the International Day of Non-Violence — a reminder that peace is possible." },
    { day:4,  emoji:"🐾", name:"World Animal Day",                   type:"Animals",    isBig:true,  desc:"A global day to raise the status of animals and improve welfare standards for all creatures, great and small." },
    { day:5,  emoji:"👩‍🏫", name:"World Teachers' Day",              type:"Holiday",     isBig:true,  desc:"UNESCO honors teachers worldwide — the unsung heroes who quietly shape every single generation of humanity." },
    { day:10, emoji:"💚", name:"World Mental Health Day",            type:"Health",      isBig:true,  desc:"A day for global mental health education, awareness, and advocacy — breaking down the stigma around mental illness." },
    { day:16, emoji:"🍞", name:"World Food Day",                     type:"Social",      isBig:false, desc:"FAO day raising awareness about world hunger — over 800 million people go to bed hungry every night." },
    { day:24, emoji:"🌍", name:"United Nations Day",                 type:"Holiday",     isBig:false, desc:"Commemorating the founding of the United Nations in 1945 — the world's greatest institution for peace and cooperation." },
    { day:29, emoji:"🌐", name:"World Internet Day",                 type:"Technology",  isBig:false, desc:"Celebrating the internet that has connected over 5 billion people and transformed every aspect of human life." },
    { day:31, emoji:"🎃", name:"Halloween",                          type:"Holiday",     isBig:true,  desc:"The spookiest night of the year! Dress up in costumes, carve jack-o-lanterns, trick-or-treat, and watch horror movies all night." },
  ],

  November: [
    { day:1,  emoji:"🌹", name:"All Saints' Day",                    type:"Religious",   isBig:true,  desc:"A Christian solemnity honoring all saints, known and unknown. A time of remembrance, candles, and visiting graves." },
    { day:2,  emoji:"💀", name:"Day of the Dead",                    type:"Cultural",    isBig:true,  desc:"Día de los Muertos — a vibrant Mexican celebration honoring deceased loved ones with colorful altars, marigolds, and food offerings." },
    { day:5,  emoji:"🎆", name:"Bonfire Night (Guy Fawkes Night)",   type:"Cultural",    isBig:true,  desc:"Britain lights up with fireworks and bonfires to commemorate the foiled Gunpowder Plot of 1605. Remember, remember!" },
    { day:11, emoji:"🎖️", name:"Veterans Day / Remembrance Day",    type:"Holiday",     isBig:true,  desc:"Honoring all military veterans and the fallen soldiers who sacrificed their lives to defend freedom and democracy." },
    { day:13, emoji:"😊", name:"World Kindness Day",                 type:"Lifestyle",   isBig:false, desc:"Perform at least one act of kindness today — a small gesture of compassion can create a ripple that changes lives." },
    { day:14, emoji:"💙", name:"World Diabetes Day",                 type:"Health",      isBig:false, desc:"Raising global awareness about diabetes — a chronic condition now affecting over 537 million people worldwide." },
    { day:17, emoji:"🎓", name:"International Students' Day",        type:"Education",   isBig:false, desc:"Celebrating student activism and the powerful role of young students in shaping a more just and equal world." },
    { day:20, emoji:"👶", name:"Universal Children's Day",           type:"Holiday",     isBig:true,  desc:"The UN marks the anniversary of the Convention on the Rights of the Child with advocacy and events worldwide." },
    { day:26, emoji:"🦃", name:"Thanksgiving Day (USA)",             type:"Holiday",     isBig:true,  desc:"The fourth Thursday of November — Americans gather with family over turkey, stuffing, and gratitude for life's blessings." },
    { day:27, emoji:"🛍️", name:"Black Friday",                       type:"Shopping",    isBig:true,  desc:"The world's biggest shopping day — massive sales online and in stores. The unofficial start of the Christmas shopping season." },
    { day:30, emoji:"🏴󠁧󠁢󠁳󠁣󠁴󠁿", name:"St. Andrew's Day",                 type:"Cultural",    isBig:false, desc:"Scotland's national day celebrating their patron saint with ceilidhs, Highland games, whisky, and fierce national pride." },
  ],

  December: [
    { day:1,  emoji:"❤️", name:"World AIDS Day",                     type:"Health",      isBig:true,  desc:"Raising awareness about HIV/AIDS globally, honoring those we've lost, and calling for an end to this epidemic." },
    { day:3,  emoji:"♿", name:"International Day of Persons with Disabilities",type:"Social",isBig:false,desc:"Celebrating the rights and achievements of people with disabilities and promoting full inclusion in society." },
    { day:5,  emoji:"🤝", name:"International Volunteer Day",        type:"Social",      isBig:false, desc:"Honoring 1 billion volunteers worldwide who generously give their time and talents to make the world a better place." },
    { day:10, emoji:"🕊️", name:"Human Rights Day",                   type:"Holiday",     isBig:true,  desc:"Commemorating the 1948 Universal Declaration of Human Rights — still the most translated document on Earth after the Bible." },
    { day:18, emoji:"🌐", name:"Arabic Language Day",                type:"Cultural",    isBig:false, desc:"Celebrating Arabic — one of the world's oldest and most beautiful languages, spoken by over 420 million people." },
    { day:21, emoji:"❄️", name:"Winter Solstice",                    type:"Nature",      isBig:true,  desc:"The shortest day of the year and the promise of returning light. Celebrated with fires, festivals, and feasts since ancient times." },
    { day:24, emoji:"🎅", name:"Christmas Eve",                      type:"Holiday",     isBig:true,  desc:"The magical night before Christmas! Hang stockings, leave cookies for Santa, wrap last-minute gifts, and feel the wonder." },
    { day:25, emoji:"🎄", name:"Christmas Day",                      type:"Holiday",     isBig:true,  desc:"The most celebrated holiday on Earth! Exchange gifts, share a feast, attend midnight mass, and spread love and goodwill to all." },
    { day:26, emoji:"🕎", name:"Kwanzaa Begins",                     type:"Cultural",    isBig:true,  desc:"A week-long celebration honoring African heritage in African-American culture, running from December 26 through January 1." },
    { day:26, emoji:"🎁", name:"Boxing Day",                         type:"Holiday",     isBig:true,  desc:"A public holiday in the UK, Canada, and Australia — traditionally a day to give gifts to those less fortunate." },
    { day:31, emoji:"🥂", name:"New Year's Eve",                     type:"Holiday",     isBig:true,  desc:"The world counts down together with fireworks and champagne! Say goodbye to 2026 and welcome 2027 with open arms." },
  ],
};

// ── Month order ──────────────────────────────────────────────
const monthOrder = ["January","February","March","April","May","June","July","August","September","October","November","December"];

// ── State ────────────────────────────────────────────────────
let activeBrowseMonth = null;
let searchQuery       = "";
let activeCategory    = "All";

// ── Helpers ──────────────────────────────────────────────────
function getTodayEntry() {
  const now   = new Date();
  const month = now.toLocaleString("en-US", { month:"long" });
  const day   = now.getDate();
  return (yearData[month] || []).filter(e => e.day === day);
}

function getThisWeekEntries() {
  const results = [];
  for (let offset = 1; offset <= 7; offset++) {
    const d     = new Date(); d.setDate(d.getDate() + offset);
    const month = d.toLocaleString("en-US", { month:"long" });
    const day   = d.getDate();
    const label = d.toLocaleDateString("en-US", { weekday:"short", month:"short", day:"numeric" });
    (yearData[month] || []).filter(e => e.day === day).forEach(e => results.push({ ...e, dateLabel: label }));
  }
  return results;
}

function getTodayFormatted() {
  return new Date().toLocaleDateString("en-US", { weekday:"long", year:"numeric", month:"long", day:"numeric" });
}

function getAllCategories() {
  const cats = new Set();
  Object.values(yearData).forEach(days => days.forEach(e => cats.add(e.type)));
  return ["All","Big Events", ...Array.from(cats).sort()];
}

// ── Render: Today ────────────────────────────────────────────
function renderToday() {
  document.getElementById("todayDate").textContent = getTodayFormatted();
  const grid    = document.getElementById("todayGrid");
  const entries = getTodayEntry();
  grid.innerHTML = "";
  if (!entries.length) {
    grid.innerHTML = `<p class="empty-msg">No special days recorded for today — check the full year calendar below!</p>`;
    return;
  }
  entries.forEach((e, i) => {
    const card = document.createElement("div");
    card.className = "day-card" + (e.isBig ? " big-event" : "");
    card.style.animationDelay = `${i * 0.07}s`;
    card.innerHTML = `
      ${e.isBig ? '<span class="big-badge">⭐ Major Event</span>' : ""}
      <span class="day-emoji">${e.emoji}</span>
      <div class="day-name">${e.name}</div>
      <span class="day-type-tag">${e.type}</span>
      <div class="day-desc">${e.desc}</div>
    `;
    grid.appendChild(card);
  });
}

// ── Render: This Week ────────────────────────────────────────
function renderWeek() {
  const grid    = document.getElementById("weekGrid");
  const entries = getThisWeekEntries().slice(0, 12);
  grid.innerHTML = "";
  if (!entries.length) {
    grid.innerHTML = `<p class="empty-msg">No special days found for the coming week.</p>`;
    return;
  }
  entries.forEach((e, i) => {
    const card = document.createElement("div");
    card.className = "week-card" + (e.isBig ? " big-event" : "");
    card.style.animationDelay = `${i * 0.06}s`;
    card.innerHTML = `
      <span class="week-day-label">${e.dateLabel}</span>
      <span class="week-emoji">${e.emoji}</span>
      <div class="week-name">${e.name}</div>
      <div class="week-type">${e.type}</div>
      ${e.isBig ? '<span class="big-badge-sm">⭐ Major</span>' : ""}
    `;
    grid.appendChild(card);
  });
}

// ── Render: Full Year Calendar ───────────────────────────────
function renderCalendar() {
  const container  = document.getElementById("calendarContainer");
  container.innerHTML = "";
  const hasFilter  = searchQuery !== "" || activeCategory !== "All";

  monthOrder.forEach(month => {
    const days     = yearData[month] || [];
    const filtered = days.filter(e => {
      const matchCat    = activeCategory === "All"
                       || (activeCategory === "Big Events" && e.isBig)
                       || e.type === activeCategory;
      const q           = searchQuery.toLowerCase();
      const matchSearch = q === ""
                       || e.name.toLowerCase().includes(q)
                       || e.type.toLowerCase().includes(q)
                       || e.desc.toLowerCase().includes(q);
      return matchCat && matchSearch;
    });

    if (hasFilter && filtered.length === 0) return;

    const isOpen     = activeBrowseMonth === month || hasFilter;
    const section    = document.createElement("div");
    section.className = "month-section";
    section.innerHTML = `
      <div class="month-header" onclick="toggleMonth('${month}')">
        <span class="month-name">${month}</span>
        <span class="month-count">${filtered.length} day${filtered.length !== 1 ? "s" : ""}</span>
        <span class="month-chevron">${isOpen ? "▲" : "▼"}</span>
      </div>
      <div class="month-body ${isOpen ? "open" : ""}">
        <div class="month-grid" id="grid-${month}"></div>
      </div>
    `;
    container.appendChild(section);

    if (isOpen) {
      const grid = section.querySelector(`#grid-${month}`);
      filtered.forEach((e, i) => {
        const card = document.createElement("div");
        card.className = "cal-card" + (e.isBig ? " big-event" : "");
        card.style.animationDelay = `${i * 0.04}s`;
        card.innerHTML = `
          ${e.isBig ? '<span class="big-badge-sm">⭐ Major</span>' : ""}
          <div class="cal-day-num">${month.slice(0,3).toUpperCase()} ${e.day}</div>
          <span class="cal-emoji">${e.emoji}</span>
          <div class="cal-name">${e.name}</div>
          <span class="cal-type">${e.type}</span>
          <div class="cal-desc">${e.desc}</div>
        `;
        grid.appendChild(card);
      });
    }
  });

  if (!container.children.length) {
    container.innerHTML = `<p class="empty-msg" style="text-align:center;padding:60px;">😔 No results found. Try a different search or filter.</p>`;
  }
}

function toggleMonth(month) {
  activeBrowseMonth = activeBrowseMonth === month ? null : month;
  renderCalendar();
}

// ── Render: Category Filters ─────────────────────────────────
function renderFilters() {
  const container = document.getElementById("categoryFilters");
  container.innerHTML = "";
  getAllCategories().forEach(cat => {
    const btn = document.createElement("button");
    btn.className = "filter-btn" + (cat === activeCategory ? " active" : "");
    btn.textContent = cat;
    btn.onclick = () => { activeCategory = cat; renderFilters(); renderCalendar(); };
    container.appendChild(btn);
  });
}

// ── Search ───────────────────────────────────────────────────
function handleSearch() {
  searchQuery = document.getElementById("searchInput").value.trim();
  renderCalendar();
  if (searchQuery) document.getElementById("calendar").scrollIntoView({ behavior:"smooth" });
}

function resetAll() {
  searchQuery = ""; activeCategory = "All"; activeBrowseMonth = null;
  document.getElementById("searchInput").value = "";
  renderFilters(); renderCalendar();
}

// ── Init ─────────────────────────────────────────────────────
function init() {
  renderToday();
  renderWeek();
  renderFilters();
  renderCalendar();
  document.getElementById("searchInput")
    .addEventListener("keyup", e => { if (e.key === "Enter") handleSearch(); });
}

document.addEventListener("DOMContentLoaded", init);
