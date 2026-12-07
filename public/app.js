const modal = document.getElementById("verify-modal");
const message = document.getElementById("verify-message");
const codeButton = document.getElementById("copy-code");

let siteKey = "";
let selectedPlatform = "";
let widgetId = null;
let verifying = false;

document.getElementById("year").textContent = new Date().getFullYear();

const platformNames = {
  windows: "Windows",
  android: "Android",
  "mac-arm": "Mac Apple Silicon",
  "mac-intel": "Mac Intel"
};

async function loadConfig() {
  try {
    const response = await fetch("/api/config", { cache: "no-store" });
    const data = await response.json();

    if (!response.ok || !data.siteKey) {
      throw new Error("验证服务暂不可用");
    }

    siteKey = data.siteKey;
  } catch (error) {
    console.error(error);
  }
}

function openModal(platform) {
  if (!siteKey) {
    alert("安全验证暂不可用，请稍后再试。");
    return;
  }

  selectedPlatform = platform;
  message.textContent = "";
  modal.classList.add("show");
  modal.setAttribute("aria-hidden", "false");

  if (widgetId !== null && window.turnstile) {
    window.turnstile.reset(widgetId);
    return;
  }

  const waitForTurnstile = setInterval(() => {
    if (window.turnstile) {
      clearInterval(waitForTurnstile);

      widgetId = window.turnstile.render("#turnstile-container", {
        sitekey: siteKey,
        theme: "dark",
        callback: onVerified,
        "expired-callback": () => {
          message.textContent = "验证已过期，请重新验证。";
        },
        "error-callback": () => {
          message.textContent = "验证加载失败，请刷新页面重试。";
        }
      });
    }
  }, 200);

  setTimeout(() => clearInterval(waitForTurnstile), 10000);
}

async function onVerified(token) {
  if (verifying) return;
  verifying = true;
  message.textContent = "正在验证，请稍候……";

  try {
    const response = await fetch("/api/verify", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        token,
        platform: selectedPlatform
      })
    });

    const data = await response.json();

    if (!response.ok || !data.url) {
      throw new Error(data.error || "验证失败，请重试。");
    }

    window.location.href = data.url;
  } catch (error) {
    message.textContent = error.message || "验证失败，请重试。";
    if (window.turnstile && widgetId !== null) {
      window.turnstile.reset(widgetId);
    }
  } finally {
    verifying = false;
  }
}

document.querySelectorAll("[data-platform]").forEach(button => {
  button.addEventListener("click", () => {
    openModal(button.dataset.platform);
  });
});

document.getElementById("close-modal").addEventListener("click", () => {
  modal.classList.remove("show");
  modal.setAttribute("aria-hidden", "true");
});

modal.addEventListener("click", event => {
  if (event.target === modal) {
    modal.classList.remove("show");
    modal.setAttribute("aria-hidden", "true");
  }
});

codeButton.addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText("94r7");
    codeButton.textContent = "已复制 ✓";
    setTimeout(() => {
      codeButton.textContent = "复制提取码";
    }, 1800);
  } catch {
    codeButton.textContent = "复制失败，请手动输入";
  }
});

loadConfig();
