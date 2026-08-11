import { useEffect, useMemo, useRef, useState } from "react";
import {
  FaComments,
  FaPaperPlane,
  FaRobot,
  FaTimes,
} from "react-icons/fa";
import products from "../data/products";
import "./ChatBot.css";

const categories = [
  "Ceiling Lights",
  "Wall Lights",
  "Lamps",
  "LED Lights",
  "Outdoor Lights",
  "Fans",
  "Home Accents",
  "Offers",
];

const normalize = (value = "") =>
  value
    .toLowerCase()
    .replace(/[^a-z0-9$., ]/g, " ")
    .replace(/\s+/g, " ")
    .trim();

const parsePrice = (price = "") =>
  Number(String(price).replace(/[$,]/g, ""));

const formatProduct = (product) =>
  `${product.title} — ${product.price} — ${
    product.available ? "In Stock" : "Out of Stock"
  }`;

function findProduct(query) {
  const normalizedQuery = normalize(query);

  const exact = products.find(
    (product) => normalize(product.title) === normalizedQuery
  );
  if (exact) return exact;

  const titleMatch = products.find((product) =>
    normalizedQuery.includes(normalize(product.title))
  );
  if (titleMatch) return titleMatch;

  const words = normalizedQuery
    .split(" ")
    .filter((word) => word.length > 2);

  let bestProduct = null;
  let bestScore = 0;

  products.forEach((product) => {
    const titleWords = normalize(product.title).split(" ");
    const score = words.filter((word) => titleWords.includes(word)).length;

    if (score > bestScore) {
      bestScore = score;
      bestProduct = product;
    }
  });

  return bestScore > 0 ? bestProduct : null;
}

function findRelevantProducts(query, limit = 8) {
  const normalizedQuery = normalize(query);
  if (!normalizedQuery) return [];

  const exact = products.find(
    (product) => normalize(product.title) === normalizedQuery
  );
  if (exact) return [exact];

  const directMatches = products.filter(
    (product) =>
      normalize(product.title).includes(normalizedQuery) ||
      normalize(product.category).includes(normalizedQuery) ||
      normalize(product.material).includes(normalizedQuery) ||
      normalize(product.subCategory || "").includes(normalizedQuery)
  );
  if (directMatches.length) return directMatches.slice(0, limit);

  const terms = normalizedQuery.split(" ").filter((word) => word.length > 2);

  const scoredProducts = products
    .map((product) => {
      const title = normalize(product.title);
      const category = normalize(product.category);
      const material = normalize(product.material);
      const subCategory = normalize(product.subCategory || "");
      const desc = normalize(product.desc || "");
      const score = terms.reduce((sum, term) => {
        if (title.includes(term)) return sum + 5;
        if (category.includes(term)) return sum + 3;
        if (material.includes(term)) return sum + 3;
        if (subCategory.includes(term)) return sum + 2;
        if (desc.includes(term)) return sum + 1;
        return sum;
      }, 0);
      return { product, score };
    })
    .filter(({ score }) => score > 0)
    .sort((a, b) => b.score - a.score)
    .map(({ product }) => product);

  return [...new Set(scoredProducts)].slice(0, limit);
}

function formatProductList(list) {
  return list.map(formatProduct).join("\n");
}

function getPriceLimit(query) {
  const normalized = normalize(query);

  const match = normalized.match(
    /(?:under|below|less than|up to|maximum|max)\s*\$?\s*([\d,]+(?:\.\d+)?)/
  );

  return match ? Number(match[1].replace(/,/g, "")) : null;
}

function getCategory(query) {
  const normalized = normalize(query);
  return categories.find((category) =>
    normalized.includes(normalize(category))
  );
}

function getMaterial(query) {
  const materials = [
    "Brass",
    "Crystal",
    "Glass",
    "Aluminum",
    "Steel",
    "Oak",
    "Ceramic",
    "Polycarbonate",
  ];

  const normalized = normalize(query);
  return materials.find((material) =>
    normalized.includes(normalize(material))
  );
}

