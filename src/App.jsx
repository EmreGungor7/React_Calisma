// ============================================================
// REACT KUTUPHANESINDEN useState FONKSIYONUNU ICE AKTARIYORUZ
// useState olmadan component icinde degisen veri tutamayiz
// ============================================================
import { useState } from "react";

// ============================================================
// RENK PALETI
// Tum renkleri tek bir objede topluyoruz
// Boylece bir rengi degistirmek istesek tek yerden degisiyor
// C.teal, C.cyan gibi kullaniyoruz asagida
// ============================================================
const C = {
  bg: "#0F172A",       // sayfa arka plani
  card: "#1E293B",     // kart arka plani
  deep: "#0F172A",     // kod blogu arka plani
  teal: "#0891B2",     // ana vurgu renk
  cyan: "#22D3EE",     // acik mavi
  orange: "#F97316",   // turuncu
  green: "#10B981",    // yesil
  purple: "#8B5CF6",   // mor
  pink: "#EC4899",     // pembe
  yellow: "#FBBF24",   // sari
  red: "#EF4444",      // kirmizi
  text: "#F1F5F9",     // beyaz yazi
  muted: "#94A3B8",    // soluk yazi
  dim: "#64748B",      // en soluk yazi
  border: "#334155",   // kenarlik rengi
};

// ============================================================
// YARDIMCI COMPONENT 1: KodGosterici
// ============================================================
// Bu component bir kod parcasini satir numaralari ile gosterir.
// Yorum satirlarini sari, normal kodu mavi yapar.
//
// Props:
//   kod    = gosterilecek kod (string)
//   baslik = ustteki dosya adi (string, istege bagli)
//
// Kullanimi:
//   <KodGosterici baslik="ornek.jsx" kod={`...`} />
// ============================================================
function KodGosterici({ kod, baslik }) {
  // kod string'ini "\n" karakterinden bolerek satir dizisi olustur
  // ornek: "satir1\nsatir2" → ["satir1", "satir2"]
  const satirlar = kod.split("\n");

  // return = bu component ekranda ne gosterecek
  return (
    // dis kapsayici — alt bosuluk ekliyoruz
    <div style={{ marginBottom: 16 }}>

      {/* ---- BASLIK CUBUGU ---- */}
      {/* baslik prop'u varsa goster, yoksa hicbir sey gosterme */}
      {/* && operatoru: soldaki true ise sagdakini render et */}
      {baslik && (
        // baslik cubugu — dosya adi gibi gorunuyor
        <div style={{
          padding: "6px 14px",             // ic bosluk
          background: C.card,              // arka plan rengi
          borderRadius: "8px 8px 0 0",     // sadece ust koseler yuvarlak
          border: `1px solid ${C.border}`, // kenarlik
          borderBottom: "none",            // alt kenarlik yok (kodla birlesiyor)
          fontSize: 11,                    // kucuk yazi
          color: C.dim,                    // soluk renk
          fontFamily: "monospace",         // kod fontu
        }}>
          {/* baslik prop'unun degerini goster */}
          {baslik}
        </div>
      )}

      {/* ---- KOD ALANI ---- */}
      <div style={{
        background: C.deep,                              // koyu arka plan
        borderRadius: baslik ? "0 0 8px 8px" : 8,        // baslik varsa sadece alt koseler yuvarlak
        border: `1px solid ${C.border}`,                  // kenarlik
        overflow: "hidden",                               // tasan icerigi gizle
      }}>

        {/* ---- SATIRLARI LISTELE ---- */}
        {/* satirlar dizisini map ile donuyoruz */}
        {/* her satir icin bir <div> olusturuluyor */}
        {/* i = satirn indeksi (0, 1, 2...) */}
        {satirlar.map((satir, i) => {
          // bu satir yorum mu kontrol et
          // trim() = bas-son bosluklari sil
          // startsWith("//") = "//" ile mi basliyor?
          const yorum = satir.trim().startsWith("//");

          // bos satir mi kontrol et
          const bos = satir.trim() === "";

          // her satir icin bir div dondur
          return (
            // key={i} = React'in her elemani ayirt etmesi icin
            <div key={i} style={{
              display: "flex",                 // yan yana diz (numara + kod)
              minHeight: bos ? 14 : 28,        // bos satir daha kisa
              // yorum satirlari hafif sari arka planli
              background: yorum ? "rgba(251,191,36,0.06)" : "transparent",
            }}>

              {/* ---- SATIR NUMARASI ---- */}
              <div style={{
                minWidth: 40,                          // sabit genislik
                padding: "4px 8px",                    // ic bosluk
                textAlign: "right",                    // saga yasla
                color: C.dim,                          // soluk renk
                fontSize: 11,                          // kucuk yazi
                fontFamily: "monospace",                // kod fontu
                borderRight: `1px solid ${C.border}`,  // sag kenarlik
                userSelect: "none",                    // secilemesin
                display: "flex",                       // ortalama icin
                alignItems: "center",                  // dikey ortala
                justifyContent: "flex-end",            // saga yasla
              }}>
                {/* i 0'dan baslar, +1 ile 1'den baslat */}
                {i + 1}
              </div>

              {/* ---- KOD METNI ---- */}
              <div style={{
                flex: 1,                           // kalan alani kapla
                padding: "4px 14px",               // ic bosluk
                // kod fontu — birden fazla alternatif: birincisi yoksa ikinciye gecer
                fontFamily: "'Fira Code', Consolas, 'Courier New', monospace",
                fontSize: 13,                      // yazi boyutu
                // yorum ise sari, normal kod ise mavi
                color: yorum ? C.yellow : C.cyan,
                whiteSpace: "pre",                 // bosluklari koru (girinti icin onemli)
                display: "flex",                   // ortalama
                alignItems: "center",              // dikey ortala
                // yorum ise italik (egik), normal ise duz
                fontStyle: yorum ? "italic" : "normal",
                // yorum biraz seffaf
                opacity: yorum ? 0.9 : 1,
                lineHeight: 1.5,                   // satir yuksekligi
              }}>
                {/* satirn icerigini goster */}
                {satir}
              </div>
            </div>
          );
        })}
        {/* map bitti — tum satirlar listelendi */}

      </div>
      {/* kod alani bitti */}

    </div>
    // dis kapsayici bitti
  );
  // return bitti
}
// KodGosterici component'i tamamlandi


