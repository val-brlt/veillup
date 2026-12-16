"use strict";

const demoTopics = ["IA", "Développement logiciel", "Infrastructure", "Sécurité"];
const demoDate = new Date("2026-12-16T12:00:00+01:00");
const demoSources = [
  {
    id: "origin",
    author: "Cloudflare",
    topic: "Infrastructure",
    title: "What happens when an origin stops responding?",
    description: "How a network can keep serving requests while an origin recovers.",
    published: "2026-12-16T09:00:00+01:00",
    lang: "en",
    image: "assets/origin.png",
    imageAlt: "Une allée entre des baies de serveurs, éclairée par des voyants bleus.",
    chapters: [
      {
        title: "When a request misses the cache",
        paragraphs: [
          "A request that reaches the edge does not always need to travel to the origin. If a valid cached response is already available, the edge can return it immediately. When the request misses the cache, the edge needs a response from the origin.",
          "The distinction becomes visible during an incident. A popular image may keep loading from cache while a request for a personalised page waits for a new response. Two requests that look alike from the browser can therefore experience very different delays.",
          "Operators start by separating cache hits from requests that reached the origin. The breakdown shows where to look for evidence: at the edge, along the network path, or in the origin service itself.",
          "A timeout alone tells us where the wait ended. Comparing timing across the affected requests tells us where that wait began. This is the difference between measuring the symptom and finding the bottleneck.",
          "Keeping the same request identifier across the route makes that comparison possible. It lets an engineer connect an edge error to a single origin log entry without guessing from timestamps alone."
        ]
      },
      {
        title: "What the edge can still serve",
        paragraphs: [
          "While the origin recovers, an edge may continue to return cached responses that are eligible under the publisher’s policy. A static illustration and a personalised account page call for different policies even when they share the same domain.",
          "A useful incident dashboard keeps successful cache hits separate from requests blocked by the outage. A page that looks healthy from one region may still fail from another if the two regions have different cached entries."
        ]
      },
      {
        title: "Bringing the origin back",
        paragraphs: [
          "When the origin responds again, operators check that new requests are completing before increasing the request rate. Tracking errors and timing in parallel helps distinguish a brief recovery from a stable one.",
          "After the incident, the important record is which responses stayed available and why. That record helps the next team decide which content benefits from caching and which should always come directly from the service."
        ]
      }
    ]
  },
  {
    id: "paint",
    author: "Mozilla",
    topic: "Développement logiciel",
    title: "What the browser does before the first paint",
    description: "A walkthrough from the first HTML bytes to the first visible frame.",
    published: "2026-12-15T16:30:00+01:00",
    lang: "en",
    paragraphs: [
      "The first visible frame begins as a stream of HTML. The browser builds a representation of the document as bytes arrive, discovering resources such as stylesheets along the way.",
      "Before painting, the browser resolves which rules apply and computes the dimensions and positions of the visible boxes. It can then turn the resulting layout into drawing commands.",
      "A measurement of the first frame says when a user saw something. Looking at the resource and layout work leading up to that frame helps explain how to make the wait shorter."
    ]
  },
  {
    id: "vectors",
    author: "PyTorch",
    topic: "IA",
    title: "A small guide to comparing vector search results",
    description: "A practical note on choosing examples and inspecting ranking changes.",
    published: "2026-12-14T14:00:00+01:00",
    lang: "en"
  },
  {
    id: "index",
    author: "PostgreSQL",
    topic: "Développement logiciel",
    title: "When an index stops being the fastest way to find the rows you need",
    published: "2026-12-12T10:00:00+01:00",
    lang: "en"
  },
  {
    id: "tokens",
    author: "Mozilla",
    topic: "Sécurité",
    title: "Que se passe-t-il quand une session expire pendant la saisie d’un formulaire ?",
    description: "Quelques précautions pour préserver la saisie et guider le retour à la session.",
    published: "2026-12-09T12:00:00+01:00",
    lang: "fr"
  },
  {
    id: "cache",
    author: "Cloudflare",
    topic: "Infrastructure",
    title: "What changing a cache policy does to a busy service",
    description: "Tracing a policy change across the edge and the origin.",
    published: "2026-12-16T11:00:00+01:00",
    lang: "en"
  }
];

function sourceAddress(source) {
  return new URL("source.html#" + source.id, window.location.href).href;
}

function publicationDate(source) {
  const date = new Date(source.published);
  const hours = Math.floor((demoDate - date) / 3600000);
  if (hours < 1) return "À l’instant";
  if (hours < 24 && date.getDate() === demoDate.getDate()) return "Il y a " + hours + (hours === 1 ? " heure" : " heures");
  if (hours < 36 && date.getDate() !== demoDate.getDate()) return "Hier";
  return date.toLocaleDateString("fr-FR", { day: "numeric", month: "long", year: "numeric", timeZone: "Europe/Paris" });
}
