
const codeButton = document.getElementById("copy-code");

document.getElementById("year").textContent = new Date().getFullYear();

// 蓝奏云分享链接
const DOWNLOADS = {
  windows: "https://wwaxj.lanzn.com/b0188t8lbi/i3URi4gzpyuf?webpage=VGVUNA9rA2EIaFQzVzVRYABuBjFVdgEwVmIGMlU8Vm4COgZoD2cFZFF7AWY_c",

  android: "https://wwaxj.lanzn.com/b0188t8lbi/iI1do4gzpcxg?webpage=CThWNl46VTcDYwViUDJVZFo0VWJTcAU0Azdbb1M6Vm4DO1YwWjEDYQIoVDM_c",

  "mac-arm": "https://wwaxj.lanzn.com/b0188t8lbi/if2fg4gzo1kb?webpage=ATABYQhsUzFTMwRjUTMFNAZoADdRcgs6BjJRZQZvUmoANlIxWzBTNlJ4BmE_c",

  "mac-intel": "https://wwaxj.lanzn.com/b0188t8lbi/ir6Pa4gzoiib?webpage=U2IGZgltVDZWNlM0BmQBMFA_bBzBQc1FgUGRWYlQ9V29QZwFmAWsBZAkjBmE_c"
};

// 点击下载，直接跳转蓝奏云
document.querySelectorAll("[data-platform]").forEach(button => {
  button.addEventListener("click", () => {
    const platform = button.dataset.platform;
    const url = DOWNLOADS[platform];

    if (!url) {
      alert("暂不支持该下载平台");
      return;
    }

    window.location.href = url;
  });
});

// 复制提取码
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
