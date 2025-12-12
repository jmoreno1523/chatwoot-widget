
import { useEffect } from "react";

export default function ChatwootWidget() {
  useEffect(() => {
    (function(d, t) {
      var BASE_URL = "https://app.chatwoot.com";
      var g = d.createElement(t),
        s = d.getElementsByTagName(t)[0];
      g.src = BASE_URL + "/packs/js/sdk.js";
      g.async = true;
      s.parentNode.insertBefore(g, s);
      g.onload = function () {
        window.chatwootSDK.run({
          websiteToken: "VJbBYXpTKr4hXJhgmSCUHiYt",
          baseUrl: BASE_URL
        });
      };
    })(document, "script");
  }, []);

  return null;
}
