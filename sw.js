// 강의계획 오프라인 지원 — 앱 화면과 학습자료를 기기에 저장해 인터넷 없이도 열리게 합니다.
const VERSION = "lp-v3";
const CORE = ["./", "./index.html", "./manifest.webmanifest", "./icons/apple-touch-icon.png", "./icons/icon-192.png", "./icons/icon-512.png", "./icons/favicon.png"];
const MATERIALS = ["./manual/vol1-a4.pdf", "./manual/vol1-phone.pdf", "./manual/vol2-a4.pdf", "./manual/vol2-phone.pdf", "./materials/02%EC%A3%BC%EC%B0%A8_%EA%B3%BC%EC%A0%9C.docx", "./materials/02%EC%A3%BC%EC%B0%A8_%EA%B3%BC%EC%A0%9C.pdf", "./materials/02%EC%A3%BC%EC%B0%A8_%ED%95%99%EC%8A%B5%EC%9E%90%EB%A3%8C.docx", "./materials/02%EC%A3%BC%EC%B0%A8_%ED%95%99%EC%8A%B5%EC%9E%90%EB%A3%8C.pdf", "./materials/03%EC%A3%BC%EC%B0%A8_%EA%B3%BC%EC%A0%9C.docx", "./materials/03%EC%A3%BC%EC%B0%A8_%EA%B3%BC%EC%A0%9C.pdf", "./materials/03%EC%A3%BC%EC%B0%A8_%ED%95%99%EC%8A%B5%EC%9E%90%EB%A3%8C.docx", "./materials/03%EC%A3%BC%EC%B0%A8_%ED%95%99%EC%8A%B5%EC%9E%90%EB%A3%8C.pdf", "./materials/04%EC%A3%BC%EC%B0%A8_%EA%B3%BC%EC%A0%9C.docx", "./materials/04%EC%A3%BC%EC%B0%A8_%EA%B3%BC%EC%A0%9C.pdf", "./materials/04%EC%A3%BC%EC%B0%A8_%ED%95%99%EC%8A%B5%EC%9E%90%EB%A3%8C.docx", "./materials/04%EC%A3%BC%EC%B0%A8_%ED%95%99%EC%8A%B5%EC%9E%90%EB%A3%8C.pdf", "./materials/05%EC%A3%BC%EC%B0%A8_%EA%B3%BC%EC%A0%9C.docx", "./materials/05%EC%A3%BC%EC%B0%A8_%EA%B3%BC%EC%A0%9C.pdf", "./materials/05%EC%A3%BC%EC%B0%A8_%ED%95%99%EC%8A%B5%EC%9E%90%EB%A3%8C.docx", "./materials/05%EC%A3%BC%EC%B0%A8_%ED%95%99%EC%8A%B5%EC%9E%90%EB%A3%8C.pdf", "./materials/06%EC%A3%BC%EC%B0%A8_%EA%B3%BC%EC%A0%9C.docx", "./materials/06%EC%A3%BC%EC%B0%A8_%EA%B3%BC%EC%A0%9C.pdf", "./materials/06%EC%A3%BC%EC%B0%A8_%ED%95%99%EC%8A%B5%EC%9E%90%EB%A3%8C.docx", "./materials/06%EC%A3%BC%EC%B0%A8_%ED%95%99%EC%8A%B5%EC%9E%90%EB%A3%8C.pdf", "./materials/07%EC%A3%BC%EC%B0%A8_%EA%B3%BC%EC%A0%9C.docx", "./materials/07%EC%A3%BC%EC%B0%A8_%EA%B3%BC%EC%A0%9C.pdf", "./materials/07%EC%A3%BC%EC%B0%A8_%ED%95%99%EC%8A%B5%EC%9E%90%EB%A3%8C.docx", "./materials/07%EC%A3%BC%EC%B0%A8_%ED%95%99%EC%8A%B5%EC%9E%90%EB%A3%8C.pdf", "./materials/08%EC%A3%BC%EC%B0%A8_%EA%B3%BC%EC%A0%9C.docx", "./materials/08%EC%A3%BC%EC%B0%A8_%EA%B3%BC%EC%A0%9C.pdf", "./materials/08%EC%A3%BC%EC%B0%A8_%ED%95%99%EC%8A%B5%EC%9E%90%EB%A3%8C.docx", "./materials/08%EC%A3%BC%EC%B0%A8_%ED%95%99%EC%8A%B5%EC%9E%90%EB%A3%8C.pdf", "./materials/10%EC%A3%BC%EC%B0%A8_%EA%B3%BC%EC%A0%9C.docx", "./materials/10%EC%A3%BC%EC%B0%A8_%EA%B3%BC%EC%A0%9C.pdf", "./materials/10%EC%A3%BC%EC%B0%A8_%ED%95%99%EC%8A%B5%EC%9E%90%EB%A3%8C.docx", "./materials/10%EC%A3%BC%EC%B0%A8_%ED%95%99%EC%8A%B5%EC%9E%90%EB%A3%8C.pdf", "./materials/11%EC%A3%BC%EC%B0%A8_%EA%B3%BC%EC%A0%9C.docx", "./materials/11%EC%A3%BC%EC%B0%A8_%EA%B3%BC%EC%A0%9C.pdf", "./materials/11%EC%A3%BC%EC%B0%A8_%ED%95%99%EC%8A%B5%EC%9E%90%EB%A3%8C.docx", "./materials/11%EC%A3%BC%EC%B0%A8_%ED%95%99%EC%8A%B5%EC%9E%90%EB%A3%8C.pdf", "./materials/12%EC%A3%BC%EC%B0%A8_%EA%B3%BC%EC%A0%9C.docx", "./materials/12%EC%A3%BC%EC%B0%A8_%EA%B3%BC%EC%A0%9C.pdf", "./materials/12%EC%A3%BC%EC%B0%A8_%ED%95%99%EC%8A%B5%EC%9E%90%EB%A3%8C.docx", "./materials/12%EC%A3%BC%EC%B0%A8_%ED%95%99%EC%8A%B5%EC%9E%90%EB%A3%8C.pdf", "./materials/13%EC%A3%BC%EC%B0%A8_%EA%B3%BC%EC%A0%9C.docx", "./materials/13%EC%A3%BC%EC%B0%A8_%EA%B3%BC%EC%A0%9C.pdf", "./materials/13%EC%A3%BC%EC%B0%A8_%ED%95%99%EC%8A%B5%EC%9E%90%EB%A3%8C.docx", "./materials/13%EC%A3%BC%EC%B0%A8_%ED%95%99%EC%8A%B5%EC%9E%90%EB%A3%8C.pdf", "./materials/14%EC%A3%BC%EC%B0%A8_%EA%B3%BC%EC%A0%9C.docx", "./materials/14%EC%A3%BC%EC%B0%A8_%EA%B3%BC%EC%A0%9C.pdf", "./materials/14%EC%A3%BC%EC%B0%A8_%ED%95%99%EC%8A%B5%EC%9E%90%EB%A3%8C.docx", "./materials/14%EC%A3%BC%EC%B0%A8_%ED%95%99%EC%8A%B5%EC%9E%90%EB%A3%8C.pdf", "./materials/1C/1C_%EA%B5%90%EC%88%98%EC%9E%90%EC%9A%A9_%EC%9A%B4%EC%98%81%EB%A9%94%EB%AA%A8.pdf", "./materials/1C/1C_%EC%97%90%EC%96%B4%EB%AA%A8%EB%8D%B8%EB%9F%AC_%EC%8B%A4%EC%8A%B5%EA%B0%80%EC%9D%B4%EB%93%9C_%EC%A0%84%EC%B2%B4.pdf", "./materials/1C/1C_01%EC%A3%BC%EC%B0%A8_%EC%8B%A4%EC%8A%B5%EA%B0%80%EC%9D%B4%EB%93%9C.pdf", "./materials/1C/1C_02%EC%A3%BC%EC%B0%A8_%EC%8B%A4%EC%8A%B5%EA%B0%80%EC%9D%B4%EB%93%9C.pdf", "./materials/1C/1C_03%EC%A3%BC%EC%B0%A8_%EC%8B%A4%EC%8A%B5%EA%B0%80%EC%9D%B4%EB%93%9C.pdf", "./materials/1C/1C_04%EC%A3%BC%EC%B0%A8_%EC%8B%A4%EC%8A%B5%EA%B0%80%EC%9D%B4%EB%93%9C.pdf", "./materials/1C/1C_05%EC%A3%BC%EC%B0%A8_%EC%8B%A4%EC%8A%B5%EA%B0%80%EC%9D%B4%EB%93%9C.pdf", "./materials/1C/1C_06%EC%A3%BC%EC%B0%A8_%EC%8B%A4%EC%8A%B5%EA%B0%80%EC%9D%B4%EB%93%9C.pdf", "./materials/1C/1C_07%EC%A3%BC%EC%B0%A8_%EC%8B%A4%EC%8A%B5%EA%B0%80%EC%9D%B4%EB%93%9C.pdf", "./materials/1C/1C_08%EC%A3%BC%EC%B0%A8_%EC%8B%A4%EC%8A%B5%EA%B0%80%EC%9D%B4%EB%93%9C.pdf"];