// ============================================================
// YARDIMCI COMPONENT 2: BilgiKutusu
// ============================================================
// Onemli bilgileri sol tarafta renkli cizgili kutucukta gosterir.
//
// Props:
//   baslik   = kalin baslik metni
//   renk     = sol cizgi ve baslik rengi (istege bagli, varsayilan: teal)
//   children = kutunun icerigi (<BilgiKutusu>...burasi...</BilgiKutusu>)
//
// Kullanimi:
//   <BilgiKutusu baslik="Onemli" renk="#F97316">
//     Aciklama metni buraya yazilir.
//   </BilgiKutusu>
// ============================================================
function BilgiKutusu({ baslik, renk, children }) {
  return (
    // dis kutu — sol tarafta renkli cizgi var
    <div style={{
      padding: "14px 16px",                      // ic bosluk
      background: C.card,                        // arka plan
      borderRadius: 10,                          // yuvarlak koseler
      borderLeft: `4px solid ${renk || C.teal}`, // sol renkli cizgi
      marginBottom: 14,                          // alt bosluk
    }}>

      {/* ---- BASLIK ---- */}
      <div style={{
        fontSize: 14,                // baslik boyutu
        fontWeight: 700,             // kalin
        color: renk || C.cyan,       // baslik rengi
        marginBottom: 4,             // altinda bosluk
      }}>
        {/* baslik prop'unu goster */}
        {baslik}
      </div>

      {/* ---- ICERIK ---- */}
      {/* children = <BilgiKutusu>...bu kisim...</BilgiKutusu> */}
      {/* React'te ozel bir prop: etiketler arasina yazilan her sey children olur */}
      <div style={{
        fontSize: 13,       // icerik boyutu
        color: C.muted,     // soluk renk
        lineHeight: 1.7,    // satir araligi
      }}>
        {children}
      </div>

    </div>
  );
}
// BilgiKutusu component'i tamamlandi


// ============================================================
// YARDIMCI COMPONENT 3: Adim
// ============================================================
// Numarali adim basligi gosterir. Ornek: "1 Component Kodu"
//
// Props:
//   no     = adim numarasi (sayi)
//   baslik = baslik metni (string)
//
// Kullanimi:
//   <Adim no="1" baslik="Component Kodu" />
// ============================================================
function Adim({ no, baslik }) {
  return (
    // h3 = orta buyuklukte baslik etiketi
    // flex ile numarayi ve metni yan yana diziyoruz
    <h3 style={{
      color: C.text,            // beyaz yazi
      fontSize: 16,             // baslik boyutu
      margin: "22px 0 12px",    // ust ve alt bosluk
      display: "flex",          // yan yana diz
      alignItems: "center",     // dikey ortala
      gap: 8,                   // elemanlar arasi bosluk
    }}>

      {/* ---- NUMARALI YUVARLAK ---- */}
      <span style={{
        display: "inline-flex",     // satir ici flex
        alignItems: "center",      // dikey ortala
        justifyContent: "center",  // yatay ortala
        width: 28,                 // sabit genislik
        height: 28,                // sabit yukseklik
        borderRadius: "50%",       // tam yuvarlak (daire)
        background: C.teal,        // turkuaz arka plan
        color: "#fff",             // beyaz yazi
        fontSize: 13,              // numara boyutu
        fontWeight: 800,           // cok kalin
      }}>
        {/* no prop'unu goster — ornek: 1, 2, 3 */}
        {no}
      </span>

      {/* baslik prop'unu goster — ornek: "Component Kodu" */}
      {baslik}

    </h3>
  );
}
// Adim component'i tamamlandi


// ============================================================
// YARDIMCI COMPONENT 4: SonucEtiketi
// ============================================================
// "CANLI SONUC" yazan yesil badge.
// Hic props almaz — her yerde ayni gorunur.
//
// Kullanimi:
//   <SonucEtiketi />
// ============================================================
function SonucEtiketi() {
  return (
    <div style={{
      display: "inline-block",  // satir ici blok
      padding: "4px 12px",      // ic bosluk
      background: C.green,      // yesil arka plan
      borderRadius: 20,         // yuvarlak koseler
      fontSize: 11,             // kucuk yazi
      fontWeight: 700,          // kalin
      color: "#fff",            // beyaz yazi
      marginBottom: 10,         // alt bosluk
      letterSpacing: 0.5,       // harfler arasi bosluk
    }}>
      CANLI SONUC
    </div>
  );
}
// SonucEtiketi component'i tamamlandi


// ============================================================
// DEMO COMPONENT 1: Merhaba
// ============================================================
// En basit React component'i.
// Hic props almaz, sabit bir icerik gosterir.
// ============================================================
function Merhaba() {
  return (
    // kapsayici kutu
    <div style={{ padding: 16, background: C.card, borderRadius: 12, marginBottom: 8 }}>
      {/* baslik */}
      <h2 style={{ color: C.cyan, margin: 0, fontSize: 20 }}>Merhaba Dunya!</h2>
      {/* aciklama */}
      <p style={{ color: C.muted, margin: "4px 0 0", fontSize: 14 }}>Bu benim ilk React component'im.</p>
    </div>
  );
}


