(function () {
  "use strict";
  const url = "https://t.me/WangpaingPerset";
  const label = "Telegram Admin";
  const icon = "fa-brands fa-telegram";
  function isRetired(value) {
    try {
      const parsed = new URL(String(value));
      if (!["https:", "http:"].includes(parsed.protocol) || parsed.username || parsed.password) return false;
      const host = parsed.hostname.toLowerCase().replace(/^www\./, "");
      const phone = host === "wa.me" ? decodeURIComponent(parsed.pathname).replace(/^\/|\/$/g, "")
        : ["api.whatsapp.com", "web.whatsapp.com", "whatsapp.com"].includes(host) && parsed.pathname === "/send" ? parsed.searchParams.get("phone") || "" : "";
      return /^(?:\+?62|0)82125204840$/.test(phone.replace(/[\s()-]/g, ""));
    } catch { return false; }
  }
  function resolve(value) { return isRetired(value) ? url : String(value || ""); }
  function normalizeRow(row) {
    return row && isRetired(row.url) ? { ...row, url, label, icon, platform: "telegram", description: "Hubungi @WangpaingPerset untuk meminta akses tools." } : row;
  }
  window.NexoraAdminContact = Object.freeze({ url, label, icon, username: "@WangpaingPerset", resolve, normalizeRow });
})();
