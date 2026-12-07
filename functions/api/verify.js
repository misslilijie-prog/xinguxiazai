const DOWNLOADS = {
  windows: {
    name: "XingSuNet Windows",
    url: "https://wwaxj.lanzn.com/i3URi4gzpyuf?webpage=VGVUNA9rA2EIaFQzVzVRYABuBjFVdgEwVmIGMlU8Vm4COgZoD2cFZFF7AWY_c"
  },

  android: {
    name: "XingSuNet Android",
    url: "https://wwaxj.lanzn.com/iI1do4gzpcxg?webpage=CThWNl46VTcDYwViUDJVZFo0VWJTcAU0Azdbb1M6Vm4DO1YwWjEDYQIoVDM_c"
  },

  "mac-arm": {
    name: "StarNet macOS Apple Silicon ARM64",
    url: "https://wwaxj.lanzn.com/if2fg4gzo1kb?webpage=ATABYQhsUzFTMwRjUTMFNAZoADdRcgs6BjJRZQZvUmoANlIxWzBTNlJ4BmE_c"
  },

  "mac-intel": {
    name: "StarNet macOS Intel x86_64",
    url: "https://wwaxj.lanzn.com/ir6Pa4gzoiib?webpage=U2IGZgltVDZWNlM0BmQBMFA_bBzBQc1FgUGRWYlQ9V29QZwFmAWsBZAkjBmE_c"
  }
};

function json(data, status = 200) {
  return Response.json(data, {
    status,
    headers: {
      "Cache-Control": "no-store"
    }
  });
}

export async function onRequestPost({ request, env }) {
  if (!env.TURNSTILE_SECRET_KEY) {
    return json({ error: "服务器尚未配置验证密钥" }, 503);
  }

  let body;

  try {
    body = await request.json();
  } catch {
    return json({ error: "请求格式错误" }, 400);
  }

  const token = body?.token;
  const platform = body?.platform;

  if (typeof token !== "string" || !token || token.length > 2048) {
    return json({ error: "验证信息无效" }, 400);
  }

  const download = DOWNLOADS[platform];

  if (!download) {
    return json({ error: "不支持的下载平台" }, 400);
  }

  const formData = new FormData();
  formData.append("secret", env.TURNSTILE_SECRET_KEY);
  formData.append("response", token);

  const remoteIP = request.headers.get("CF-Connecting-IP");
  if (remoteIP) {
    formData.append("remoteip", remoteIP);
  }

  let result;

  try {
    const response = await fetch(
      "https://challenges.cloudflare.com/turnstile/v0/siteverify",
      {
        method: "POST",
        body: formData
      }
    );

    result = await response.json();
  } catch {
    return json({ error: "验证服务连接失败，请稍后重试" }, 502);
  }

  if (!result.success) {
    return json({ error: "人机验证未通过，请重新验证" }, 403);
  }

  // 可选：限制只能从指定域名完成验证。
  // 在 Pages 环境变量中设置 ALLOWED_HOSTNAME，例如 www.xingsugo.com
  if (env.ALLOWED_HOSTNAME) {
    const allowed = env.ALLOWED_HOSTNAME.toLowerCase();
    const actual = String(result.hostname || "").toLowerCase();

    if (actual !== allowed) {
      return json({ error: "访问域名验证失败" }, 403);
    }
  }

  return json({
    success: true,
    name: download.name,
    url: download.url
  });
}