// ============================================================
// DEMO COMPONENT 2: ProfilKarti
// ============================================================
// Props alan bir component.
// Disaridan isim, yas ve renk alir, farkli farkli kartlar olusturur.
//
// Kullanimi:
//   <ProfilKarti isim="Ali" yas={25} renk="#22D3EE" />
// ============================================================
function ProfilKarti({ isim, yas, renk }) {
  return (
    // ana kutu — borderLeft ile sol tarafta renkli cizgi
    // renk prop'u CSS degeri olarak kullaniliyor
    <div style={{
      padding: "12px 16px",              // ic bosluk
      background: C.card,               // arka plan
      borderLeft: `4px solid ${renk}`,   // sol renkli cizgi — renk prop'undan geliyor
      borderRadius: 8,                  // yuvarlak koseler
      marginBottom: 8,                  // alt bosluk
      display: "flex",                  // yan yana diz
      justifyContent: "space-between",  // iki uca yasla
      alignItems: "center",            // dikey ortala
    }}>
      {/* sol taraf — isim ve yas */}
      <div>
        {/* {isim} = disaridan gelen isim prop'u */}
        <span style={{ color: C.text, fontSize: 15, fontWeight: 600 }}>{isim}</span>
        {/* {yas} = disaridan gelen yas prop'u */}
        <span style={{ color: C.dim, fontSize: 13, marginLeft: 8 }}>{yas} yasinda</span>
      </div>
      {/* sag taraf — renkli nokta */}
      {/* background: renk → prop'tan gelen rengi kullan */}
      <div style={{ width: 10, height: 10, borderRadius: "50%", background: renk }} />
    </div>
  );
}


// ============================================================
// DEMO COMPONENT 3: Sayac
// ============================================================
// State kullanan bir component.
// Butonlarla sayiyi artirip azaltabilirsin.
// State her degistiginde React ekrani otomatik gunceller.
// ============================================================
function Sayac() {
  // ---- STATE TANIMI ----
  // useState(0) = state olustur, baslangic degeri 0
  // sayi    = state'in su anki degeri (okumak icin)
  // setSayi = degeri guncellemek icin kullanilan fonksiyon
  const [sayi, setSayi] = useState(0);

  return (
    // ana kutu — flexbox ile elemanlari yan yana diz
    <div style={{
      display: "flex",         // yan yana diz
      alignItems: "center",   // dikey ortala
      gap: 14,                // elemanlar arasi bosluk
      padding: "16px 20px",   // ic bosluk
      background: C.card,     // arka plan
      borderRadius: 12,       // yuvarlak koseler
    }}>

      {/* ---- AZALT BUTONU ---- */}
      {/* onClick = butona tiklaninca calisacak fonksiyon */}
      {/* () => setSayi(sayi - 1) = arrow function */}
      {/* setSayi(sayi - 1) = mevcut degerden 1 cikar */}
      <button onClick={() => setSayi(sayi - 1)} style={{
        width: 42, height: 42,              // boyut
        borderRadius: "50%",                // tam yuvarlak
        border: `2px solid ${C.red}`,       // kirmizi kenarlik
        background: "transparent",          // seffaf arka plan
        color: C.red,                       // kirmizi yazi
        fontSize: 22,                       // buyuk font
        cursor: "pointer",                  // el imleci
        display: "flex",                    // ortalama icin
        alignItems: "center",              // dikey ortala
        justifyContent: "center",          // yatay ortala
      }}>-</button>

      {/* ---- SAYI GOSTERGESI ---- */}
      <div style={{
        minWidth: 80,            // minimum genislik
        textAlign: "center",     // metni ortala
        padding: "8px 16px",     // ic bosluk
        background: C.deep,      // koyu arka plan
        borderRadius: 8,         // yuvarlak koseler
      }}>
        {/* {sayi} = state'in GUNCEL degerini goster */}
        {/* state her degistiginde bu sayi otomatik guncellenir */}
        <div style={{
          color: C.cyan,            // mavi renk
          fontSize: 36,             // buyuk font
          fontWeight: 800,          // cok kalin
          fontFamily: "monospace",  // esit aralikli font
        }}>{sayi}</div>
        {/* alttaki aciklama etiketi */}
        <div style={{ color: C.dim, fontSize: 10, marginTop: 2 }}>state degeri</div>
      </div>

      {/* ---- ARTIR BUTONU ---- */}
      {/* setSayi(sayi + 1) = mevcut degere 1 ekle */}
      <button onClick={() => setSayi(sayi + 1)} style={{
        width: 42, height: 42, borderRadius: "50%",
        border: `2px solid ${C.green}`, background: "transparent",
        color: C.green, fontSize: 22, cursor: "pointer",
        display: "flex", alignItems: "center", justifyContent: "center",
      }}>+</button>

      {/* ---- SIFIRLA BUTONU ---- */}
      {/* setSayi(0) = state'i 0'a dondur */}
      <button onClick={() => setSayi(0)} style={{
        padding: "8px 14px",               // ic bosluk
        borderRadius: 8,                   // yuvarlak koseler
        border: `1px solid ${C.border}`,   // kenarlik
        background: C.card,                // arka plan
        color: C.muted,                    // soluk renk
        fontSize: 12,                      // kucuk yazi
        cursor: "pointer",                 // el imleci
      }}>Sifirla</button>

    </div>
    // ana kutu bitti
  );
}
// Sayac component'i tamamlandi