function ChatBot() {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState([
    {
      id: 1,
      sender: "bot",
      text: `Hi! 👋 I'm the Chic Lighting Assistant. I can help you check products, prices, availability, categories, materials and other information about our catalog.`,
    },
  ]);
  const messagesRef = useRef(null);
  const [shouldAutoScroll, setShouldAutoScroll] = useState(true);

  const productCount = useMemo(() => products.length, []);

  const generateReply = (question) => {
    const query = normalize(question);
    const category = getCategory(query);
    const material = getMaterial(query);
    const priceLimit = getPriceLimit(query);
    const product = findProduct(question);
    const relevantProducts = findRelevantProducts(question, 6);

    const isGreeting = /^(hi|hello|hey|good morning|good afternoon|good evening)/.test(
      query
    );
    const isThanks = /(thanks|thank you|thx|ty)\b/.test(query);
    const isGoodbye = /(bye|goodbye|see you|later|talk soon)\b/.test(query);
    const isHelp = /(help|assist|support|what can you do|how do i|how can i)/.test(query);
    const isRecommendation = /(suggest|recommend|best|popular|top|nice|good choice|good one)/.test(
      query
    );

    if (!query) {
      return "Please type a question and I’ll be happy to help. 😊";
    }

    if (isGreeting) {
      return "Hello! 👋 I’m here to help you find the perfect lighting. Ask about a product, category, material, price range, or availability.";
    }

    if (isThanks) {
      return "You’re welcome! If you'd like, I can also suggest products based on price, category, or material.";
    }

    if (isGoodbye) {
      return "Goodbye! Feel free to message me again when you want lighting ideas or product details.";
    }

    if (isHelp) {
      return "I can help you find products by name, price range, category, material, wattage, and availability. Try asking: “Show me ceiling lights under $300” or “Is Aurora Crystal Tiered available?”.";
    }

    if (
      query.includes("delivery") ||
      query.includes("shipping") ||
      query.includes("order") ||
      query.includes("return") ||
      query.includes("warranty")
    ) {
      return "I don’t have order or shipping details available here, but I can help you find product and catalog information.";
    }

    if (
      query.includes("how many products") ||
      query.includes("how many product") ||
      query.includes("number of products")
    ) {
      return `We currently have ${productCount} products in the catalog.`;
    }

    if (
      query.includes("categories") ||
      query.includes("what do you sell") ||
      query.includes("what products do you have")
    ) {
      return `Our catalog includes: ${categories.join(", ")}. Ask me to show products from any category.`;
    }

    if (
      query.includes("contact") ||
      query.includes("phone") ||
      query.includes("email") ||
      query.includes("address")
    ) {
      return "I can help with the product catalog, but I don't have verified contact details in my current website information. Please use the Contact page for those details.";
    }

    if (priceLimit !== null) {
      const matchingProducts = products.filter(
        (product) =>
          parsePrice(product.price) <= priceLimit &&
          (!category || product.category === category) &&
          (!material || normalize(product.material).includes(normalize(material)))
      );

      if (!matchingProducts.length) {
        return `I couldn't find a product matching that filter. Try a wider price range or a different category or material.`;
      }

      const prefix = category
        ? `Here are ${category} products at or below $${priceLimit.toLocaleString()}:`
        : material
        ? `Here are ${material} products at or below $${priceLimit.toLocaleString()}:`
        : `Here are products at or below $${priceLimit.toLocaleString()}:`;

      return `${prefix}\n\n${formatProductList(matchingProducts.slice(0, 8))}`;
    }

    if (isRecommendation) {
      let recommended = products.filter((product) => product.available);
      if (category) {
        recommended = recommended.filter((product) => product.category === category);
      }
      if (material) {
        recommended = recommended.filter((product) =>
          normalize(product.material).includes(normalize(material))
        );
      }

      if (!recommended.length) {
        return `I couldn’t find a strong match for that recommendation request. Try asking for a different category, material, or price range.`;
      }

      return `Here are some recommended in-stock options for you:\n\n${formatProductList(
        recommended.slice(0, 6)
      )}`;
    }

    if (
      category &&
      (query.includes("show") || query.includes("available") || query.includes("products") || query.includes("lights"))
    ) {
      const matchingProducts = products.filter(
        (product) => product.category === category
      );

      if (!matchingProducts.length) {
        return `I couldn't find products under ${category} in the current catalog.`;
      }

      return `${category} currently has ${matchingProducts.length} products in the catalog:\n\n${formatProductList(
        matchingProducts.slice(0, 8)
      )}`;
    }

    if (
      material &&
      (query.includes("products") || query.includes("lights") || query.includes("have") || query.includes("show"))
    ) {
      const matchingProducts = products.filter((product) =>
        normalize(product.material).includes(normalize(material))
      );

      if (!matchingProducts.length) {
        return `I couldn't find products using ${material} in the current catalog.`;
      }

      return `Here are some products using ${material}:\n\n${formatProductList(
        matchingProducts.slice(0, 8)
      )}`;
    }

    if (product) {
      if (query.includes("price") || query.includes("cost") || query.includes("how much")) {
        return `${product.title} is priced at ${product.price}.`;
      }

      if (
        query.includes("available") ||
        query.includes("stock") ||
        query.includes("in stock") ||
        query.includes("out of stock")
      ) {
        return product.available
          ? `Yes, ${product.title} is currently in stock. Its price is ${product.price}.`
          : `Sorry, ${product.title} is currently out of stock.`;
      }

      if (query.includes("material") || query.includes("finish") || query.includes("made of")) {
        return `${product.title} is made from ${product.material} and is priced at ${product.price}.`;
      }

      return `${product.title}\n\nPrice: ${product.price}\nAvailability: ${
        product.available ? "In Stock" : "Out of Stock"
      }\nMaterial: ${product.material}\nWattage: ${product.wattage}\nCategory: ${product.category}\nType: ${product.subCategory}\n\n${product.desc}`;
    }

    if (query.includes("available") || query.includes("in stock")) {
      const availableProducts = products.filter((product) => product.available);

      return `There are currently ${availableProducts.length} products marked as in stock in the catalog.`;
    }

    if (relevantProducts.length) {
      return `I found a few products that may match your request:\n\n${formatProductList(
        relevantProducts
      )}`;
    }

    return "I can help you with product names, prices, availability, categories, materials, wattage and product descriptions. Try asking something like: “Is Aurora Crystal Tiered available?” or “Show me lights under $500.”";
  };

  const sendMessage = (event) => {
    event?.preventDefault();

    const question = input.trim();
    if (!question) return;

    const userMessage = {
      id: Date.now(),
      sender: "user",
      text: question,
    };

    const botMessage = {
      id: Date.now() + 1,
      sender: "bot",
      text: generateReply(question),
    };

    setMessages((previous) => [...previous, userMessage, botMessage]);
    setInput("");
  };

  useEffect(() => {
    const container = messagesRef.current;
    if (!container) return;

    const shouldScroll =
      container.scrollTop + container.clientHeight >= container.scrollHeight - 20;

    setShouldAutoScroll(shouldScroll);
  }, [messages.length]);

  useEffect(() => {
    const container = messagesRef.current;
    if (!container || !shouldAutoScroll) return;

    container.scrollTop = container.scrollHeight;
  }, [messages, shouldAutoScroll]);

  return (
    <div className="chatbot">
      {isOpen && (
        <div className="chatbotWindow">
          <div className="chatbotHeader">
            <div className="chatbotBrand">
              <div className="chatbotAvatar">
                <FaRobot />
              </div>
              <div>
                <h3>Chic Assistant</h3>
                <span>● Online</span>
              </div>
            </div>

            <button
              className="chatbotClose"
              onClick={() => setIsOpen(false)}
              aria-label="Close chat"
            >
              <FaTimes />
            </button>
          </div>

          <div className="chatbotMessages" ref={messagesRef}>
            {messages.map((message) => (
              <div
                key={message.id}
                className={`chatMessage ${message.sender}`}
              >
                <div className="chatMessageBubble">
                  {message.text.split("\n").map((line, index) => (
                    <span key={index}>
                      {line}
                      {index < message.text.split("\n").length - 1 && <br />}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <form className="chatbotInputArea" onSubmit={sendMessage}>
            <input
              type="text"
              value={input}
              onChange={(event) => setInput(event.target.value)}
              placeholder="Ask about a product..."
              aria-label="Chat message"
            />
            <button type="submit" aria-label="Send message">
              <FaPaperPlane />
            </button>
          </form>
        </div>
      )}

      <button
        className={`chatbotToggle ${isOpen ? "open" : ""}`}
        onClick={() => setIsOpen((previous) => !previous)}
        aria-label={isOpen ? "Close Chic Assistant" : "Open Chic Assistant"}
      >
        {isOpen ? <FaTimes /> : <FaComments />}
      </button>
    </div>
  );
}

export default ChatBot;