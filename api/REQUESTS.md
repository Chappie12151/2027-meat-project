# GoStore — API хандалтын хүсэлтийн загварууд

> **Анхаар:** Эдгээрийг Claude илгээж өгөх боломжгүй — имэйл илгээх, бүртгэл үүсгэх хэрэгсэл надад байхгүй бөгөөд энэ нь танай компанийн нэрийн өмнөөс гадагш хийх үйлдэл. Доорх текстийг хуулж, өөрийн имэйл/форм дээрээ илгээнэ үү.

`[ ]` хаалтанд байгаа бүх зүйлийг солих шаардлагатай.

---

## 0. Хүсэлт гаргахаас өмнө бэлдэх зүйлс

Бараг бүх платформ эдгээрийг асууна. Урьдчилж бэлдсэн байвал хүсэлт тус бүр 10 минутын ажил болно.

| Зүйл | Тайлбар |
|---|---|
| Ажиллаж байгаа вэб сайт | Хоосон “coming soon” хуудас биш. Хянагч хүн нээж үзнэ. |
| Privacy Policy хуудас | Бараг хаана ч заавал. Хэрэглэгчийн ямар өгөгдөл цуглуулж, хаана хадгалдгийг бичнэ. |
| Terms of Service хуудас | Мөн адил. |
| Компанийн албан ёсны нэр + улсын бүртгэлийн дугаар | Монголын ХХК-ийн гэрчилгээний дугаар. |
| Холбоо барих имэйл (домэйнтэй) | `info@[домэйн].mn` маягийн. Gmail хаяг итгэл төрүүлэхгүй. |
| Богино тайлбар (англи, 3–5 өгүүлбэр) | GoStore юу хийдэг, API-г юунд ашиглах вэ. Доорх загваруудад дахин дахин хэрэглэгдэнэ. |
| Хүлээгдэж буй дуудлагын тоо | Өдөрт ойролцоогоор хэдэн хүсэлт явуулахаа тооцоолсон тоо. |

### Дахин хэрэглэгдэх тайлбар (англи)

> GoStore is a Mongolia-based cross-border shopping and logistics service. Our customers in Mongolia order products that are not available locally from overseas marketplaces; we purchase on their behalf, consolidate the parcels at our overseas warehouse, and ship them to Ulaanbaatar. We want to use your API to show accurate, up-to-date product information and pricing to our customers inside our own platform, instead of asking them to copy and paste links manually.

---

## 1. Rakuten Ichiba — хүсэлт шаардахгүй

> **Дэлгэрэнгүй алхам алхмын заавар: [`RAKUTEN.md`](RAKUTEN.md)** — Монголоос акаунт нээх арга, япон товчны тайлбар, туршилтын дуудлага.

Гэрээ, батламжийн хүсэлт **хэрэггүй**. Шууд бүртгүүлнэ:

1. Rakuten гишүүний акаунт үүсгэх (эсвэл байгаагаараа нэвтрэх)
2. https://webservice.rakuten.co.jp дээр нэвтрэх
3. “アプリID発行” (апп ID авах) → апп нэр + вэб сайтын хаяг оруулах
4. `application_id` болон `access_key` хуулж авах

Апп нэр/зориулалтад бичих текст:

```
App name: GoStore Product Search
App URL: https://[танай домэйн]
Purpose: Displaying Rakuten Ichiba product information to Mongolian customers
of our cross-border purchasing service.
```

> Хэрэв дараа нь хязгаар нэмэгдүүлэх, эсвэл нөхцөл тодруулах шаардлага гарвал Rakuten Web Service-ийн холбоо барих формоор 5-р хэсгийн ерөнхий загварыг ашиглана.

---

## 2. Yahoo! Shopping Japan — эрхийн тодруулга (япон)

Гадаадаас бүртгүүлэх боломжтой эсэхийг эхлээд асуух. Yahoo!デベロッパーネットワーク-ийн холбоо барих формд:

```
件名: 海外法人によるショッピング商品検索API（v3）の利用可否について

お世話になっております。
モンゴル国で越境EC・配送代行サービスを運営しております
[компанийн албан ёсны нэр] と申します。

弊社は、モンゴル国内のお客様が日本の通販サイトの商品を購入する際の
購入代行および配送を行っております。自社サイト上で商品情報を
正確に表示するため、ショッピング商品検索API（v3）の利用を検討しております。

つきましては、以下についてご教示いただけますでしょうか。

1. 日本国外に所在する法人でも、当該APIの利用申請は可能でしょうか。
2. 可能な場合、Client ID の発行にあたり必要となる書類・条件はございますか。
3. 商用利用（自社ECサイトでの商品情報表示）は許諾の範囲内でしょうか。
4. 現行の利用回数制限についてもご教示いただけますと幸いです。

お忙しいところ恐縮ですが、ご確認のほどよろしくお願いいたします。

[компанийн нэр]
[таны нэр] / [албан тушаал]
[имэйл] / [вэб сайт]
```

---

## 3. Naver Cloud Platform (API HUB) — эрхийн тодруулга (солонгос)

NCP-д гадаад хуулийн этгээд бүртгүүлэх боломжтой эсэх нь тодорхойгүй тул эхлээд асууна.

