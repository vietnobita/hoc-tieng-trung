/* Học tiếng Trung - chạy ngầm để mở được trang khi mất mạng. File này do dong-web.py sinh ra, sửa ở trang/sw.js */
const BAN = "2026-12-27-52a8a4";
const VO = {
 "am-thanh/index.json": "b410a2eba8",
 "gioi-thieu.html": "c13c5e48c5",
 "icon-180.png": "ab85657f6e",
 "icon-192.png": "468eff4ef3",
 "icon-512.png": "edefc2cbd2",
 "index.html": "88912e0a56",
 "manifest.webmanifest": "53b59ec744",
 "net-chu/ARPHICPL.TXT": "5590533436",
 "net-chu/HANZI-WRITER-LICENSE.txt": "7735d83cdf",
 "net-chu/hanzi-writer.min.js": "17b11a1e02",
 "net-chu/hw-0.js": "ae1292730f",
 "net-chu/hw-1.js": "79e87e4a08",
 "net-chu/hw-2.js": "ffac858984",
 "net-chu/hw-3.js": "181dfd2090",
 "net-chu/hw-4.js": "1b72d38442",
 "net-chu/hw-5.js": "8f1baf6f8e",
 "net-chu/hw-6.js": "6cc340f192",
 "net-chu/hw-7.js": "6eadfee302",
 "thi/de-1-1.js": "588e9dbedb",
 "thi/de-1-2.js": "1336fd9014",
 "thi/de-2-1.js": "3fc494c190",
 "thi/de-2-2.js": "c504f12aa3",
 "thi/de-3-1.js": "72dee83f33",
 "thi/de-3-2.js": "e3728db37b",
 "thi/de-4-1.js": "ca872e9221",
 "thi/de-4-2.js": "f35cff0d6e",
 "thi/de-5-1.js": "8a23a703b0",
 "thi/de-5-2.js": "de7195d8cc",
 "thi/de-6-1.js": "79e9d9daec",
 "thi/de-6-2.js": "e79cdfbcfe",
 "thi/de-7-1.js": "541725f5ca",
 "thi/noi-3-1.js": "5d37b535b3",
 "thi/noi-3-2.js": "adf3229201",
 "thi/noi-4-1.js": "145a110a26",
 "thi/noi-4-2.js": "470c780907",
 "thi/noi-5-1.js": "95ccc283f1",
 "thi/noi-5-2.js": "7f9967db33",
 "thi/noi-6-1.js": "8f6815e23f",
 "thi/noi-6-2.js": "e6b3515571",
 "thi/noi-7-1.js": "b6e243afc4"
}; // đường dẫn -> mã băm: phần luôn lưu sẵn (trang, nét chữ, mục lục tiếng, biểu tượng)
const GOI = ["7a12cce866", "b99a9be587", "0f41677e04", "bd53c4529c", "0e8e170684", "b169f1c70b", "68e6036870", "ca8ca22e45", "97266c0a35", "05bf92ef5c", "0f9936a104", "9269ba49d3", "ea92242fef", "3c78d99af4", "dd67e2a948", "0afe37870b", "4c2edccf8a", "38f8e8282b", "ad1c31960b", "bc53dc503e", "0a7d28341f", "6a90f9e579", "6148f28cb6", "fb1627147e", "354833f309", "74abfd55c8", "6a0d34418b", "c35d37e53e", "7e7f0cddd0", "a1761096d3", "5195a31e58", "efb34bc523", "4000d18cfd", "2880c360d8", "9f6f41e0ac", "bf9f0319d5", "3ca7c729a2", "22f5c9c84a", "7b889cba8b", "cbaa4aaa91", "c0a89c3079", "a68ea08912", "7857860d69", "4324650fa3", "202a2d8531", "be49fd9dc5", "70e7badb55", "33ca9bf294", "6965c820bf", "3e5d5e93b0", "7ad836e303", "22205471f9", "56ad5e2ce3", "41b1cb9a3b", "aba83aa50e", "18a1ca175d", "838ebaa999", "8bddf8f3ce", "6edaaa9dee", "a529b77032", "6b06049e13", "f2293ed2fc", "8c7c3b277d", "b8f0bd4210", "c084aa5bf6", "b36f0155d2", "70e148e31a", "61adb94423", "99e4394ed5", "f1c3c8aceb", "3f37bfc5a1", "2a45c73d75", "ef93a32cf5", "1c5eab53c6", "18e422c4a6", "584e073892", "5b3bd8b481", "3e75815857", "fff132b0f0", "342ce69040", "a10385efa2", "1c11f2dca4", "413333bde1", "7a5cef52e1", "a73391a352", "4141a6aa18", "0fdda4b6fe", "44101f0205", "846dce6277", "9693299790", "830275ea89", "284882f908", "c4b1768674", "8c1318f41d", "25a72c8cc8", "88f76b5872", "6e560e9d75", "9f2f7ceea6", "09d99764f8", "644c75311a", "66c15d7319", "a62b640e7e", "fb4d27a4e7", "22c8b8bd21", "ae787844a8", "bb656cae7e", "af837f2b3f", "a54e43c055", "ee9f39c879", "fc0d7699cf", "35f80237fb", "4a629a3dce", "0d1008a569", "39de266e8f", "49aa4013ea", "b0913e044c", "d07ae405b7", "050a750575", "5936a7e2ec", "dceb46ea3b", "c407ae98f9", "818384c1a4", "181015daa8", "6e79aafa43", "11f84c8b54", "66bd74b177", "e02dcdce39", "8693bfcb48", "f480ee38a4", "5b62e0d998", "f3979c6590", "fda65bbc29", "fe96293848", "507d9f98a0", "2cf6a39033", "e8f3a7acce", "20648e6420", "ea8da44b17", "ce33c9cfa4", "8d40297d16", "c64d64ed15", "ca2a077bd9", "cf3e2026ec", "e2b8acf310", "55ef2d34f0", "6f5cd0fcff", "0a161bcf5a", "582e646e1e", "03c6362098", "af1b28d419", "cd0a98731e", "b559348c2e", "8db5622a31", "7a90265046", "01a3a4b7e2", "dfb6fb6373", "fa43692836", "99d43330c1", "4947dcc485", "9948d65171", "1d7754f115", "9b42be1cd9", "e3ee23318f", "b336db710b", "a7f7baa3fa", "a2f7071f3e", "5f0c7174be", "2db633f5e1", "9a9e949606", "463e4f84a9", "dd191d633f", "e131a83099", "7401d1c9cd", "3754908956", "061141bba9", "49879ca65a", "c5d700e851", "4d111faf1d", "66553f0103", "9c406394bf", "eaa1e15a46", "07a9ec5e29", "788a434ccd", "401664d029", "0230003544", "b6a324cde9", "2eabf2520c", "4d03941911", "16ebae2b3d", "f8ed3fff34", "859a9988a8", "11d337af93", "b4a38c0196", "ad19fd2a1e", "bf3232da53", "7b14c8e3c8", "f96f0794d7", "fece0b661f", "18bf3807d9", "c12c158a5d", "193e26574f", "10154ed7b9", "fc83b603f7", "55bffad9b4", "93418fc21d", "dbc27a3234", "282206cc89", "af61db8fe9", "79db989205", "3d8bcdddf7", "cea339cac3", "5bf84379e7", "4ff589d34e", "17c631c906", "0d6744dfbf", "c0ce258ba2", "a3cecd8afe", "84b821b1b7", "f63c3b5615", "565f9bd4e7", "3f1641f3dc", "d1be400ea7", "2eb95d0b6e", "ceed1640cc", "65d0430291", "6cf756c7b8", "4b0a85e024", "c7abe5f600", "68880e3a68", "7119dab29d", "3e81987f7b", "4d7d2d039d", "0f4e6e9310", "d26d7392d4", "9b59047b21", "2861d1415c", "0b2df54889", "e8726a6093", "6cf33446de", "cade551f33", "6da5b0faae", "ee044d71f7", "043d34d982", "b993c1bb89", "acce0ce6c6", "b8e88745e6", "cc6f001bf3", "364f2ecee0", "81a69c1a19", "6fc699a1a8", "8c14f945fc", "37db27ecab", "5e2bf24cca", "34ba2224e6", "8fcea2c3d9", "513979cd27", "222b942d31", "673fe7eb7d", "93a804a712", "6cf3a2cdad", "dde53c4f76", "6a7859723e", "1e5784a4a5", "8736814cc0", "01374d24e2", "941f3bb003", "ffc196dc5e", "7c42a9d45a", "b8f0b60139", "824d3a4fa1", "0058fdf7e8", "c5ea1b3903", "670bf0b55c", "9890e80cd3", "360c443d53", "0415cfd737", "2dfc7247d9", "09c512594d", "5618b0dc23", "13791247eb", "722adb0acc", "bd85b0c2a6", "d2afdc1c5b", "502473f2bb", "07ae7738c4", "ad850f649c", "4ec07665d9", "61514ffcdf", "c0c01d4356", "dc90876402", "ab6d445c1a", "a584284c94", "a07194d341", "208c352297", "bff872e5d4", "3f1b862bd9", "211c83866f", "8cd893ff69", "19b4ed02d8", "10ad94e988", "21d29134a9", "88c3ec98bc", "58e45ac71b", "656745a543", "f80ad0e9ea", "fd3b47f824", "23577a20de", "2d36a8c16a", "ff23b81b0c", "d237655d65", "238378ef1a", "41be4e9ba1", "d79dcb39f1", "03c51abe01", "a4f3a5c8f2", "8617e9a504", "52304c3ba3", "028a427900", "57966a21d4", "f75c4db5b9", "fb47dea25a", "767b440129", "f654ecf996", "1c81176fe2", "34cef284bb", "20293fcee7", "ac709df965", "fe1cf77dcd", "472819ea6d", "73ebc20382", "467f594a64", "1442ffaa0e", "a5f395caa2", "72cc528061", "92264f5d5a", "47421340a9", "eebb0a58a9", "669a6cc4cf", "d0166b25e5", "1f45c2adb4", "138b52f655", "d756691c5f", "bf0eca3040", "31361b8c09", "197ff0aab7", "ca66c58d15", "1530fdd035", "2a0a005d54", "7ff2484ea4", "203e52fc40", "a5cd3de97d", "aefd388881", "f9628b5943", "8ed34d464d", "76294d48f6", "9ca48d1a9f", "6cad9fad05", "bb40ecf5e7", "eded8e4008", "4521dd47ca", "6a8e8c634e", "33433c0953", "d3a40d2187", "8514acfbef", "e11ba868d2", "43f174aee9", "2d1f9c78b6", "4c07a4cdc4", "974ed9b947", "f355f18109", "14b4953afb", "5168465a92", "8f3b1c30bf", "13372a4fbd", "d8a5414da3", "9b7f06a10a", "513cae797f", "3582676b45", "60727ef937", "dc169e9c6e", "b18cef2e87", "4f3f6705b7", "d92ee9503e", "86aec9f981", "f9599cd050", "f7471af2ee", "fc4ddba8d6", "75ffb3964e", "3425e13149", "27ad497703", "926b86739a", "a01ad78c1b", "b1db5666b4", "c023ee0b7a", "938cef5cc3", "e4fd092cf1", "f8ee06d2ad", "8f8aac96c3", "317910d40e", "e92469da73", "bd6646012f", "a877bbafb5", "7cbb742cda", "40cfc60487", "06c303e271", "a3a3206565", "e699dcf5a9", "f417f590f0", "aa3a86a533", "cf6ba242ab", "ec3d77bda6", "8261324a27", "7772e3351f", "63b4cf75a9", "5e32a98bd0", "c051fad9c8", "ebc45a102f", "94a647e215", "dcf95a04d0", "7b6e99f4cc", "d1e0a0757f", "3350f6e020", "b0d152fd3a", "fe7bf19666", "03c0ca8f7b", "2bede8723c", "df015a485c", "153fc3fe1b", "e36d477249", "7c34e749e7", "04dedddf10", "279899f90a", "79f16b8ff6", "595ca680da", "085f5edc73", "b57e090580", "93fd05f489", "4725511534", "809049bcec", "54219a67f6", "e5268e046b", "e9d2fe5fe8", "031649363f", "0fdce2802b", "19a76b98ab", "93547c4062", "8c9225f046", "5fc3260f12", "6d38bbb3e2", "29dd8b711d", "da69793d90", "41f06dcd0a", "e4ceede4d8", "4d30b2a03c", "c867c79540", "dff3a889ab", "2a016990ba", "79208d4a8a", "40d7c4328a", "b9537285ee", "cdb3dde3c1", "5d803ff4ed", "4f41d969f2", "70d97ef507", "52d6142d2b", "78b525e727", "40e61fc735", "4ca3977fe6", "8992fc1cd0", "1675fbf335", "8f407918af", "d29b86e69b", "4bb279417c", "5f4342f97c", "2a94a46927", "4cc5d05255", "5b3601aaec", "0a55a3b1d0", "9d43967a0c", "e8652b0435", "5974e982d5", "0a3cd5c4ea", "c85d5c100f", "fc574b9a04", "e575a90e72", "3252b84eae", "dabffaa6b4", "bfb22223af", "0bbf551f06", "e0d58a3bb4", "c239d756ef", "878138da31", "d6c12d1db9", "80dd41447c", "85c744544d", "f73524b0d3", "334676bc51", "68a207a0c1", "2b8f3acb99", "3e29e33e85", "8f250be2b0", "8e9be50307", "a6f690d2db", "5ef341c57b", "8ef885684d", "f4ac421ecc"]; // mã băm từng gói tiếng, lưu khi nghe tới hoặc khi bấm "Tải về máy"
const KHO = "hoctrung-do";
const GOC = new URL(self.registration.scope);
const khoa = (p, h) => new URL(p + "?v=" + h, GOC).href;
const goiP = h => "am-thanh/goi/" + h + ".mp3";
const bam = async b => [...new Uint8Array(await crypto.subtle.digest("SHA-256", b))].slice(0, 5).map(x => x.toString(16).padStart(2, "0")).join("");

