import { useEffect, useRef } from "react";

const TelegramLogin = ({ botName, onAuth }) => {
  const ref = useRef(null);

  useEffect(() => {
    if (ref.current) {
      ref.current.innerHTML = "";

      const script = document.createElement("script");
      script.src = "https://telegram.org/js/telegram-widget.js?22";
      script.async = true;

      script.setAttribute("data-telegram-login", botName);
      script.setAttribute("data-size", "large");
      script.setAttribute("data-userpic", "false");
      script.setAttribute("data-request-access", "write");

      // This callback fires when user logs in
      window.onTelegramAuth = (user) => {
        onAuth(user);
      };

      script.setAttribute("data-onauth", "onTelegramAuth(user)");

      ref.current.appendChild(script);
    }
  }, [botName, onAuth]);

  return <div ref={ref}></div>;
};

export default TelegramLogin;