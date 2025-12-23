import { Lesson } from '../types';

export const lessons: Lesson[] = [
  {
    id: 1,
    title: "The Syntax",
    intro: "Welcome to Cyber Academy. \nWe talk to computers using Tags. \nTags create Elements.",
    topicTitle: "Tags & Elements",
    conceptCards: [
      { title: "The Tag", text: "Commands inside < brackets >." },
      { title: "The Element", text: "Start Tag + Content + End Tag." },
      { title: "The Slash", text: "Closing tags must have a / slash." }
    ],
    analogy: "Think of a Hamburger 🍔. \n<bun> is the opening tag. \nThe meat is the content. \n</bun> is the closing tag.",
    codeExample: `<b>I am Bold</b>
<u>I am Underlined</u>
<i>I am Italic</i>`,
    codeExplanationPoints: [
      "<b> makes text bold.",
      "<u> makes text underlined.",
      "You must close what you open."
    ],
    challengeTitle: "Power Up!",
    challengeInstructions: "Make the word 'Power' bold. \nUse the <b> tag around it.",
    placeholderCode: "<!-- Make 'Power' bold -->\nPower",
    validationKeywords: ["<b", "</b>", "power"],
    heroImage: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&q=80&w=2070"
  },
  {
    id: 2,
    title: "The Skeleton",
    intro: "We know the syntax. \nNow let's build the body. \nFirst, we need the bones.",
    topicTitle: "HTML Structure",
    conceptCards: [
      { title: "The Bones", text: "HTML is the skeleton of a website." },
      { title: "Structure Only", text: "It is not the colors or the style." },
      { title: "The Foundation", text: "Every website needs HTML to exist." }
    ],
    analogy: "Think of a human body 💀. \nWithout a skeleton, you would be jelly. \nHTML holds everything together.",
    codeExample: `<!DOCTYPE html>
<html>
  <body>
    <h1>Hello World</h1>
  </body>
</html>`,
    codeExplanationPoints: [
      "<html> is the big container.",
      "<body> holds the visible content.",
      "Tags look like <this>."
    ],
    challengeTitle: "Build the Bones!",
    challengeInstructions: "Type the skeleton code. \nYou need an <html> tag. \nAnd a <body> tag inside it.",
    placeholderCode: "<!-- Type the skeleton tags here -->\n",
    validationKeywords: ["<html", "<body", "</html>", "</body>"],
    heroImage: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&q=80&w=2070"
  },
  {
    id: 3,
    title: "Big Titles",
    intro: "We have the bones. \nNow let's speak! \nWe need big titles and stories.",
    topicTitle: "Headings & Text",
    conceptCards: [
      { title: "Headings (h1)", text: "Use <h1> for the biggest title." },
      { title: "Subtitles (h2)", text: "Use <h2> for smaller titles." },
      { title: "Paragraphs (p)", text: "Use <p> for normal text blocks." }
    ],
    analogy: "Think of a Newspaper 📰. \nThe big text is the Headline (h1). \nThe story text is the Paragraph (p).",
    codeExample: `<h1>My Life</h1>
<p>I like pizza.</p>
<h2>Hobbies</h2>
<p>Gaming is fun.</p>`,
    codeExplanationPoints: [
      "<h1> makes text HUGE.",
      "<p> makes text normal.",
      "Always close tags with </>."
    ],
    challengeTitle: "Write Your Bio!",
    challengeInstructions: "Write an <h1> with your name. \nAdd a <p> with your hobby.",
    placeholderCode: "<!-- Write a headline and a paragraph -->\n",
    validationKeywords: ["<h1", "</h1>", "<p", "</p>"],
    heroImage: "https://images.unsplash.com/photo-1516259762381-22954d7d3ad2?auto=format&fit=crop&q=80&w=2089"
  },
  {
    id: 4,
    title: "Magic Portals",
    intro: "Websites are connected. \nWe need to jump between them. \nLet's build a portal.",
    topicTitle: "Links (Anchor Tags)",
    conceptCards: [
      { title: "The Tag", text: "We use the <a> tag for links." },
      { title: "The Destination", text: "href='...' tells it where to go." },
      { title: "The Text", text: "The words inside are clickable." }
    ],
    analogy: "Think of a Teleporter 🌀. \nYou step on it (Click). \nZAP! You are somewhere else.",
    codeExample: `<a href="https://google.com">Go to Google</a>
<a href="https://youtube.com">Watch Videos</a>`,
    codeExplanationPoints: [
      "'a' stands for Anchor.",
      "'href' is the website address.",
      "Click the text to jump."
    ],
    challengeTitle: "Create a Portal!",
    challengeInstructions: "Make a link to 'https://example.com'. \nMake the text say 'Click Me'.",
    placeholderCode: "<!-- Create your link here -->\n",
    validationKeywords: ["<a", "href=", "</a>", "example.com"],
    heroImage: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&q=80&w=2072"
  },
  {
    id: 5,
    title: "Stickers & Pics",
    intro: "Text is boring. \nPictures are cool. \nLet's add some images.",
    topicTitle: "Images (img)",
    conceptCards: [
      { title: "The Image Tag", text: "Use <img> to show a picture." },
      { title: "No Closing", text: "It does not need a closing tag." },
      { title: "The Source", text: "src='...' finds the picture file." }
    ],
    analogy: "Think of a Sticker 💻. \nYou just peel it and stick it. \nThe 'src' is the sticker design.",
    codeExample: `<img src="dog.jpg" alt="A cute puppy" />
<img src="https://images.unsplash.com/photo-1535376472810-5d229c65da09?w=300" alt="Cyber Eye" />`,
    codeExplanationPoints: [
      "'src' is the image link.",
      "'alt' describes the image.",
      "It shows up instantly."
    ],
    challengeTitle: "Show a Pic!",
    challengeInstructions: "Add an <img> tag. \nUse 'https://picsum.photos/200' as the source.",
    placeholderCode: "<!-- Add your image tag here -->\n",
    validationKeywords: ["<img", "src=", "alt="],
    heroImage: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&q=80&w=1964"
  },
  {
    id: 6,
    title: "The List",
    intro: "Let's organize things. \nWe need a list. \nLike a grocery list.",
    topicTitle: "Lists (ul & ol)",
    conceptCards: [
      { title: "Bullet Points", text: "Use <ul> for dots." },
      { title: "Numbers", text: "Use <ol> for 1, 2, 3." },
      { title: "Items", text: "Use <li> for each item." }
    ],
    analogy: "Grocery List 🛒 = No Order (ul). \nTop 10 High Scores 🏆 = Ordered (ol).",
    codeExample: `<ul>
  <li>Pizza 🍕</li>
  <li>Tacos 🌮</li>
</ul>

<ol>
  <li>Wake up</li>
  <li>Win</li>
</ol>`,
    codeExplanationPoints: [
      "ul = Unordered List.",
      "ol = Ordered List.",
      "li = List Item."
    ],
    challengeTitle: "Make a List!",
    challengeInstructions: "Create a bullet list (<ul>). \nAdd two items (<li>) inside.",
    placeholderCode: "<!-- Create a list of your favorite foods -->\n",
    validationKeywords: ["<ul", "</ul>", "<li", "</li>"],
    heroImage: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=2070"
  }
];