async function lay(p, h) { // tải + kiểm đúng bản rồi mới lưu
  const r = await fetch(khoa(p, h), { cache: "no-store" });
  if (!r.ok) throw Error(p + " " + r.status);
  const b = await r.arrayBuffer();
  if ((await bam(b)) !== h) throw Error(p + " lệch bản");
  return new Response(b, { headers: { "content-type": r.headers.get("content-type") || "application/octet-stream" } });
}

async function cat(c, k, x) { // hết chỗ thì bỏ bớt vài gói tiếng để trang vẫn cập nhật được
  for (let i = 0; ; i++) {
    try { return await c.put(k, x.clone()); } catch (e) {
      if (e.name !== "QuotaExceededError" || i > 3) throw e;
      const g = (await c.keys()).filter(r => r.url.includes("/am-thanh/goi/"));
      if (!g.length) throw e;
      for (const r of g.slice(-5)) await c.delete(r);
    }
  }
}

self.addEventListener("install", e => e.waitUntil((async () => {
  const c = await caches.open(KHO);
  await Promise.all(Object.entries(VO).map(async ([p, h]) => {
    const k = khoa(p, h);
    if (!(await c.match(k))) await cat(c, k, await lay(p, h));
  }));
})()));

self.addEventListener("activate", e => e.waitUntil((async () => {
  const c = await caches.open(KHO);
  const giu = new Set([...Object.entries(VO).map(([p, h]) => khoa(p, h)), ...GOI.map(h => khoa(goiP(h), h))]);
  if (!self.registration.installing) for (const r of await c.keys()) if (!giu.has(r.url)) await c.delete(r);
  await self.clients.claim();
})()));