```
제목: 해외 법인의 NAVER API HUB (검색 API) 이용 가능 여부 문의

안녕하십니까.
몽골에서 해외 구매대행 및 배송 서비스를 운영하고 있는
[компанийн албан ёсны нэр] 입니다.

저희는 몽골 고객이 한국 온라인 쇼핑몰의 상품을 구매할 때
구매대행과 배송을 제공하고 있습니다. 자사 플랫폼에서 상품 정보를
정확하게 보여드리기 위해 쇼핑 검색 API 이용을 검토하고 있습니다.

다음 사항에 대해 안내를 부탁드립니다.

1. 한국 내 사업자등록번호가 없는 해외 법인도 네이버 클라우드 플랫폼
   계정 가입 및 API HUB 이용 신청이 가능한지 궁금합니다.
2. 가능하다면 가입 시 필요한 서류와 절차를 알려주시기 바랍니다.
3. 상업적 용도(자사 서비스 내 상품 정보 노출)가 허용 범위인지
   확인 부탁드립니다.
4. 기존 네이버 개발자센터 API의 2027년 6월 종료와 관련하여,
   신규 이용자가 지금 API HUB로 바로 신청하면 되는지 확인 부탁드립니다.

바쁘신 중에 번거롭게 해드려 죄송합니다. 감사합니다.

[компанийн нэр]
[таны нэр] / [албан тушаал]
[имэйл] / [вэб сайт]
```

---

## 4. eBay — Buy API production хандалтын хүсэлт (англи)

Үүнийг **sandbox дээр ажиллаж байгаа демо хийсний дараа** гаргана. Демогүйгээр татгалзах магадлал өндөр.

```
Subject: Production access request — Buy APIs (Browse) for a cross-border
purchasing service in Mongolia

Hello eBay Developer Support,

I am writing to request production access to the Buy APIs (Browse) for our
application, [апп нэр], registered under developer account [developer ID].

About us
GoStore is a cross-border shopping and logistics service based in Ulaanbaatar,
Mongolia ([компанийн албан ёсны нэр], company registration no. [дугаар]).
Mongolian consumers have very limited access to international retail; our
customers order items through us, we purchase on their behalf, consolidate the
parcels at our overseas warehouse, and deliver them in Ulaanbaatar.

Use case
We want to let customers search and browse eBay listings inside our own
platform in Mongolian, with shipping cost and customs duty to Mongolia
calculated and shown up front. Today our customers must paste eBay links
manually and wait for a quote. The Browse API would let us show accurate
item data, condition and shipping options at the moment of search.

Current status
- Our application is fully functional on the eBay sandbox and is available
  for review at: [sandbox демогийн хаяг]
- We have implemented affiliate tracking via the eBay Partner Network
  (EPN account: [дугаар, эсвэл "application in progress"])
- Expected volume at launch: approximately [тоо] Browse API calls per day

We are happy to complete the Application Growth Check and to sign the
required agreements. Please let us know what additional information or
documentation you need from us.

Best regards,
[таны нэр]
[албан тушаал], [компанийн нэр]
[имэйл] | [вэб сайт]
```

---

## 5. Ерөнхий түншлэлийн хүсэлт (англи)

Дээрхээс бусад платформ, эсвэл Монголын карго компаниудад илгээх үед ашиглана.

```
Subject: API / partnership enquiry — cross-border retail into Mongolia

Hello,

My name is [нэр] and I am [албан тушаал] at [компанийн нэр], which operates
GoStore, a cross-border shopping and delivery service in Mongolia.

Mongolian consumers routinely buy from [платформын нэр] but have to do so
through manual forwarding services. We handle the purchase, consolidation
and last-mile delivery to Ulaanbaatar for them.

We would like to understand whether you offer API access or a partner
programme that would let us:

1. Retrieve product data (title, price, images, availability) to display
   inside our own platform
2. [Хэрэв хэрэгтэй бол:] Place orders programmatically on behalf of our
   customers
3. Track order and shipment status

If such access exists, we would appreciate information on the eligibility
requirements, any agreement that needs to be signed, and the commercial
terms. If it does not, we would still welcome a conversation about how we
could work together on the Mongolian market.

Some context on us:
- Company: [албан ёсны нэр], registered in Mongolia, reg. no. [дугаар]
- Website: [вэб сайт]
- Current monthly order volume: [тоо]
- Markets we source from: [Япон / Солонгос / Хятад / АНУ]

Thank you for your time.

Best regards,
[нэр]
[имэйл] | [утас]
```

---

## 6. Илгээх дараалал ба хүлээх хугацаа

| # | Хэнд | Хэлбэр | Хүлээх |
|---|---|---|---|
| 1 | Rakuten | Өөрөө бүртгэнэ, хүсэлт хэрэггүй | Шууд |
| 2 | AliExpress Open Platform | Өөрөө бүртгэнэ; шаардвал 5-р загвар | 1–3 өдөр |
| 3 | Yahoo! Shopping | 2-р загвар (япон) | 1–2 долоо хоног |
| 4 | Naver Cloud Platform | 3-р загвар (солонгос) | 1–2 долоо хоног |
| 5 | eBay | 4-р загвар — **демо хийсний дараа** | 1 сар+ |
| 6 | Amazon | Одоохондоо илгээхгүй | — |

**Зөвлөмж:** 1, 2-ыг нэг өдөрт хийгээд ажиллаж эхэл. 3, 4-ийг зэрэг илгээ — хариу хүлээх хооронд ажил зогсохгүй. 5-ыг эхний хоёр холболт ажиллаж, бодит захиалгын тоо гарсны дараа.
