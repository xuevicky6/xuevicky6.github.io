// data/projects.js: all of your project info lives in this one file.
// Both the homepage cards and each project's own page read from here,
// so you only edit things in one place.
//
// For each project:
//   slug      the address of its page: /projects/<slug>
//   title     the project name
//   category  used by the filter chips (UX/UI, Games, Web, Digital art)
//   thumb     the picture shown on the project card
//   thumbAlt  a description of that picture for screen readers
//   thumbRatio  optional shape for the card picture, like '4 / 3' or '1 / 1'
//   thumbPosition  optional: which part of the picture to keep when cropped
//   description  the short text that fades in when you hover over the card
//   cover     the big picture OR video at the top of the project's page.
//             For a video use { video: '/videos/x.mp4', poster: '/images/x.jpg', label: '...' }
//   details   a few label/value rows (role, team, tools...), optional
//   sections  the story: each has a heading, paragraphs of text, and
//             optional images (src, alt, width, height, size).
//             size can be 'phone', 'small' or 'long' to control how big
//             the image shows; leave it out for full width.

export const projects = [
  // ---------------------------------------------------------------
  {
    slug: 'sleep-cycle',
    title: 'Sleep Cycle App',
    pageTitle: 'Sleep Cycle App Prototype',
    category: 'UX/UI',
    thumb: '/images/sleep-cycle.png',
    thumbRatio: '1 / 2', // same shape as the other phone cards
    thumbAlt:
      'Sleep Cycle app welcome screen with the tagline "Track, rest, & wake up feeling refreshed" and Log in and Sign up buttons',
    description:
      'This project explored how a mobile app could help users not just get sleep, but feel more rested when they wake up.',
    cover: {
      src: '/images/sleep-cycle.png',
      alt: 'Sleep Cycle app welcome screen with the tagline "Track, rest, & wake up feeling refreshed" and Log in and Sign up buttons',
      width: 460,
      height: 846,
    },
    details: [
      { label: 'Role', value: 'Planning, low-fidelity wireframes, inspiration board, Figma wireframing' },
      { label: 'Team', value: '3-person project' },
      { label: 'Tools', value: 'Figma' },
    ],
    sections: [
      {
        heading: 'Overview',
        text: [
          'This project explored how a mobile app could help users not just get sleep, but feel more rested when they wake up. Our team focused on the gap between being rested and feeling rested, and designed a concept that combined sleep cycle planning with bedtime support tools like meditation, calming sounds, and journaling. We wanted the experience to feel informative, supportive, and easy to use at night.',
        ],
        images: [
          {
            src: '/images/projects/sleep-title.png',
            alt: 'Sleep Cycle title screen reading "From being rested to feeling rested."',
            width: 332,
            height: 272,
            size: 'small',
          },
        ],
      },
      {
        heading: 'Problem',
        text: [
          'Many people struggle not only with getting enough sleep, but with waking up still feeling tired. Our team explored how better awareness of sleep cycles, nap timing, and bedtime habits could support a stronger sense of restedness. The concept was built around helping users plan sleep more intentionally and create a better wind-down routine.',
        ],
      },
      {
        heading: 'Key design decisions',
        // Each decision is its own small block with a title, text and images.
        decisions: [
          {
            title: 'Calming visual style',
            text: 'We used a darker, low-brightness palette to better suit nighttime use. This choice was influenced by research around light exposure before sleep and helped the interface feel softer and more restful.',
            images: [
              {
                src: '/images/projects/sleep-calm.png',
                alt: 'Sleep Cycle home screen in a dark purple and gold palette with a "Good morning" sleep goal pop-up',
                width: 748,
                height: 1150,
                size: 'phone',
              },
            ],
          },
          {
            title: 'Meditation and sounds',
            text: 'We included meditation and calming sounds to support the transition into sleep, not just sleep tracking. This made the app feel more helpful during the bedtime routine itself.',
            images: [
              {
                src: '/images/projects/sleep-sounds.png',
                alt: 'Sounds page with a featured guided meditation and rows of guided meditation and noise albums',
                width: 436,
                height: 966,
                size: 'phone',
              },
              {
                src: '/images/projects/sleep-journal.png',
                alt: 'Journal page with a new entry box, suggested prompts, and recommended sounds',
                width: 458,
                height: 1028,
                size: 'phone',
              },
            ],
          },
          {
            title: 'Educational content',
            text: 'We added research-based information and “read more” sections to make the experience feel more credible and informative. This helped explain why the app recommended certain sleep habits and nap lengths.',
            images: [
              {
                src: '/images/projects/sleep-educational.png',
                alt: 'Journal screen with an expanded "read more" section about how journaling before bed helps sleep',
                width: 462,
                height: 1012,
                size: 'phone',
              },
            ],
          },
          {
            title: 'Personalized sleep guidance',
            text: 'The app let users choose sleep goals and view recommended sleep cycles based on their profile. This made the experience feel more practical and tailored to individual needs.',
          },
        ],
      },
      {
        heading: 'Wireframing',
        text: [
          'I helped create early Figma screens to organize the app structure and start defining the visual direction.',
          'We used a scrolling layout to make the content easier to browse in a relaxed, low-effort way. This worked well for presenting multiple bedtime tools in one flow.',
        ],
        images: [
          {
            src: '/images/projects/sleep-wireframes.png',
            alt: 'Low-fidelity wireframes for the home, sounds, and calendar pages of the Sleep Cycle app',
            width: 1130,
            height: 436,
          },
        ],
      },
      {
        heading: 'Final concept and reflection',
        text: [
          'The final prototype presented a mobile app that combined sleep timing support with pre-bed tools in one place. Looking back, I would further refine the navigation, strengthen the personalization, and push the educational features to feel even more integrated into the experience.',
        ],
        images: [
          {
            src: '/images/projects/sleep-final.png',
            alt: 'Row of final Sleep Cycle screens: sign up, account creation, home, sleep goal, sounds, and journal',
            width: 1046,
            height: 318,
          },
        ],
      },
    ],
  },

  // ---------------------------------------------------------------
  {
    slug: 'bai-wei-eats',
    title: 'Bai Wei Eats',
    pageTitle: 'Bai Wei Eats Website Mockup',
    category: 'UX/UI',
    thumb: '/images/bai-wei-eats.png',
    thumbRatio: '1 / 2', // same shape as the other phone cards
    thumbAlt:
      'Bai Wei Eats app home screen showing four noodle kit flavors under the heading "Taste the tradition"',
    description:
      'A Shopify website for Bai Wei Eats, a cross-bridge noodle startup.',
    cover: {
      src: '/images/projects/baiwei-story-hero.jpg',
      alt: 'Hand-drawn illustration from the Bai Wei story page: a woman pouring hot broth over noodles, with a short story caption beside her',
      width: 1400,
      height: 765,
    },
    sections: [
      {
        heading: 'Overview',
        text: [
          'A Shopify website for Bai Wei Eats, a cross-bridge noodle startup. I collaborated with a brand designer to create a cohesive layout, and designed an illustrated story experience meant to be discovered by scanning a QR code on packaging.',
        ],
      },
      {
        heading: 'Process',
        text: [
          'I referenced existing Shopify food and lifestyle brands to understand what made them feel polished and trustworthy. I received super helpful feedback from Bai Wei’s brand designer along the way and used basic css to build the layout.',
        ],
        images: [
          {
            src: '/images/projects/baiwei-references.png',
            alt: 'Two reference brands: a bold black and yellow Immi logo and a Mila soup dumplings package',
            width: 1054,
            height: 656,
          },
        ],
      },
      {
        heading: 'A challenge',
        text: [
          'My initial design direction used jade green for the background which felt heavy for a food brand. Working alongside a brand designer, we shifted toward a simpler, lighter palette that felt more approachable and appetizing while staying true to the brand’s identity.',
        ],
        images: [
          {
            src: '/images/projects/baiwei-website.jpg',
            alt: 'Full-length mockup of the Bai Wei Eats website with a preorder banner, noodle kit flavors, brand story sections, and a sign-up footer',
            width: 1200,
            height: 3216,
            size: 'long',
          },
        ],
      },
      {
        heading: 'The story page',
        text: [
          'One of my favorite parts of this project was designing an illustrated story page about the origins of cross-bridge noodles. The idea is that customers can scan a QR code on their packaging while eating and are taken to a page where they can scroll through the illustrated story. I drew the illustrations for this experience by hand because we decided this would give the website a more personal look.',
        ],
        images: [
          {
            src: '/images/projects/baiwei-story-page.png',
            alt: 'The full illustrated story page: a scholar, his wife carrying soup across a long bridge, and a final bowl of cross-bridge noodles',
            width: 520,
            height: 1158,
            size: 'long',
          },
        ],
      },
    ],
  },

  // ---------------------------------------------------------------
  {
    slug: 'bubble-game',
    title: 'Bubble Game',
    pageTitle: 'Bubble Game',
    category: 'Games',
    thumb: '/images/bubble-game.png',
    thumbRatio: '1 / 2', // same shape as the other phone cards
    thumbAlt:
      'Bubble Game on a phone, with shiny soap bubbles floating over a soft green background',
    description:
      'A game built in 48 hours at Boston Global Game Jam 2025 around the theme of \u201cbubbles.\u201d',
    cover: {
      video: '/videos/bubble-game.mp4',
      poster: '/images/projects/bubble-gameplay.png',
      label: 'Bubble Game gameplay: players pop shiny soap bubbles while the music grows more layered with each click',
    },
    sections: [
      {
        heading: 'Overview',
        text: [
          'A game built in 48 hours at Boston Global Game Jam 2025 around the theme of “bubbles.” Our team created a peaceful, sensory experience where players pop bubbles as music grows more layered and intense with each click. I contributed 2D asset illustration, animation, and the overall visual direction of the game.',
        ],
      },
      {
        heading: 'What I learned',
        text: [
          'The short time frame taught me a lot about scoping quickly and making design decisions in limited time.',
        ],
      },
    ],
  },

  // ---------------------------------------------------------------
  {
    slug: 'murder-at-the-masquerade',
    title: 'Murder at the Masquerade',
    pageTitle: 'Murder at the Masquerade',
    category: 'Games',
    thumb: '/images/projects/masquerade-poster.jpg',
    thumbAlt:
      'Pixel-art game screen: a parchment note from the assassin leader reading "Here\u2019s a knife. I heard you have a special ability that will come into use. You know what you have to do."',
    thumbRatio: '4 / 3',
    description:
      'A narrative game built in 48 hours for a game jam around the theme of \u201cmask.\u201d Players take on the role of a hitman working through a hit list at a masquerade party, assassinating targets and assuming their identity to progress. I contributed 2D background art and helped with early game planning.',
    cover: {
      video: '/videos/murder-at-the-masquerade.mp4',
      poster: '/images/projects/masquerade-poster.jpg',
      label: 'Murder at the Masquerade gameplay trailer: a pixel-art narrative game set at a masquerade party',
    },
    details: [
      { label: 'Time', value: '48 hours (game jam)' },
      { label: 'Role', value: '2D background art, early game planning' },
    ],
    sections: [
      {
        heading: 'Overview',
        text: [
          'A narrative game built in 48 hours for a game jam around the theme of \u201cmask.\u201d Players take on the role of a hitman working through a hit list at a masquerade party, assassinating targets and assuming their identity to progress. I contributed 2D background art and helped with early game planning.',
        ],
      },
    ],
  },

  // ---------------------------------------------------------------
  {
    slug: 'cozify',
    title: 'Cozify',
    pageTitle: 'Cozify',
    category: 'Games',
    thumb: '/images/projects/cozify-town.gif',
    thumbAlt:
      'Animated street scene from Cozify: a gray-toned town with a coffee shop, a bakery, trees, benches and lamp posts on a warm cream background',
    thumbRatio: '1 / 1',
    thumbPosition: '22% 50%',
    description:
      'A solo-built prototype game made in Python. Cozify is a cozy, open-ended experience designed around mental wellness. Players can wander a small town, visit bakeries, feed ducks, and help neighbors. Every act of kindness lights the town up a little more.',
    cover: {
      src: '/images/projects/cozify-town.gif',
      alt: 'Animated street scene from Cozify: a gray-toned town with a coffee shop, a bakery, trees, benches and lamp posts on a warm cream background',
      width: 4000,
      height: 600,
    },
    details: [
      { label: 'Team', value: 'Solo project' },
      { label: 'Tools', value: 'Python' },
    ],
    sections: [
      {
        heading: 'Overview',
        text: [
          'A solo-built prototype game made in Python. Cozify is a cozy, open-ended experience designed around mental wellness. Players can wander a small town, visit bakeries, feed ducks, and help neighbors. Every act of kindness lights the town up a little more.',
        ],
      },
    ],
  },
];

// Finds one project by its slug (used by the project page).
export function getProject(slug) {
  return projects.find((p) => p.slug === slug);
}