self.addEventListener("message", e => { if (e.data === "moi") self.skipWaiting(); });

self.addEventListener("fetch", e => {
  const r = e.request, u = new URL(r.url);
  if (r.method !== "GET" || u.origin !== GOC.origin || !u.pathname.startsWith(GOC.pathname)) return;
  let p = decodeURIComponent(u.pathname.slice(GOC.pathname.length));
  if (r.mode === "navigate" && p === "") p = "index.html";
  if (VO[p]) {
    e.respondWith((async () => {
      const c = await caches.open(KHO), k = khoa(p, VO[p]), co = await c.match(k);
      if (co) return co;
      try { const x = await lay(p, VO[p]); try { await c.put(k, x.clone()); } catch (_) { } return x; } catch (_) { return fetch(r); }
    })());
    return;
  }
  const m = /^am-thanh\/goi\/([0-9a-f]{10})\.mp3$/.exec(p), h = u.searchParams.get("v");
  if (m && h) {
    e.respondWith((async () => {
      const c = await caches.open(KHO), k = khoa(p, h), co = await c.match(k);
      if (co) return co;
      if (!GOI.includes(h)) return new Response("", { status: 404 });
      try {
        const x = await lay(p, h);
        try { await c.put(k, x.clone()); } catch (_) { /* hết chỗ: vẫn phát được */ }
        return x;
      } catch (_) { return new Response("", { status: 504 }); }
    })());
  }
});
