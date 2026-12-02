
import { useEffect } from "react";
import { supabase } from "./lib/supabase";

export default function TelegramAuthTest() {
  useEffect(() => {
    async function verifyTelegram() {
      const telegram = window.Telegram?.WebApp;

      if (!telegram) {
        console.error("Telegram WebApp SDK not found.");
        return;
      }

      telegram.ready();

      const initData = telegram.initData;

      if (!initData) {
        console.error("Telegram initData missing. Open inside Telegram.");
        return;
      }

      const { data, error } = await supabase.functions.invoke(
        "telegram-auth",
        {
          body: { initData },
        }
      );

      if (error) {
        console.error("Telegram authentication failed:", error.message);
        return;
      }

      if (data?.verified) {
        console.log("Telegram authentication successful!");
        console.log("Telegram User:", data.user);
      } else {
        console.error("Telegram verification failed:", data);
      }
    }

    verifyTelegram();
  }, []);

  return null;
}