self.addEventListener("install", e => {
  e.waitUntil((async () => {
    const c = await caches.open(VERSION);
    await c.addAll(CORE);
    // 학습자료는 하나씩 저장 (하나가 실패해도 설치는 계속)
    await Promise.all(MATERIALS.map(u => c.add(u).catch(() => null)));
    await self.skipWaiting();
  })());
});

self.addEventListener("activate", e => {
  e.waitUntil((async () => {
    for (const k of await caches.keys()) if (k !== VERSION) await caches.delete(k);
    await self.clients.claim();
  })());
});

self.addEventListener("fetch", e => {
  const req = e.request;
  if (req.method !== "GET" || new URL(req.url).origin !== location.origin) return;
  // 화면(HTML)은 인터넷 우선 → 새 버전을 바로 반영, 오프라인이면 저장본
  if (req.mode === "navigate") {
    e.respondWith(fetch(req).then(r => { const cp = r.clone(); caches.open(VERSION).then(c => c.put("./index.html", cp)); return r; })
      .catch(() => caches.match("./index.html")));
    return;
  }
  // 나머지(자료·아이콘)는 저장본 우선
  e.respondWith(caches.match(req, { ignoreSearch: true }).then(hit => hit || fetch(req).then(r => {
    if (r.ok) { const cp = r.clone(); caches.open(VERSION).then(c => c.put(req, cp)); }
    return r;
  })));
});
