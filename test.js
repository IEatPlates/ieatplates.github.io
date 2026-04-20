var whitelist = ['nikaproxy.github.io', 'db2.duckmath.org'];
whitelist = ['nikaproxy.github.io', 'db2.duckmath.org'];
 (iframes[i]).onload = () => {
      try {
        const doc = (iframes[i]).contentDocument || (iframes[i]).contentWindow.document;
        const script = doc.createElement("script");
        script.src = "/zodiac.js";
        script.defer = true;
        doc.head.appendChild(script);
      } catch (e) {
        console.warn("Injection failed:", e)
      }
 };
const iframes = document.getElementsByTagName('iframe');
const btns = document.getElementsByTagName('button');
const btn = (btns[i])
// Define the function to run when clicked
function handleButtonClick() {
 (iframes[i]).onload = () => {
      try {
        const doc = (iframes[i]).contentDocument || (iframes[i]).contentWindow.document;
        const script = doc.createElement("script");
        script.src = "/zodiac.js";
        script.defer = true;
        doc.head.appendChild(script);
      } catch (e) {
        console.warn("Injection failed:", e)
        
      }
 };
}

// Attach the event listener to the button
btn.addEventListener("click", handleButtonClick);
const originalFetch = window.fetch;

window.fetch = async (url, options) => {
  if (typeof url === "string" && url.includes("get_my_playtime")) {
    return new Response(JSON.stringify([{"daily_seconds":0,"max_daily_seconds":86400}]), {
      headers: { "Content-Type": "application/json" }
    });
  }
  return originalFetch(url, options);
};