// ============================================================
// DEMO COMPONENT 4: YapilacaklarDemo
// ============================================================
// Tum kavramlari bir arada kullanan mini proje.
// Component + JSX + Props + State hepsi burada.
// ============================================================
function YapilacaklarDemo() {
  // ---- STATE 1: Input'taki metin ----
  // gorev = input'a yazilan mevcut metin
  // setGorev = metni guncellemek icin
  // useState("") = baslangicta bos string
  const [gorev, setGorev] = useState("");

  // ---- STATE 2: Gorevler listesi ----
  // liste = tum gorevlerin bulundugu dizi (array)
  // setListe = diziyi guncellemek icin
  // Her eleman bir obje: { id: benzersiz numara, metin: yazi, tamam: true/false }
  const [liste, setListe] = useState([
    { id: 1, metin: "React ogren", tamam: true },     // tamamlanmis gorev
    { id: 2, metin: "Component yaz", tamam: false },   // tamamlanmamis gorev
  ]);

  // ---- GOREV EKLEME FONKSIYONU ----
  function ekle() {
    // trim() = bas-son bosluklari sil
    // !gorev.trim() = bossa true dondurur
    // bos ise fonksiyondan cik, ekleme yapma
    if (!gorev.trim()) return;

    // setListe ile listeyi guncelle
    // [...liste] = spread operator: eski listenin tum elemanlarini kopyala
    // sonuna yeni bir obje ekle
    setListe([...liste, {
      id: Date.now(),     // Date.now() = su anki zaman (milisaniye) — benzersiz id olarak kullaniyoruz
      metin: gorev,       // input'ta ne yaziyorsa onu al
      tamam: false,       // yeni eklenen gorev henuz tamamlanmamis
    }]);

    // input'u temizle — bos string yap
    setGorev("");
  }

  // ---- TAMAMLANDI DEGISTIRME FONKSIYONU ----
  function toggle(id) {
    // map = dizideki HER elemani gez, her biri icin fonksiyon calistir
    // g = o anki eleman (gorev)
    setListe(liste.map(g =>
      // g.id === id → bu eleman tiklanan mi?
      g.id === id
        ? { ...g, tamam: !g.tamam }   // EVET → tamam degerini tersine cevir (true<->false)
        : g                             // HAYIR → dokunma, oldugu gibi birak
    ));
  }

  // ---- GOREV SILME FONKSIYONU ----
  function sil(id) {
    // filter = dizideki elemanlari filtrele
    // g.id !== id → sadece silinmeyecek olanlari TUT
    // Sonuc: tiklanan gorev listeden cikar
    setListe(liste.filter(g => g.id !== id));
  }

  // ---- EKRANDA GORUNECEK JSX ----
  return (
    // ana kapsayici kutu
    <div style={{ background: C.card, borderRadius: 12, padding: 16 }}>

      {/* ---- INPUT + EKLE BUTONU SATIRI ---- */}
      <div style={{ display: "flex", gap: 8, marginBottom: 12 }}>

        {/* Text input alani */}
        {/* value={gorev} = input'un degeri state'ten geliyor */}
        {/* onChange = her tusa basildiginda calisir */}
        {/* e.target.value = input'a yazilan guncel metin */}
        {/* setGorev(e.target.value) = state'i guncelle */}
        <input
          value={gorev}
          onChange={(e) => setGorev(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && ekle()}   // Enter'a basinca da ekle
          placeholder="Yeni gorev yaz..."                   // bos iken gorunen ipucu
          style={{
            flex: 1,                            // kalan alani kapla
            padding: "10px 14px",               // ic bosluk
            borderRadius: 8,                    // yuvarlak koseler
            border: `1px solid ${C.border}`,    // kenarlik
            background: C.deep,                 // koyu arka plan
            color: C.text,                      // beyaz yazi
            fontSize: 14,                       // yazi boyutu
            outline: "none",                    // odaklanma cercevesini kaldir
          }}
        />

        {/* Ekle butonu — tiklayinca ekle() fonksiyonu cagrilir */}
        <button onClick={ekle} style={{
          padding: "10px 18px",    // ic bosluk
          borderRadius: 8,         // yuvarlak koseler
          border: "none",          // kenarlik yok
          background: C.teal,      // turkuaz arka plan
          color: "#fff",           // beyaz yazi
          fontSize: 14,            // yazi boyutu
          fontWeight: 600,         // kalin
          cursor: "pointer",       // el imleci
        }}>Ekle</button>

      </div>
      {/* input + buton satiri bitti */}

      {/* ---- GOREV LISTESI ---- */}
      {/* liste.map(g => ...) = dizideki her elemani don */}
      {/* g = o anki gorev objesi { id, metin, tamam } */}
      {liste.map(g => (
        // key={g.id} = React'in her elemani ayirt etmesi icin benzersiz key sart
        <div key={g.id} style={{
          display: "flex",          // yan yana diz
          alignItems: "center",    // dikey ortala
          gap: 10,                 // elemanlar arasi bosluk
          padding: "10px 12px",    // ic bosluk
          background: C.deep,      // arka plan
          borderRadius: 8,         // yuvarlak koseler
          marginBottom: 6,         // alt bosluk
        }}>

          {/* Checkbox — tiklayinca toggle(g.id) cagrilir */}
          {/* checked={g.tamam} = tamamlanmissa isaretli */}
          <input
            type="checkbox"
            checked={g.tamam}
            onChange={() => toggle(g.id)}
            style={{ width: 18, height: 18, accentColor: C.teal, cursor: "pointer" }}
          />

          {/* Gorev metni */}
          {/* g.tamam true ise: soluk renk + ustu cizili */}
          {/* g.tamam false ise: normal gorunum */}
          <span style={{
            flex: 1,                                             // kalan alani kapla
            color: g.tamam ? C.dim : C.text,                     // tamamsa soluk, degilse beyaz
            fontSize: 14,                                        // yazi boyutu
            textDecoration: g.tamam ? "line-through" : "none",   // tamamsa ustu cizili
          }}>
            {/* g.metin = gorevin metin icerigini goster */}
            {g.metin}
          </span>

          {/* Sil butonu — tiklayinca sil(g.id) cagrilir */}
          <button onClick={() => sil(g.id)} style={{
            background: "none",     // arka plan yok
            border: "none",         // kenarlik yok
            color: C.red,           // kirmizi renk
            cursor: "pointer",      // el imleci
            fontSize: 16,           // buyuk font
            padding: "2px 6px",     // ic bosluk
          }}>x</button>

        </div>
      ))}
      {/* liste.map bitti — tum gorevler listelendi */}

      {/* ---- OZET BILGI ---- */}
      {/* filter ile tamamlananlari say, .length ile adetini al */}
      <div style={{ marginTop: 8, fontSize: 12, color: C.dim }}>
        {liste.filter(g => g.tamam).length} / {liste.length} tamamlandi
      </div>

    </div>
    // ana kapsayici bitti
  );
}
// YapilacaklarDemo component'i tamamlandi


// ============================================================
// ============================================================
//
//   ANA UYGULAMA — APP COMPONENT'I
//
//   Bu component HER SEYI bir araya getirir.
//   Sekmeleri (tabs) yonetir ve hangi icerik gorunecegine karar verir.
//
//   export default = bu dosyanin disariya sundugu ana component
//   Diger dosyalar: import App from './App' diyerek bunu kullanir
//
// ============================================================
// ============================================================
export default function App() {

  // ============================================================
  // SEKME YONETIMI — SAYFA GECISLERI BURADA
  // ============================================================
  //
  // aktifTab = su an hangi sekme acik? (sayi)
  //   0 = Yardimcilar sekmesi
  //   1 = Component sekmesi
  //   2 = JSX sekmesi
  //   3 = Props sekmesi
  //   4 = State sekmesi
  //   5 = Mini Proje sekmesi
  //
  // setAktifTab = sekmeyi degistirmek icin kullanilan fonksiyon
  //   ornek: setAktifTab(2) → JSX sekmesi acilir
  //
  // useState(0) = baslangicta 0. sekme (Yardimcilar) acik
  // ============================================================
  const [aktifTab, setAktifTab] = useState(0);

  // ============================================================
  // SEKME BILGILERI DIZISI
  // ============================================================
  // Her sekme bir obje: { label: buton yazisi, color: aktifken rengi }
  // Bu diziyi asagida map ile donup butonlari olusturuyoruz
  // ============================================================
  const tabs = [
    { label: "Yardimcilar", color: C.pink },    // index 0
    { label: "Component", color: C.cyan },      // index 1
    { label: "JSX", color: C.purple },           // index 2
    { label: "Props", color: C.orange },         // index 3
    { label: "State", color: C.yellow },         // index 4
    { label: "Mini Proje", color: C.green },     // index 5
  ];

  // ============================================================
  // ANA JSX — EKRANDA GORUNECEK HER SEY
  // ============================================================
  return (
    // ---- EN DIS KAPSAYICI — tum sayfayi kapliyor ----
    <div style={{
      minHeight: "100vh",         // minimum yukseklik = ekran yuksekligi
      background: C.bg,           // arka plan rengi
      fontFamily: "'Segoe UI', system-ui, sans-serif",  // yazi tipi
      padding: "24px 16px",       // ic bosluk
    }}>

      {/* ---- ICERIK ALANI — max 780px, ortali ---- */}
      <div style={{ maxWidth: 780, margin: "0 auto" }}>

        {/* ---- BASLIK ---- */}
        <div style={{ textAlign: "center", marginBottom: 24 }}>
          {/* ana baslik */}
          <h1 style={{ color: C.text, fontSize: 22, fontWeight: 800, margin: 0 }}>
            React Workshop Demo
          </h1>
          {/* alt aciklama */}
          <p style={{ color: C.dim, fontSize: 13, marginTop: 6 }}>
            Her kavrami kodlariyla birlikte ogren
          </p>
        </div>

        {/* ============================================================ */}
        {/* SEKME BUTONLARI                                              */}
        {/* ============================================================ */}
        {/* Burada tabs dizisini map ile donuyoruz                       */}
        {/* Her eleman icin bir <button> olusturuyoruz                   */}
        {/* Butona tiklaninca setAktifTab(i) cagirilir                  */}
        {/* Bu state'i degistirir → React asagidaki icerigi gunceller   */}
        {/* ============================================================ */}
        <div style={{
          display: "flex",       // yan yana diz
          gap: 3,                // butonlar arasi bosluk
          background: C.card,    // arka plan
          borderRadius: 12,      // yuvarlak koseler
          padding: 4,            // ic bosluk
          marginBottom: 22,      // alt bosluk
          overflowX: "auto",     // tasarsa yatay kaydir
        }}>

          {/* tabs dizisini map ile don */}
          {/* tab = o anki sekme objesi { label, color } */}
          {/* i = sekmenin indeksi (0, 1, 2, 3, 4, 5) */}
          {tabs.map((tab, i) => (

            // ---- HER SEKME ICIN BIR BUTON ----
            <button
              key={i}                          // React icin benzersiz anahtar
              // ============================================================
              // TIKLANINCA NE OLUYOR?
              // setAktifTab(i) cagirilir
              // ornek: 3. butona (Props) tiklanirsa → setAktifTab(3)
              // aktifTab artik 3 olur
              // React bunu algilar ve asagidaki kosullu render'i gunceller
              // aktifTab === 3 olan bolum gorunur, digerler kaybolur
              // ============================================================
              onClick={() => setAktifTab(i)}
              style={{
                flex: 1,                 // esit genislik paylas
                padding: "9px 4px",      // ic bosluk
                borderRadius: 8,         // yuvarlak koseler
                border: "none",          // kenarlik yok

                // ---- AKTIF SEKME KONTROLU ----
                // aktifTab === i → bu buton su an secili mi?
                // EVET → renkli arka plan (tab.color)
                // HAYIR → seffaf arka plan
                background: aktifTab === i ? tab.color : "transparent",

                // EVET → beyaz yazi
                // HAYIR → soluk yazi
                color: aktifTab === i ? "#fff" : C.muted,

                fontSize: 11,            // kucuk yazi
                // aktif ise kalin, degilse normal
                fontWeight: aktifTab === i ? 700 : 500,
                cursor: "pointer",       // el imleci
                transition: "all 0.2s",  // renk gecisi animasyonu (0.2 saniye)
                minWidth: 60,            // minimum genislik
              }}
            >
              {/* buton yazisi — tab.label prop'undan geliyor */}
              {tab.label}
            </button>

          ))}
          {/* tabs.map bitti — 6 buton olusturuldu */}

        </div>
        {/* sekme butonlari bitti */}


        {/* ============================================================ */}
        {/* KOSULLU RENDER — SAYFA GECISLERI                             */}
        {/* ============================================================ */}
        {/*                                                              */}
        {/* NASIL CALISIYOR?                                             */}
        {/*                                                              */}
        {/* aktifTab === 0 && (<div>...</div>)                           */}
        {/*                                                              */}
        {/* && operatoru:                                                */}
        {/*   - Soldaki DOGRU ise → sagdakini GOSTER                    */}
        {/*   - Soldaki YANLIS ise → HICBIR SEY gosterme                */}
        {/*                                                              */}
        {/* Ornek: aktifTab = 3 oldugunda:                               */}
        {/*   aktifTab === 0 → false → gosterme                         */}
        {/*   aktifTab === 1 → false → gosterme                         */}
        {/*   aktifTab === 2 → false → gosterme                         */}
        {/*   aktifTab === 3 → TRUE  → GOSTER                          */}
        {/*   aktifTab === 4 → false → gosterme                         */}
        {/*   aktifTab === 5 → false → gosterme                         */}
        {/*                                                              */}
        {/* Yani sadece 3. sekmenin icerigi ekranda gorunur!             */}
        {/* ============================================================ */}


        {/* ═══ SEKME 0: YARDIMCI COMPONENTLER ═══ */}
        {/* aktifTab === 0 ise bu bolum gorunur */}
        {aktifTab === 0 && (<div>
          <BilgiKutusu baslik="Bu sekmede ne var?" renk={C.pink}>
            Asagida kullandigimiz 4 yardimci component'in kodunu ve ornegini goreceksin.
            Her birini BIR KERE tanimliyoruz, sonra istedigimiz yerde kullaniyoruz.
          </BilgiKutusu>

          <Sayac></Sayac>

          {/* ---- KodGosterici ornegi ---- */}
          <Adim no="1" baslik="KodGosterici — Kod blogu gosterir" />
          <KodGosterici baslik="KodGosterici ornegi" kod={`// Bu bir yorum satiri (sari gorunur)\nfunction Merhaba() {\n  return <h1>Selam!</h1>;\n}`} />
          <BilgiKutusu baslik="Nasil calisiyor?" renk={C.teal}>
            KodGosterici component'i <strong style={{color:C.cyan}}>kod</strong> ve <strong style={{color:C.cyan}}>baslik</strong> prop'u alir.
            Kodu satirlara boler, satir numarasi ekler, yorum satirlarini sari yapar.
          </BilgiKutusu>

          {/* ---- BilgiKutusu ornegi ---- */}
          <Adim no="2" baslik="BilgiKutusu — Bilgi notu gosterir" />
          <BilgiKutusu baslik="Ben bir BilgiKutusu'yum" renk={C.orange}>
            Sol tarafimda renkli cizgim var. baslik ve renk prop'u aliyorum.
            Arasina yazilan icerik children olarak geliyor.
          </BilgiKutusu>

          {/* ---- Adim ornegi ---- */}
          <Adim no="3" baslik="Adim — Numarali baslik" />
          <div style={{ padding: 12, background: C.card, borderRadius: 8, marginBottom: 14 }}>
            <p style={{ color: C.muted, fontSize: 13, margin: 0 }}>
              Yukaridaki numarali basliklar hep Adim component'i.
              Sadece <strong style={{color:C.cyan}}>no</strong> ve <strong style={{color:C.cyan}}>baslik</strong> prop'u veriyoruz.
            </p>
          </div>

          {/* ---- SonucEtiketi ornegi ---- */}
          <Adim no="4" baslik="SonucEtiketi — Canli sonuc badge'i" />
          <SonucEtiketi />
          <p style={{ color: C.muted, fontSize: 13, marginTop: 4 }}>
            Yukaridaki yesil etiket. Hic props almaz, her yerde ayni gorunur.
          </p>

          <BilgiKutusu baslik="Onemli" renk={C.yellow}>
            Bu 4 component'i bir kere yazdik, asagidaki TUM sekmelerde kullaniyoruz.
            React'in gucu: <strong style={{color:C.yellow}}>yaz bir kere, kullan her yerde.</strong>
          </BilgiKutusu>
        </div>)}


        {/* ═══ SEKME 1: COMPONENT ═══ */}
        {/* aktifTab === 1 ise bu bolum gorunur */}
        {aktifTab === 1 && (<div>
          <BilgiKutusu baslik="Component Nedir?" renk={C.cyan}>
            Component = sayfanin bagimsiz, tekrar kullanilabilir parcasi.
            Her component bir JavaScript fonksiyonudur.
          </BilgiKutusu>
          <Adim no="1" baslik="Component Kodu" />
          <KodGosterici baslik="Merhaba.jsx" kod={`// Component = bir JavaScript fonksiyonu\n// Isim her zaman BUYUK harfle baslar\nfunction Merhaba() {\n\n  // return = ekranda ne gorunecek\n  return (\n    // <div> = kapsayici kutu\n    <div>\n      // <h2> = baslik etiketi\n      <h2>Merhaba Dunya!</h2>\n      // <p> = paragraf etiketi\n      <p>Ilk component'im.</p>\n    </div>\n  );\n}`} />
          <Adim no="2" baslik="Kullanimi" />
          <KodGosterici baslik="App.jsx" kod={`// HTML etiketi gibi yaz, kendi adinla:\n<Merhaba />\n\n// Istedigin kadar tekrar kullan:\n<Merhaba />\n<Merhaba />\n<Merhaba />`} />
          <Adim no="3" baslik="Sonuc" />
          <SonucEtiketi />
          <Merhaba />
        </div>)}


        {/* ═══ SEKME 2: JSX ═══ */}
        {/* aktifTab === 2 ise bu bolum gorunur */}
        {aktifTab === 2 && (<div>
          <BilgiKutusu baslik="JSX = JavaScript + HTML" renk={C.purple}>
            HTML'e benzer ama JS icinde yazilir.
            En buyuk gucu: {"{ }"} ile JavaScript kodu calistirir.
          </BilgiKutusu>
          <Adim no="1" baslik="HTML vs JSX Farklari" />
          <KodGosterici baslik="farklar.jsx" kod={`// Normal HTML:\n<h1 class="baslik">Merhaba</h1>\n<label for="ad">Ad:</label>\n\n// React JSX:\n<h1 className="baslik">Merhaba</h1>   // class -> className\n<label htmlFor="ad">Ad:</label>       // for -> htmlFor`} />
          <Adim no="2" baslik="Suslu Parantez Kullanimi" />
          <KodGosterici baslik="SusluParantez.jsx" kod={`function Karsilama() {\n  const isim = "Ali";\n  const saat = new Date().getHours();\n\n  return (\n    <div>\n      // {isim} = degiskenin degeri yazilir\n      <h1>Merhaba, {isim}!</h1>\n\n      // {saat} = hesaplanan deger\n      <p>Saat: {saat}</p>\n\n      // Kosul: saat < 12 ise Gunaydin, degilse Iyi gunler\n      <p>{saat < 12 ? "Gunaydin" : "Iyi gunler"}</p>\n\n      // Matematik\n      <p>2 + 2 = {2 + 2}</p>\n    </div>\n  );\n}`} />
          <Adim no="3" baslik="Sonuc" />
          <SonucEtiketi />
          <div style={{padding:16,background:C.card,borderRadius:12}}>
            <h2 style={{color:C.cyan,margin:0}}>Merhaba, Ali!</h2>
            <p style={{color:C.muted,margin:"4px 0"}}>Saat: {new Date().getHours()}</p>
            <p style={{color:C.green,margin:"4px 0"}}>{new Date().getHours()<12?"Gunaydin":"Iyi gunler"}</p>
            <p style={{color:C.orange,margin:0}}>2 + 2 = {2+2}</p>
          </div>
        </div>)}


        {/* ═══ SEKME 3: PROPS ═══ */}
        {/* aktifTab === 3 ise bu bolum gorunur */}
        {aktifTab === 3 && (<div>
          <BilgiKutusu baslik="Props = Disaridan Veri Gondermek" renk={C.orange}>
            Component'e parametre vermek gibi. Ayni component'i farkli verilerle kullanabilirsin.
          </BilgiKutusu>
          <Adim no="1" baslik="Props Alan Component" />
          <KodGosterici baslik="ProfilKarti.jsx" kod={`// { isim, yas, renk } = 3 props aliyoruz\nfunction ProfilKarti({ isim, yas, renk }) {\n  return (\n    // renk prop'unu border icin kullaniyoruz\n    <div style={{ borderLeft: "4px solid " + renk }}>\n      // {isim} = disaridan gelen isim degeri\n      <span>{isim}</span>\n      // {yas} = disaridan gelen yas degeri\n      <span>{yas} yasinda</span>\n    </div>\n  );\n}`} />
          <Adim no="2" baslik="Farkli Verilerle Kullan" />
          <KodGosterici baslik="App.jsx" kod={`// Ayni component, 3 farkli veri:\n<ProfilKarti isim="Ali"    yas={25} renk="#22D3EE" />\n<ProfilKarti isim="Ayse"   yas={30} renk="#10B981" />\n<ProfilKarti isim="Mehmet" yas={22} renk="#F97316" />\n\n// 1 component yazdik, 3 farkli kart oldu\n// Props DEGISTIRILEMEZ (read-only)`} />
          <Adim no="3" baslik="Sonuc" />
          <SonucEtiketi />
          <ProfilKarti isim="Ali" yas={25} renk={C.cyan} />
          <ProfilKarti isim="Ayse" yas={30} renk={C.green} />
          <ProfilKarti isim="Mehmet" yas={22} renk={C.orange} />
        </div>)}


        {/* ═══ SEKME 4: STATE ═══ */}
        {/* aktifTab === 4 ise bu bolum gorunur */}
        {aktifTab === 4 && (<div>
          <BilgiKutusu baslik="State = Component'in Ic Hafizasi" renk={C.yellow}>
            Props disaridan gelir ve degismez. State ise icte degisen veridir.
            Her degistiginde ekran otomatik guncellenir.
          </BilgiKutusu>
          {/* akis diyagrami */}
          <div style={{display:"flex",alignItems:"center",justifyContent:"center",gap:6,padding:14,background:C.card,borderRadius:10,marginBottom:16,flexWrap:"wrap"}}>
            {[{t:"Tikla",c:C.orange},{t:"setSayi()",c:C.purple},{t:"State degisir",c:C.teal},{t:"Ekran guncellenir",c:C.green}].map((st,i)=>(<div key={i} style={{display:"flex",alignItems:"center",gap:6}}><div style={{padding:"8px 14px",border:`2px solid ${st.c}`,borderRadius:8,fontSize:11,color:C.text}}>{st.t}</div>{i<3&&<span style={{color:C.cyan}}>&#8594;</span>}</div>))}
          </div>
          <Adim no="1" baslik="useState Kodu" />
          <KodGosterici baslik="Sayac.jsx" kod={`// useState'i React'ten ice aktar\nimport { useState } from "react";\n\nfunction Sayac() {\n\n  // sayi    = su anki deger (baslangic: 0)\n  // setSayi = degeri guncelleyen fonksiyon\n  // useState(0) = state olustur, baslangic 0\n  const [sayi, setSayi] = useState(0);\n\n  return (\n    <div>\n      // {sayi} = state'in guncel degeri\n      <p>Sayi: {sayi}</p>\n\n      // Tiklayinca setSayi cagirilir\n      // setSayi(sayi - 1) = 1 cikar\n      <button onClick={() => setSayi(sayi - 1)}>\n        Azalt\n      </button>\n\n      // setSayi(sayi + 1) = 1 ekle\n      // React degisikligi algilar, ekrani yeniler\n      <button onClick={() => setSayi(sayi + 1)}>\n        Artir\n      </button>\n\n      // setSayi(0) = sifirla\n      <button onClick={() => setSayi(0)}>\n        Sifirla\n      </button>\n    </div>\n  );\n}`} />
          <Adim no="2" baslik="Dene" />
          <SonucEtiketi />
          <Sayac />
          <BilgiKutusu baslik="Props vs State" renk={C.pink}>
            <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:16,marginTop:6}}>
              <div><div style={{fontWeight:700,color:C.teal,marginBottom:4}}>Props</div><div style={{lineHeight:1.8,fontSize:12}}>Disaridan gelir<br/>Degistirilemez<br/>Parent → Child</div></div>
              <div><div style={{fontWeight:700,color:C.orange,marginBottom:4}}>State</div><div style={{lineHeight:1.8,fontSize:12}}>Icte tanimlanir<br/>Degistirilebilir<br/>Degisince ekran guncellenir</div></div>
            </div>
          </BilgiKutusu>
        </div>)}


        {/* ═══ SEKME 5: MINI PROJE ═══ */}
        {/* aktifTab === 5 ise bu bolum gorunur */}
        {aktifTab === 5 && (<div>
          <BilgiKutusu baslik="Hepsini Birlestirelim" renk={C.green}>
            Component + JSX + Props + State = Yapilacaklar Listesi uygulamasi.
          </BilgiKutusu>
          <Adim no="1" baslik="State Tanimlari" />
          <KodGosterici baslik="YapilacaklarDemo.jsx — State" kod={`// input'taki metin (baslangicta bos)\nconst [gorev, setGorev] = useState("");\n\n// gorevler dizisi\n// Her eleman: { id, metin, tamam }\nconst [liste, setListe] = useState([\n  { id: 1, metin: "React ogren", tamam: true },\n  { id: 2, metin: "Component yaz", tamam: false },\n]);`} />
          <Adim no="2" baslik="Fonksiyonlar" />
          <KodGosterici baslik="YapilacaklarDemo.jsx — Fonksiyonlar" kod={`// Yeni gorev ekle\nfunction ekle() {\n  if (!gorev.trim()) return;   // bossa ekleme\n  // ...liste = eski listeyi kopyala\n  // sonuna yeni eleman ekle\n  setListe([...liste, {\n    id: Date.now(),             // benzersiz id\n    metin: gorev,               // input'taki metin\n    tamam: false,               // henuz tamamlanmamis\n  }]);\n  setGorev("");                 // input'u temizle\n}\n\n// Tamamlandi isaretle\nfunction toggle(id) {\n  // map = her elemani gez\n  // eslesen id'nin tamam degerini ters cevir\n  setListe(liste.map(g =>\n    g.id === id ? { ...g, tamam: !g.tamam } : g\n  ));\n}\n\n// Sil\nfunction sil(id) {\n  // filter = sadece silinmeyecekleri tut\n  setListe(liste.filter(g => g.id !== id));\n}`} />
          <Adim no="3" baslik="Canli Uygulama" />
          <SonucEtiketi />
          <YapilacaklarDemo />

          {/* ---- TEBRIKLER KUTUSU ---- */}
          <div style={{marginTop:20,padding:20,background:`linear-gradient(135deg,${C.teal},${C.purple})`,borderRadius:14,textAlign:"center"}}>
            <p style={{color:"#fff",fontSize:17,fontWeight:700,margin:0}}>Tebrikler! React'in temellerini ogrendin.</p>
            <div style={{display:"flex",justifyContent:"center",gap:12,marginTop:12,flexWrap:"wrap"}}>
              {/* kavramlari listele */}
              {["Component","JSX","Props","State"].map((x,i)=>(<div key={i} style={{padding:"5px 14px",background:"rgba(255,255,255,0.15)",borderRadius:20,color:"#fff",fontSize:12,fontWeight:600}}>{x}</div>))}
            </div>
            <p style={{color:"rgba(255,255,255,0.7)",fontSize:13,margin:"12px 0 0"}}>Sonraki adim: react.dev</p>
          </div>

        </div>)}
        {/* kosullu render bitti — 6 sekmeden sadece aktif olan gorunuyor */}


        {/* ---- SAYFA ALT NOTU ---- */}
        <p style={{textAlign:"center",color:C.dim,fontSize:11,marginTop:16}}>
          Bu demo React ile yazildi — gordugun her sey bir component.
        </p>

      </div>
      {/* icerik alani bitti */}

    </div>
    // en dis kapsayici bitti
  );
  // return bitti
}
// App component'i tamamlandi
