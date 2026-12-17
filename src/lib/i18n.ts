export type Locale = "tr" | "en" | "de" | "ru";

export const SUPPORTED_LOCALES: Locale[] = ["tr", "en", "de", "ru"];
export const DEFAULT_VERSION = "1.2.8";
export const GITHUB_REPO_URL = "https://github.com/Aronshire/ValoTools";
export const GITHUB_RELEASES_URL = "https://github.com/Aronshire/ValoTools/releases/latest";
export const GITHUB_ISSUES_URL = "https://github.com/Aronshire/ValoTools/issues";
export const DEFAULT_INSTALLER_URL = `https://github.com/Aronshire/ValoTools/releases/download/v${DEFAULT_VERSION}/ValoTools-Setup-${DEFAULT_VERSION}.exe`;

export interface TranslationSchema {
  nav: {
    features: string;
    preview: string;
    architecture: string;
    download: string;
    privacy: string;
    codeSigning: string;
    downloadBtn: string;
  };
  hero: {
    badge: string;
    titleLine1: string;
    titleAccent: string;
    subtitle: string;
    downloadCta: string;
    sourceCta: string;
    metaRuntime: string;
    metaNoAdmin: string;
    metaSafe: string;
    metaLangs: string;
    metaLicense: string;
    interactiveHint: string;
  };
  features: {
    eyebrow: string;
    heading: string;
    description: string;
    cards: {
      tag: string;
      title: string;
      desc: string;
    }[];
  };
  architecture: {
    eyebrow: string;
    heading: string;
    description: string;
    steps: {
      num: string;
      title: string;
      detail: string;
    }[];
    endpointsTitle: string;
    endpoints: {
      target: string;
      purpose: string;
      badge: string;
    }[];
  };
  download: {
    eyebrow: string;
    heading: string;
    description: string;
    installerCard: {
      badge: string;
      title: string;
      desc: string;
      bullets: string[];
      cta: string;
      allReleases: string;
      signingNote: string;
      signingLink: string;
    };
    sourceCard: {
      badge: string;
      title: string;
      desc: string;
      copy: string;
      copied: string;
      buildHint: string;
    };
  };
  footer: {
    tagline: string;
    product: string;
    legal: string;
    community: string;
    privacyLink: string;
    codeSigningLink: string;
    mitLicense: string;
    issues: string;
    riotDisclaimer: string;
  };
  privacyPage: {
    eyebrow: string;
    title: string;
    updated: string;
    intro: string;
    localTitle: string;
    localItems: string[];
    networkTitle: string;
    networkItems: string[];
    networkFooter: string;
    controlTitle: string;
    controlText: string;
    backHome: string;
  };
  codeSigningPage: {
    eyebrow: string;
    title: string;
    subtitle: string;
    statusTitle: string;
    statusText: string;
    rolesTitle: string;
    rolesItems: string[];
    procedureTitle: string;
    procedureItems: string[];
    signpathTitle: string;
    signpathText: string;
    localSignTitle: string;
    localSignText: string;
    verifyTitle: string;
    verifyText: string;
    backHome: string;
  };
}

export const translations: Record<Locale, TranslationSchema> = {
  tr: {
    nav: {
      features: "Özellikler",
      preview: "Canlı Önizleme",
      architecture: "Mimari & Güvenlik",
      download: "İndir",
      privacy: "Gizlilik",
      codeSigning: "Kod İmzalama",
      downloadBtn: "Windows İçin İndir",
    },
    hero: {
      badge: "YEREL VALORANT MASAÜSTÜ YARDIMCISI",
      titleLine1: "MAÇ BAŞLAMADAN",
      titleAccent: "KONTROLÜ ELE AL.",
      subtitle:
        "ValoTools; C# ve .NET 10 WPF ile geliştirilmiş, tamamen yerel çalışan açık kaynaklı bir VALORANT masaüstü aracıdır. Otomatik bölge algılama ile ajan seçimi, ajana özel silah skini profilleri (Ajan Skinleri), canlı maç oyuncu skinleri, yerel mesaj geçmişi ve Discord Rich Presence özelliklerini 4 dil desteğiyle (TR, EN, DE, RU) sunar.",
      downloadCta: "ValoTools Kurulumunu İndir",
      sourceCta: "GitHub'da İncele",
      metaRuntime: ".NET 10 Runtime Dahil",
      metaNoAdmin: "Yönetici İzni Gerekmez",
      metaSafe: "Bellek Okuma / Enjeksiyon Yok",
      metaLangs: "TR • EN • DE • RU Arayüz",
      metaLicense: "MIT Açık Kaynak",
      interactiveHint:
        "Aşağıdaki interaktif simülasyonda Ajan Skinleri, Oyuncu Skinleri ve dil seçeneklerine tıklayarak v1.2.8'i canlı deneyimleyin",
    },
    features: {
      eyebrow: "VALOTOOLS / ÖZELLİKLER",
      heading: "HIZ, ÖZELLEŞTİRME VE YEREL KONTROL",
      description:
        "Oyun dosyalarına veya belleğine dokunmadan, yalnızca yerel Riot Client oturumu ve resmi/topluluk HTTP uç noktaları üzerinden çalışan modern araç seti.",
      cards: [
        {
          tag: "01 / AJAN SEÇİMİ",
          title: "Otomatik Bölge & Ajan Kilitleme",
          desc: "Oynanabilir ajanları role göre filtreleyin veya arayın. Manuel bölge seçimi yoktur; aktif GLZ oturumu, Riot Client verisi veya ShooterGame.log üzerinden bölgeyi otomatik çözer ve seçim ekranında ajanınızı kilitler.",
        },
        {
          tag: "02 / AJAN SKİNLERİ • YENİ",
          title: "Ajana Özel Skin & Uğur Profilleri",
          desc: "Her ajana özel silah skini, renk varyantı ve uğur dizilimleri atayın veya o an oyunda takılı olan dizilimi tek tıkla kaydedin. Otomatik uygulama açıkken ajan kilitlendiği anda kayıtlı skin profiliniz maça girmeden kuşanılır.",
        },
        {
          tag: "03 / CEPHANELİK",
          title: "Canlı Maç Oyuncu Skinleri",
          desc: "Aktif maç kimliğini 10 saniyede bir kontrol eder. Maç başladığında oyuncuları BLUE ve RED takımlarına ayırır; seçtiğiniz oyuncunun tüm silah skinlerini ve uğurlarını 4 sütunlu VALORANT cephanelik düzeninde gösterir.",
        },
        {
          tag: "04 / SOHBET & 4 DİL",
          title: "Yerel Mesaj Geçmişi & Çoklu Dil",
          desc: "Yerel Riot Client üzerinden konuşmaları yalnızca seçtiğinizde bellekte görüntüler; diske kaydetmez. Arayüzü yan menüden yeniden başlatmadan Türkçe, İngilizce, Almanca ve Rusça arasında anlık değiştirin.",
        },
        {
          tag: "05 / ENTEGRASYON",
          title: "Discord Rich Presence",
          desc: "Yan menüdeki tek bir anahtarla oyun aşamasını, kuyruğu, haritayı, seçili ajanı ve canlı maç skorunu yerel IPC üzerinden Discord masaüstü uygulamanızda paylaşın. İstediğiniz an tek tıkla kapatın.",
        },
        {
          tag: "06 / GÜVENLİK & GÜNCELLEME",
          title: "Sıfır Bellek Müdahalesi & SHA-256",
          desc: "Oyun belleğini okumaz, taramaz, DLL enjekte etmez ve oyun içi overlay oluşturmaz. Kurulu uygulama yeni sürümleri GitHub Releases üzerinden indirip SHA-256 özetiyle doğrular.",
        },
      ],
    },
    architecture: {
      eyebrow: "VALOTOOLS / MİMARİ & GİZLİLİK",
      heading: "BİLGİSAYARINIZDA KALAN VERİLER",
      description:
        "ValoTools geliştiricisine ait hiçbir sunucu, hesap sistemi, reklam veya telemetri bulunmaz. Riot kimlik bilgileriniz ve oturum belirteçleriniz yalnızca uygulama belleğinde (RAM) tutulur.",
      steps: [
        {
          num: "01",
          title: "Yerel Riot Oturumu Algılama",
          detail:
            "Riot Client ve VALORANT açıkken yerel lockfile (127.0.0.1) üzerinden oturumu algılar, Riot ID'nizi bağlantı kartında gösterir ve bölgeyi otomatik belirler.",
        },
        {
          num: "02",
          title: "Ajana Özel Cephanelik & Katalog",
          detail:
            "Ajan, harita, silah skini ve uğur görsellerini token göndermeden valorant-api.com üzerinden alır; ajan başına oluşturduğunuz skin profillerini yerelde agent-loadouts.json dosyasında saklar.",
        },
        {
          num: "03",
          title: "İsteğe Bağlı İzleme & Paylaşım",
          detail:
            "Ajan izleme ve skin profili uygulama yalnızca sizin kontrolünüzde çalışır. Mesajlar ve oturum token'ları asla settings.json dosyasına veya günlük kayıtlarına yazılmaz.",
        },
      ],
      endpointsTitle: "Ağ & Yerel Bağlantı Haritası",
      endpoints: [
        {
          target: "127.0.0.1 (Yerel Riot Client)",
          purpose: "Oturum algılama, geçici bellek içi token ve seçilen konuşmanın yerel mesaj geçmişi",
          badge: "Sadece Yerel",
        },
        {
          target: "valorant-api.com",
          purpose: "Herkese açık ajan, harita, silah skini ve buddy görsel katalogları (Token gönderilmez)",
          badge: "Genel Katalog",
        },
        {
          target: "Riot Pregame, Core-Game & Personalization",
          purpose: "İzleme açıkken ajan kilitleme; Ajan Skinleri için sahip olunan kozmetikleri okuma ve kayıtlı profili uygulama; maç kadrosu/cephanelik okuma",
          badge: "İstemci HTTP API",
        },
        {
          target: "Discord Yerel IPC Pipe",
          purpose: "İsteğe bağlı Rich Presence durum paylaşımı (Ağ isteği yapılmaz, yerel IPC kullanılır)",
          badge: "Yerel IPC",
        },
        {
          target: "api.github.com",
          purpose: "Yeni ValoTools sürüm kontrolü ve SHA-256 doğrulamalı kurulum indirmesi",
          badge: "Güncelleme",
        },
      ],
    },
    download: {
      eyebrow: "VALOTOOLS / KURULUM",
      heading: "HEMEN İNDİR VEYA KAYNAKTAN DERLE",
      description:
        "Windows 10 ve Windows 11 (x64) için Türkçe, İngilizce, Almanca ve Rusça destekli tek paket kurulum. Eski ValoInsta kurulumlarını ayarlarınızı koruyarak otomatik günceller.",
      installerCard: {
        badge: "ÖNERİLEN • WINDOWS 10/11 (x64)",
        title: "Windows Kurulum Paketi",
        desc: ".NET 10 Desktop Runtime pakete dahildir; ek bir çerçeve kurmanıza gerek kalmaz. Yönetici izni istemeden mevcut kullanıcı hesabınıza kurulur ve Windows Uygulamalar menüsünden kolayca kaldırılabilir.",
        bullets: [
          "Özel koyu başlık çubuğu, Başlat menüsü ve isteğe bağlı masaüstü kısayolu",
          "4 dil desteği (TR, EN, DE, RU) ve ajana özel skin profilleri (Ajan Skinleri)",
          "SHA-256 özet doğrulamalı yerleşik otomatik güncelleme denetleyicisi",
        ],
        cta: "İndir:",
        allReleases: "Tüm GitHub Sürümleri",
        signingNote:
          "Not: Mevcut kurulum paketi henüz kod imzalama sertifikası kullanmadığından Windows SmartScreen yayıncıyı doğrulayamaz.",
        signingLink: "Kod imzalama politikasını incele →",
      },
      sourceCard: {
        badge: "GELİŞTİRİCİLER İÇİN • .NET 10 SDK",
        title: "Kaynak Koddan Çalıştır",
        desc: "ValoTools tamamen açık kaynaklıdır (MIT). Depoyu klonlayarak doğrudan .NET 10 SDK ile çalıştırabilir veya Inno Setup 7 ile kendi kurulum paketinizi üretebilirsiniz.",
        copy: "Kopyala",
        copied: "Kopyalandı",
        buildHint: "Taşınabilir sürüm ve kurulum paketi üretmek için:",
      },
    },
    footer: {
      tagline:
        "C# ve .NET 10 WPF ile geliştirilmiş, 4 dil destekli ve gizlilik odaklı yerel VALORANT masaüstü yardımcısı.",
      product: "Ürün",
      legal: "Politikalar & Şeffaflık",
      community: "Açık Kaynak",
      privacyLink: "Gizlilik Politikası",
      codeSigningLink: "Kod İmzalama Politikası",
      mitLicense: "MIT Lisansı",
      issues: "Hata Bildir / Öneri",
      riotDisclaimer:
        "ValoTools, Riot Games tarafından desteklenmemekte veya onaylanmamaktadır ve Riot Games'in ya da VALORANT'ın resmi olarak üretilmesinde veya yönetilmesinde yer alan herhangi bir kişinin görüşlerini veya düşüncelerini yansıtmaz. VALORANT ve Riot Games, Riot Games, Inc.'in ticari markaları veya tescilli ticari markalarıdır.",
    },
    privacyPage: {
      eyebrow: "VALOTOOLS / GİZLİLİK",
      title: "Gizlilik Politikası",
      updated: "Son güncelleme: 17 Aralık 2026",
      intro:
        "ValoTools yerel bir Windows uygulamasıdır. Geliştirici tarafından işletilen hiçbir sunucusu, hesap sistemi, reklamı veya analitik/telemetri takibi yoktur. Riot kimlik bilgilerinizi, Riot ID'nizi, maç verilerinizi veya günlük kayıtlarınızı ValoTools geliştiricisine göndermez.",
      localTitle: "Bilgisayarınızda Kullanılan Veriler",
      localItems: [
        "ValoTools, Riot Client lockfile dosyasını ve oyun bölgesini belirlemek için gerektiğinde güncel ShooterGame.log dosyasını okur. Riot Client ile yerel HTTPS arayüzü (127.0.0.1) üzerinden iletişim kurar.",
        "Görüntülemek üzere mevcut Riot ID'yi okur ve yerel Riot Client'tan geçici oturum belirteçleri (token) alır. Bu belirteçler yalnızca uygulama belleğinde (RAM) tutulur ve yalnızca istenen VALORANT API çağrılarını yapmak için kullanılır. ValoTools ayar dosyalarına yazılmaz.",
        "Seçilen ajan kimliği, arayüz dil tercihi (tr, en, de veya ru) ve otomatik ajan skin profili uygulama anahtarı %APPDATA%\\ValoTools\\settings.json dosyasına kaydedilir. Ajan Skinleri sayfasında yapılandırılan ajan bazlı silah skini ve uğur profilleri yerelde %APPDATA%\\ValoTools\\agent-loadouts.json dosyasında saklanır. İlk kullanımda önceki seçimi geri yüklemek için eski %APPDATA%\\ValoInsta\\settings.json dosyası okunabilir.",
        "Mesaj Geçmişi sayfası, etkin konuşma üst verilerini ve katılımcı adlarını yerel Riot Client'tan okur. Mesaj içerikleri yalnızca siz bir konuşmayı seçtikten sonra istenir ve bellekte görüntülenir; ValoTools ayarlarına veya hata ayıklama günlüklerine kaydedilmez, Discord'a veya ValoTools geliştiricisine gönderilmez.",
        "Etkinleştirilirse Discord Rich Presence, yerel VALORANT oturum durumunu okur ve oyun aşamasını, kuyruğu, haritayı, ajanı, skoru, aşama başlangıç zamanını ve genel görsel URL'lerini Discord RPC C# kütüphanesi aracılığıyla yerel IPC hattı üzerinden çalışan Discord masaüstü istemcisine gönderir. Discord'a Riot kimlik bilgisi, Riot ID veya maç kimliği göndermez.",
        "İndirilen güncelleme kurulum dosyaları kullanıcı tarafından kaldırılana kadar %LOCALAPPDATA%\\ValoTools\\Updates klasöründe tutulur. Uygulama kurulumu sunmadan önce dosyanın SHA-256 özetini doğrular.",
      ],
      networkTitle: "Ağ Bağlantıları",
      networkItems: [
        "valorant-api.com: Herkese açık ajan, harita, silah skini ve uğur kataloglarını sağlar. Görseller bu API tarafından sağlanan URL'lerden yüklenir. Bu isteklere hiçbir Riot belirteci gönderilmez.",
        "Yerel Riot Client Sohbet Uç Noktaları: Konuşma listesini, katılımcı adlarını ve seçtiğiniz konuşmanın mesaj geçmişini sağlar. Mesaj metinleri ValoTools belleğinde kalır ve hiçbir yere yüklenmez.",
        "Riot Games VALORANT Oyun Servisi: Discord Rich Presence açıkken, Oyuncu Skinleri sayfası görüntülendiğinde veya Ajan Skinleri sayfası sahip olunan kozmetikleri okurken / kayıtlı ajan dizilimini uygularken (GET/PUT /personalization/v3/players/{puuid}/playerloadout) kimlik doğrulamalı pregame, canlı maç, entitlement ve kişiselleştirme istekleri alır. Ajan kilitleme isteği yalnızca kullanıcı izlemeyi başlattıktan sonra gönderilir.",
        "Discord Rich Presence: Discord'un yerel IPC bağlantısını kullanır; ValoTools Discord'a ayrı bir ağ isteği yapmaz. Discord masaüstü uygulaması kendi ağ bağlantısını yönetir ve yalnızca yukarıda açıklanan Rich Presence alanlarını alır.",
        "api.github.com: Kurulu uygulama açıldığında, çalışırken 30 dakikada bir veya kullanıcı güncelleme düğmesine bastığında yeni ValoTools sürümleri için sorgulanır. Daha yeni bir sürüm varsa kurulum dosyası GitHub'dan indirilir. GitHub'a hiçbir Riot belirteci veya Riot ID gönderilmez.",
      ],
      networkFooter:
        "Bu servisler bir ağ isteği için gereken cihazın genel IP adresi gibi standart ağ bilgilerini alır. Bu bilgilerin işlenmesi ilgili servislerin kendi gizlilik politikalarına tabidir (Riot Games Gizlilik Bildirimi ve GitHub Gizlilik Beyanı). Topluluk tarafından işletilen valorant-api.com servisi ValoTools ve Riot Games'ten bağımsızdır.",
      controlTitle: "Kontrol ve Verilerin Silinmesi",
      controlText:
        "Ajan izleme yalnızca kullanıcı bir ajan seçip 'İzlemeyi Başlat' düğmesine bastıktan sonra başlar. Güncelleme kurulumu yalnızca kullanıcı 'Güncellemeyi kur' düğmesine bastıktan sonra başlar. ValoTools'u kapatmak tüm izleme ve güncelleme denetimlerini durdurur. Yerelde saklanan ValoTools verilerini tamamen kaldırmak için uygulamayı kapattıktan sonra %APPDATA%\\ValoTools ve %LOCALAPPDATA%\\ValoTools klasörlerini silebilirsiniz.",
      backHome: "← Ana Sayfaya Dön",
    },
    codeSigningPage: {
      eyebrow: "VALOTOOLS / KOD İMZALAMA",
      title: "Kod İmzalama Politikası",
      subtitle: "Windows kurulum paketlerinin mevcut imza durumu, ekip rolleri, iki aşamalı SignPath CI hattı ve yerel signtool desteği.",
      statusTitle: "Mevcut Durum",
      statusText:
        "ValoTools 1.2.8 ve önceki Windows kurulum paketleri şu an için imzasızdır (unsigned). Proje güvenilir bir açık kaynak kod imzalama süreci üzerinde çalışmaktadır; hiçbir sürüm, Windows Authenticode imzası doğrulanana kadar imzalı olarak tanımlanmaz. MIT lisansının eklenmesi mevcut ikili dosyaları otomatik olarak imzalamaz.",
      rolesTitle: "Proje ve Sürüm Rolleri",
      rolesItems: [
        "Yazar, Birleştirici (Committer) ve Kod İnceleyici (Reviewer): Aronshire — diğer katkıda bulunanların değişiklikleri birleştirilmeden önce incelenir.",
        "Sürüm Onaylayıcısı (Release Approver): Aronshire.",
      ],
      procedureTitle: "Yayımlama ve Derleme Süreci",
      procedureItems: [
        "Bakımı yapılan kaynak kod ve derleme betikleri GitHub üzerinde Aronshire/ValoTools deposunda yer alır.",
        "Her sürüm, ValoTools.csproj içindeki Version ve installer/ValoTools.iss içindeki AppVersion ile birebir eşleşen bir vX.Y.Z etiketinden GitHub-hosted Windows runner (.github/workflows/release.yml) üzerinde derlenir.",
        "Yalnızca ValoTools'un kendi derlenen ikili dosyaları (ValoTools.exe, ValoTools.dll) ve Inno Setup kurulum paketi (ValoTools-Setup-X.Y.Z.exe) proje kod imzalamasına gönderilir; pakete dahil Microsoft .NET çalışma zamanı kütüphaneleri kendi orijinal Microsoft imzalarını korur.",
      ],
      signpathTitle: "SignPath Foundation (İki Aşamalı CI İmzalama)",
      signpathText:
        "SignPath Foundation projeyi kabul ettiğinde, sürüm imzalama işlemlerinde SignPath Foundation sertifikası ile SignPath.io kullanılacaktır. SIGNPATH_ORGANIZATION_ID ve SIGNPATH_API_TOKEN tanımlandığında release.yml iki aşamalı imzalama hattını etkinleştirir: (1) 'app-binaries' yapılandırması kurulum paketlenmeden önce ValoTools.exe ve ValoTools.dll dosyalarını imzalar, (2) 'installer' yapılandırması üretilen ValoTools-Setup-X.Y.Z.exe paketini imzalar. Her iki aşama da Get-AuthenticodeSignature (Status == Valid) doğrulaması yapar ve manuel onay gerektirir.",
      localSignTitle: "Yerel signtool.exe Desteği (installer/build.ps1)",
      localSignText:
        "Yerel veya bulut-HSM sertifika imzalaması (ör. Certum SimplySign, Windows Sertifika Deposu veya PFX) için installer/build.ps1; RFC 3161 zaman damgalı SHA-256 Authenticode imzalamasını (-SignThumbprint, -SignSubjectName, -SignPfxPath ve -RequireSignature parametreleriyle) destekler.",
      verifyTitle: "Bütünlük Doğrulaması (SHA-256)",
      verifyText:
        "Uygulama içi otomatik güncelleyici, indirilen her ValoTools-Setup-<sürüm>.exe paketini çalıştırmadan önce GitHub Releases API tarafından yayımlanan resmi SHA-256 özetiyle karşılaştırarak dosya bütünlüğünü doğrular.",
      backHome: "← Ana Sayfaya Dön",
    },
  },

  en: {
    nav: {
      features: "Features",
      preview: "Live Preview",
      architecture: "Architecture & Safety",
      download: "Download",
      privacy: "Privacy",
      codeSigning: "Code Signing",
      downloadBtn: "Download for Windows",
    },
    hero: {
      badge: "LOCAL VALORANT DESKTOP COMPANION",
      titleLine1: "TAKE CONTROL BEFORE",
      titleAccent: "THE MATCH BEGINS.",
      subtitle:
        "ValoTools is an open-source, locally running VALORANT desktop app built with C# and .NET 10 WPF. Automatic region detection for agent select, per-agent weapon skin presets (Agent Loadouts), live match player skins, local chat history, and Discord Rich Presence — with live TR, EN, DE, and RU localization.",
      downloadCta: "Download ValoTools Setup",
      sourceCta: "View on GitHub",
      metaRuntime: "Includes .NET 10 Runtime",
      metaNoAdmin: "No Admin Rights Needed",
      metaSafe: "No Memory Read / No Injection",
      metaLangs: "TR • EN • DE • RU Live UI",
      metaLicense: "MIT Open Source",
      interactiveHint:
        "Click through Agent Loadouts, Player Skins, and live language chips in the simulator below to try v1.2.8",
    },
    features: {
      eyebrow: "VALOTOOLS / FEATURES",
      heading: "SPEED, CUSTOMIZATION & LOCAL CONTROL",
      description:
        "Built strictly around local Riot Client session endpoints and public catalogs — never touching game memory, never injecting DLLs, and never rendering overlays.",
      cards: [
        {
          tag: "01 / AGENT SELECT",
          title: "Auto-Region & Agent Locking",
          desc: "Filter playable agents by role or search instantly. No manual region dropdown: ValoTools resolves your region from the active GLZ session, Riot Client data, or ShooterGame.log and locks your chosen agent in pregame.",
        },
        {
          tag: "02 / AGENT LOADOUTS • NEW",
          title: "Per-Agent Skin & Buddy Presets",
          desc: "Assign custom weapon skins, color variants, and gun buddies to each agent in a 4-column arsenal editor — or snapshot your active in-game loadout in one click. With Auto-Apply enabled, locking an agent automatically equips their skin preset.",
        },
        {
          tag: "03 / ARSENAL",
          title: "Live Match Player Skins",
          desc: "Polls the active match ID every 10 seconds. Separates players into BLUE and RED teams and showcases any selected player's equipped weapon skins and gun buddies in a four-column VALORANT arsenal layout.",
        },
        {
          tag: "04 / CHAT & 4 LANGUAGES",
          title: "Local Chat History & Multilingual UI",
          desc: "Reads conversations on demand from your local Riot Client strictly in RAM — never saved or uploaded. Switch the UI live between Turkish, English, German, and Russian from the sidebar without restarting.",
        },
        {
          tag: "05 / INTEGRATION",
          title: "Discord Rich Presence",
          desc: "Publish your live VALORANT state — queue, map, agent, and live match score — to the Discord desktop app over local IPC with a single sidebar switch. Disable anytime.",
        },
        {
          tag: "06 / SAFETY & UPDATES",
          title: "Zero Memory Access & SHA-256 Updater",
          desc: "Does not read process memory, inject DLLs, hook functions, or draw overlays. Installed builds check GitHub Releases and verify published SHA-256 digests before updating.",
        },
      ],
    },
    architecture: {
      eyebrow: "VALOTOOLS / ARCHITECTURE & PRIVACY",
      heading: "YOUR DATA STAYS ON YOUR PC",
      description:
        "ValoTools has no developer-operated server, no account system, no ads, and zero analytics. Riot credentials and temporary session tokens stay exclusively in application memory.",
      steps: [
        {
          num: "01",
          title: "Local Riot Session Detection",
          detail:
            "Detects an active session via the local Riot Client lockfile (127.0.0.1), displays your Riot ID in the sidebar connection card, and determines your region automatically.",
        },
        {
          num: "02",
          title: "Per-Agent Loadout Store & Public Catalog",
          detail:
            "Loads agent, map, weapon-skin, and gun-buddy artwork from valorant-api.com without tokens, and saves your custom per-agent skin presets locally in %APPDATA%\\ValoTools\\agent-loadouts.json.",
        },
        {
          num: "03",
          title: "Opt-In Monitoring & Presence",
          detail:
            "Monitoring and skin preset application only run under your control. Chat messages and temporary tokens are never written to settings.json or debug logs.",
        },
      ],
      endpointsTitle: "Network & Local Connection Map",
      endpoints: [
        {
          target: "127.0.0.1 (Local Riot Client)",
          purpose: "Session detection, temporary in-memory tokens, and on-demand local conversation history",
          badge: "Local Only",
        },
        {
          target: "valorant-api.com",
          purpose: "Public agent, map, weapon-skin, and gun-buddy artwork catalogs (No Riot token sent)",
          badge: "Public Catalog",
        },
        {
          target: "Riot Pregame, Core-Game & Personalization",
          purpose: "Agent lock when monitoring; owned cosmetics & per-agent loadout sync in Agent Loadouts; match roster & skins in Player Skins",
          badge: "Client HTTP API",
        },
        {
          target: "Discord Local IPC Pipe",
          purpose: "Optional Rich Presence status updates sent locally to the running Discord desktop client",
          badge: "Local IPC",
        },
        {
          target: "api.github.com",
          purpose: "Release update checks and SHA-256 verified Windows setup downloads",
          badge: "Updater",
        },
      ],
    },
    download: {
      eyebrow: "VALOTOOLS / DOWNLOAD",
      heading: "INSTALL READY OR BUILD FROM SOURCE",
      description:
        "Single-package x64 Windows 10 & 11 installer with Turkish, English, German, and Russian setup support. Seamlessly upgrades older ValoInsta installations.",
      installerCard: {
        badge: "RECOMMENDED • WINDOWS 10/11 (x64)",
        title: "Windows Setup Installer",
        desc: "Includes the .NET 10 Desktop Runtime out of the box. Installs per-user without requiring Administrator privileges, adds Start menu shortcuts, and uninstalls cleanly via Windows Apps settings.",
        bullets: [
          "Sleek custom dark titlebar, Start menu shortcut & optional desktop shortcut",
          "4 UI languages (TR, EN, DE, RU) + per-agent weapon skin presets (Agent Loadouts)",
          "Built-in background updater with SHA-256 digest verification",
        ],
        cta: "Download:",
        allReleases: "All GitHub Releases",
        signingNote:
          "Note: Current distributions do not yet use a code-signing certificate, so Windows SmartScreen cannot verify the publisher.",
        signingLink: "Read the code-signing policy →",
      },
      sourceCard: {
        badge: "FOR DEVELOPERS • .NET 10 SDK",
        title: "Run From Source",
        desc: "ValoTools is 100% open source under the MIT License. Clone the repository to run directly with the .NET 10 SDK or package your own installer with Inno Setup 7.",
        copy: "Copy",
        copied: "Copied",
        buildHint: "To build the framework-dependent portable app & setup:",
      },
    },
    footer: {
      tagline:
        "Privacy-first local VALORANT desktop companion built with C# and .NET 10 WPF, supporting TR, EN, DE, and RU.",
      product: "Product",
      legal: "Policies & Transparency",
      community: "Open Source",
      privacyLink: "Privacy Policy",
      codeSigningLink: "Code Signing Policy",
      mitLicense: "MIT License",
      issues: "Report Issue / Feedback",
      riotDisclaimer:
        "ValoTools isn't endorsed by Riot Games and doesn't reflect the views or opinions of Riot Games or anyone officially involved in producing or managing Riot Games properties. Riot Games, and all associated properties are trademarks or registered trademarks of Riot Games, Inc.",
    },
    privacyPage: {
      eyebrow: "VALOTOOLS / PRIVACY",
      title: "Privacy Policy",
      updated: "Last updated: 17 December 2026",
      intro:
        "ValoTools is a local Windows application. It has no developer-operated server, account system, advertising, or analytics. It does not send Riot credentials, Riot ID, match data, or logs to the ValoTools maintainer.",
      localTitle: "Data Used on Your Computer",
      localItems: [
        "ValoTools reads the Riot Client lockfile and, when necessary to determine the game region, the recent ShooterGame.log file. It communicates with the Riot Client through its local HTTPS interface (127.0.0.1).",
        "It reads the current Riot ID for display and obtains temporary session tokens from the local Riot Client. These tokens are kept in application memory and used only to make the requested VALORANT API calls. They are not written to ValoTools settings.",
        "The selected agent ID, UI language preference (tr, en, de, or ru), and automatic agent-loadout toggle are saved in %APPDATA%\\ValoTools\\settings.json. Per-agent weapon skin and gun-buddy presets configured in Agent Loadouts (Ajan Skinleri) are stored locally in %APPDATA%\\ValoTools\\agent-loadouts.json. On first use, an older %APPDATA%\\ValoInsta\\settings.json may be read to restore the previous selection.",
        "The Chat History (Mesaj Geçmişi) page reads active conversation metadata and participant names from the local Riot Client. Message contents are requested only after you select a conversation and are displayed in memory; they are not saved to ValoTools settings or debug logs, sent to Discord, or sent to the ValoTools maintainer.",
        "If enabled, Discord Rich Presence reads the local VALORANT session state and sends the game phase, queue, map, agent, score, phase start time, and public artwork URLs to the running Discord desktop client over its local IPC pipe using the Discord RPC C# library. It does not send Riot credentials, Riot ID, or match ID to Discord.",
        "Downloaded installers are stored in %LOCALAPPDATA%\\ValoTools\\Updates until removed by the user. The application verifies their SHA-256 digest before offering installation.",
      ],
      networkTitle: "Network Connections",
      networkItems: [
        "valorant-api.com supplies the public agent, map, weapon-skin, and gun-buddy catalogs. Public artwork is loaded from the image URLs supplied by that API. No Riot token is sent with these requests.",
        "The local Riot Client's chat endpoints provide the conversation list, participant names, and the message history for the conversation you select. Message text stays in ValoTools memory and is not uploaded.",
        "Riot Games' VALORANT game service receives authenticated pregame, live-match, entitlement, and player-personalization requests when Discord Rich Presence is enabled, when Player Skins is open, or when Agent Loadouts reads owned cosmetics / applies a saved per-agent loadout (GET/PUT /personalization/v3/players/{puuid}/playerloadout). Agent locking is requested only after the user starts monitoring.",
        "Discord Rich Presence uses Discord's local IPC connection; ValoTools does not make a separate network request to Discord. Discord's desktop client handles its own network connection and receives only the Rich Presence fields described above.",
        "api.github.com is queried for new ValoTools releases when the installed app starts, every 30 minutes while it runs, or when the user presses the update button. If a newer release is available, its installer is downloaded from GitHub. No Riot token or Riot ID is sent to GitHub.",
      ],
      networkFooter:
        "These services receive the normal network information required for a request, such as the device's public IP address. Their handling of that information is governed by their own policies: Riot Games Privacy Notice and GitHub Privacy Statement. The community-run valorant-api.com service is independent of ValoTools and Riot Games.",
      controlTitle: "Control and Deletion",
      controlText:
        "Agent monitoring starts only after the user selects an agent and presses Start Monitoring. The update installer starts only after the user presses Install Update. Closing ValoTools stops its monitoring and update checks. To remove locally stored ValoTools data, delete %APPDATA%\\ValoTools and %LOCALAPPDATA%\\ValoTools after closing the application.",
      backHome: "← Back to Home",
    },
    codeSigningPage: {
      eyebrow: "VALOTOOLS / CODE SIGNING",
      title: "Code Signing Policy",
      subtitle: "Current Authenticode signing status, team roles, two-stage SignPath CI pipeline, and local signtool support.",
      statusTitle: "Current Status",
      statusText:
        "ValoTools 1.2.8 and earlier Windows installers are currently unsigned. The project is seeking a trusted code-signing route; a release must not be described as signed until its Authenticode signature has been verified. Adding the MIT license does not sign existing binaries.",
      rolesTitle: "Team Roles",
      rolesItems: [
        "Author, Committer, and Reviewer: Aronshire (contributions from other authors are reviewed before merging).",
        "Release Approver: Aronshire.",
      ],
      procedureTitle: "Intended Release Procedure",
      procedureItems: [
        "The maintained source code and build scripts reside in Aronshire/ValoTools on GitHub.",
        "A release is built on a GitHub-hosted Windows runner (.github/workflows/release.yml) from a vX.Y.Z tag matching Version in ValoTools.csproj and AppVersion in installer/ValoTools.iss.",
        "Only ValoTools' own compiled binaries (ValoTools.exe, ValoTools.dll) and the resulting Inno Setup installer (ValoTools-Setup-X.Y.Z.exe) are submitted for project code signing; bundled Microsoft .NET runtime libraries retain their original Microsoft signatures.",
      ],
      signpathTitle: "SignPath Foundation (Two-Stage CI Signing)",
      signpathText:
        "If SignPath Foundation accepts the project, release signing will use SignPath.io with a certificate issued to SignPath Foundation. Once SIGNPATH_ORGANIZATION_ID and SIGNPATH_API_TOKEN are configured, release.yml runs two signing stages with manual approval: (1) 'app-binaries' signs ValoTools.exe and ValoTools.dll before packaging, and (2) 'installer' signs ValoTools-Setup-X.Y.Z.exe. Both stages verify Get-AuthenticodeSignature (Status == Valid) before publishing.",
      localSignTitle: "Local signtool.exe Support (installer/build.ps1)",
      localSignText:
        "For local or cloud-HSM certificate signing (e.g., Certum SimplySign, Windows Certificate Store, or PFX), installer/build.ps1 supports SHA-256 Authenticode signing with RFC 3161 timestamping (-SignThumbprint, -SignSubjectName, -SignPfxPath, and -RequireSignature).",
      verifyTitle: "SHA-256 Integrity Verification",
      verifyText:
        "The built-in updater verifies every downloaded ValoTools-Setup-<version>.exe binary against the official SHA-256 digest published by GitHub Releases before offering installation.",
      backHome: "← Back to Home",
    },
  },

  de: {
    nav: {
      features: "Funktionen",
      preview: "Live-Vorschau",
      architecture: "Architektur & Sicherheit",
      download: "Download",
      privacy: "Datenschutz",
      codeSigning: "Code-Signierung",
      downloadBtn: "Für Windows laden",
    },
    hero: {
      badge: "LOKALER VALORANT-DESKTOP-BEGLEITER",
      titleLine1: "ÜBERNIMM DIE KONTROLLE",
      titleAccent: "VOR DEM MATCH.",
      subtitle:
        "ValoTools ist eine quelloffene, lokal laufende VALORANT-Desktop-App auf Basis von C# und .NET 10 WPF. Automatische Regionserkennung für die Agentenauswahl, eigene Waffen-Skin-Profile pro Agent (Agenten-Loadouts), Live-Spieler-Skins, lokaler Chatverlauf und Discord Rich Presence — auf TR, EN, DE und RU.",
      downloadCta: "ValoTools-Setup herunterladen",
      sourceCta: "Auf GitHub ansehen",
      metaRuntime: ".NET 10 Runtime enthalten",
      metaNoAdmin: "Keine Admin-Rechte nötig",
      metaSafe: "Kein Speicherzugriff / Keine Injektion",
      metaLangs: "TR • EN • DE • RU Oberfläche",
      metaLicense: "MIT Open Source",
      interactiveHint:
        "Klicke unten im interaktiven Simulator durch Agenten-Loadouts, Spieler-Skins und Sprachoptionen",
    },
    features: {
      eyebrow: "VALOTOOLS / FUNKTIONEN",
      heading: "TEMPO, ANPASSUNG & LOKALE KONTROLLE",
      description:
        "Arbeitet ausschließlich über lokale Riot-Client-Sitzungen und öffentliche Kataloge — ohne Prozessspeicher zu lesen, ohne DLL-Injektion und ohne In-Game-Overlay.",
      cards: [
        {
          tag: "01 / AGENTENAUSWAHL",
          title: "Auto-Region & Agenten-Lock",
          desc: "Filtere Agenten nach Rolle oder suche direkt. Keine manuelle Regionsauswahl: ValoTools erkennt deine Region automatisch über GLZ-Sitzung, Riot Client oder ShooterGame.log.",
        },
        {
          tag: "02 / AGENTEN-LOADOUTS • NEU",
          title: "Eigene Skin-Profile pro Agent",
          desc: "Weise jedem Agenten eigene Waffenskins, Farbvarianten und Talismane zu oder speichere dein aktives In-Game-Loadout mit einem Klick. Mit Auto-Anwenden wird das Profil beim Einloggen automatisch ausgerüstet.",
        },
        {
          tag: "03 / ARSENAL",
          title: "Live-Match Spieler-Skins",
          desc: "Prüft alle 10 Sekunden die Match-ID, teilt Spieler in Team BLUE und RED auf und zeigt alle ausgerüsteten Skins und Talismane im 4-Spalten-Arsenal.",
        },
        {
          tag: "04 / CHAT & 4 SPRACHEN",
          title: "Lokaler Chatverlauf & Mehrsprachig",
          desc: "Liest Unterhaltungen erst nach Auswahl lokal im Arbeitsspeicher — nichts wird gespeichert. Wechsle die Sprache live zwischen TR, EN, DE und RU.",
        },
        {
          tag: "05 / INTEGRATION",
          title: "Discord Rich Presence",
          desc: "Teile Spielphase, Warteschlange, Karte, Agent und Live-Spielstand über lokale IPC mit deinem Discord-Desktop-Client.",
        },
        {
          tag: "06 / SICHERHEIT & UPDATES",
          title: "Kein Speicherzugriff & SHA-256",
          desc: "Kein Memory-Scanning, keine Hooks, kein Overlay. Der integrierte Updater prüft GitHub Releases inkl. SHA-256-Prüfsumme.",
        },
      ],
    },
    architecture: {
      eyebrow: "VALOTOOLS / ARCHITEKTUR & DATENSCHUTZ",
      heading: "DEINE DATEN BLEIBEN LOKAL",
      description:
        "ValoTools betreibt keine Entwickler-Server, kein Kontosystem, keine Werbung und keine Telemetrie. Riot-Tokens verbleiben ausschließlich im RAM.",
      steps: [
        {
          num: "01",
          title: "Lokale Riot-Sitzungserkennung",
          detail:
            "Erkennt die aktive Sitzung über das lokale Riot-Lockfile (127.0.0.1), zeigt deine Riot-ID und ermittelt automatisch die Region.",
        },
        {
          num: "02",
          title: "Lokale Agenten-Loadouts & Katalog",
          detail:
            "Lädt Grafiken ohne Token von valorant-api.com und speichert deine Agenten-Skin-Profile lokal in %APPDATA%\\ValoTools\\agent-loadouts.json.",
        },
        {
          num: "03",
          title: "Volle Nutzerkontrolle",
          detail:
            "Überwachung und Loadout-Anwendung laufen nur auf deinen Wunsch. Chattexte und Sitzungstokens werden niemals auf die Festplatte geschrieben.",
        },
      ],
      endpointsTitle: "Netzwerk- & Lokale Verbindungen",
      endpoints: [
        {
          target: "127.0.0.1 (Lokaler Riot Client)",
          purpose: "Sitzungserkennung, temporäre Tokens im RAM und lokaler Chatverlauf auf Abruf",
          badge: "Nur Lokal",
        },
        {
          target: "valorant-api.com",
          purpose: "Öffentliche Agenten-, Karten-, Skin- und Talisman-Grafiken (Kein Token gesendet)",
          badge: "Öffentlich",
        },
        {
          target: "Riot Pregame, Core-Game & Personalization",
          purpose: "Agenten-Lock, eigene Skins & Agenten-Loadouts anwenden sowie Live-Match-Loadouts lesen",
          badge: "Client-HTTP-API",
        },
        {
          target: "Discord Lokale IPC-Pipe",
          purpose: "Optionale Rich-Presence-Aktualisierung an den lokalen Discord-Client",
          badge: "Lokale IPC",
        },
        {
          target: "api.github.com",
          purpose: "Updateprüfung und SHA-256-verifizierter Setup-Download",
          badge: "Updater",
        },
      ],
    },
    download: {
      eyebrow: "VALOTOOLS / DOWNLOAD",
      heading: "SOFORT INSTALLIEREN ODER SELBST BAUEN",
      description:
        "Einzelpaket-Installer für x64 Windows 10 & 11 mit Unterstützung für Türkisch, Englisch, Deutsch und Russisch.",
      installerCard: {
        badge: "EMPFOHLEN • WINDOWS 10/11 (x64)",
        title: "Windows-Setup-Installer",
        desc: "Enthält die .NET 10 Desktop Runtime. Installiert ohne Administratorrechte im Benutzerprofil und lässt sich sauber über die Windows-Einstellungen deinstallieren.",
        bullets: [
          "Dunkle benutzerdefinierte Titelleiste, Startmenü- & optionale Desktop-Verknüpfung",
          "4 Sprachen (TR, EN, DE, RU) + eigene Skin-Profile pro Agent (Agenten-Loadouts)",
          "Integrierter Auto-Updater mit SHA-256-Prüfsummenkontrolle",
        ],
        cta: "Herunterladen:",
        allReleases: "Alle GitHub Releases",
        signingNote:
          "Hinweis: Das aktuelle Setup ist noch nicht digital signiert, daher zeigt Windows SmartScreen ggf. einen Hinweis an.",
        signingLink: "Code-Signierungsrichtlinie lesen →",
      },
      sourceCard: {
        badge: "FÜR ENTWICKLER • .NET 10 SDK",
        title: "Aus Quellcode starten",
        desc: "ValoTools steht unter der MIT-Lizenz. Klone das Repository und starte es direkt mit dem .NET 10 SDK oder baue das Setup mit Inno Setup 7.",
        copy: "Kopieren",
        copied: "Kopiert",
        buildHint: "Portables Paket & Setup erstellen:",
      },
    },
    footer: {
      tagline:
        "Datenschutzfreundlicher lokaler VALORANT-Desktop-Begleiter in C# und .NET 10 WPF (TR, EN, DE, RU).",
      product: "Produkt",
      legal: "Richtlinien & Transparenz",
      community: "Open Source",
      privacyLink: "Datenschutzerklärung",
      codeSigningLink: "Code-Signierungsrichtlinie",
      mitLicense: "MIT-Lizenz",
      issues: "Fehler melden / Feedback",
      riotDisclaimer:
        "ValoTools wird nicht von Riot Games unterstützt und spiegelt nicht die Ansichten oder Meinungen von Riot Games wider. VALORANT und Riot Games sind Marken oder eingetragene Marken von Riot Games, Inc.",
    },
    privacyPage: {
      eyebrow: "VALOTOOLS / DATENSCHUTZ",
      title: "Datenschutzerklärung",
      updated: "Zuletzt aktualisiert: 17. Dezember 2026",
      intro:
        "ValoTools ist eine lokale Windows-Anwendung ohne Entwickler-Server, Kontosystem, Werbung oder Analyse-Tracking. Es werden keine Riot-Zugangsdaten, Riot-IDs, Matchdaten oder Logs an den Entwickler übertragen.",
      localTitle: "Lokal auf Ihrem Computer genutzte Daten",
      localItems: [
        "ValoTools liest das Riot-Client-Lockfile und bei Bedarf die aktuelle ShooterGame.log zur Regionserkennung über die lokale HTTPS-Schnittstelle (127.0.0.1).",
        "Temporäre Sitzungstokens werden nur im Arbeitsspeicher (RAM) gehalten und niemals in Einstellungsdateien gespeichert.",
        "Ausgewählter Agent, Sprache (tr, en, de, ru) und Auto-Loadout-Schalter liegen in %APPDATA%\\ValoTools\\settings.json. Eigene Waffen-Skin-Profile pro Agent werden lokal in %APPDATA%\\ValoTools\\agent-loadouts.json gespeichert.",
        "Chatverläufe werden erst nach Klick auf eine Unterhaltung vom lokalen Riot Client geladen und nur im Speicher angezeigt.",
        "Discord Rich Presence überträgt bei Aktivierung Spielphase, Warteschlange, Karte, Agent und Punktestand über lokale IPC an den Discord-Desktop-Client (ohne Riot-ID oder Tokens).",
        "Heruntergeladene Updates liegen in %LOCALAPPDATA%\\ValoTools\\Updates und werden vor der Installation per SHA-256 verifiziert.",
      ],
      networkTitle: "Netzwerkverbindungen",
      networkItems: [
        "valorant-api.com liefert öffentliche Agenten-, Karten-, Skin- und Talisman-Kataloge (ohne Riot-Tokens).",
        "Lokale Riot-Client-Chat-Endpunkte liefern Unterhaltungen lokal im Speicher.",
        "Riot Games VALORANT-Dienste erhalten authentifizierte Anfragen für Pregame-Lock, Live-Match-Skins sowie Personalization (GET/PUT /personalization/v3/players/{puuid}/playerloadout) für Agenten-Loadouts.",
        "Discord Rich Presence nutzt ausschließlich die lokale Discord-IPC-Verbindung.",
        "api.github.com wird für Versionsprüfungen und SHA-256-geprüfte Setup-Downloads abgefragt.",
      ],
      networkFooter:
        "Für diese Dienste gelten deren eigene Datenschutzrichtlinien (Riot Games Privacy Notice, GitHub Privacy Statement). valorant-api.com ist ein unabhängiger Community-Dienst.",
      controlTitle: "Kontrolle und Löschung",
      controlText:
        "Das Schließen von ValoTools beendet alle Überwachungs- und Updateprozesse. Zum vollständigen Entfernen lokaler Daten löschen Sie %APPDATA%\\ValoTools und %LOCALAPPDATA%\\ValoTools.",
      backHome: "← Zurück zur Startseite",
    },
    codeSigningPage: {
      eyebrow: "VALOTOOLS / CODE-SIGNIERUNG",
      title: "Code-Signierungsrichtlinie",
      subtitle: "Aktueller Authenticode-Status, Rollen, zweistufige SignPath-CI-Pipeline und lokale signtool-Unterstützung.",
      statusTitle: "Aktueller Status",
      statusText:
        "ValoTools 1.2.8 und frühere Windows-Installer sind derzeit nicht signiert (unsigned). Ein Release wird erst als signiert bezeichnet, sobald eine gültige Windows-Authenticode-Signatur verifiziert wurde.",
      rolesTitle: "Projektrollen",
      rolesItems: [
        "Autor, Committer und Reviewer: Aronshire (Beiträge Dritter werden vor dem Merge geprüft).",
        "Release-Freigabe (Release Approver): Aronshire.",
      ],
      procedureTitle: "Release- & Build-Prozess",
      procedureItems: [
        "Quellcode und Build-Skripte werden in Aronshire/ValoTools auf GitHub gepflegt.",
        "Releases werden auf einem GitHub-hosted Windows-Runner aus einem verifizierten vX.Y.Z-Tag gebaut.",
        "Nur ValoTools.exe, ValoTools.dll und ValoTools-Setup-X.Y.Z.exe werden zur Projektsignierung eingereicht; enthaltene Microsoft-.NET-Bibliotheken behalten ihre Microsoft-Signaturen.",
      ],
      signpathTitle: "SignPath Foundation (Zweistufige CI-Signierung)",
      signpathText:
        "Nach Aufnahme durch die SignPath Foundation nutzt release.yml SignPath.io in zwei Stufen mit manueller Freigabe: (1) 'app-binaries' signiert ValoTools.exe und ValoTools.dll, (2) 'installer' signiert ValoTools-Setup-X.Y.Z.exe und prüft jeweils Get-AuthenticodeSignature.",
      localSignTitle: "Lokale signtool.exe-Unterstützung",
      localSignText:
        "installer/build.ps1 unterstützt SHA-256-Authenticode-Signierung mit RFC-3161-Zeitstempel (-SignThumbprint, -SignSubjectName, -SignPfxPath, -RequireSignature).",
      verifyTitle: "SHA-256-Integritätsprüfung",
      verifyText:
        "Der integrierte Updater prüft jeden heruntergeladenen Installer anhand der offiziellen GitHub-SHA-256-Prüfsumme.",
      backHome: "← Zurück zur Startseite",
    },
  },

  ru: {
    nav: {
      features: "Возможности",
      preview: "Интерактивное превью",
      architecture: "Архитектура и безопасность",
      download: "Скачать",
      privacy: "Конфиденциальность",
      codeSigning: "Подпись кода",
      downloadBtn: "Скачать для Windows",
    },
    hero: {
      badge: "ЛОКАЛЬНЫЙ ПОМОЩНИК VALORANT ДЛЯ ПК",
      titleLine1: "ПОЛНЫЙ КОНТРОЛЬ",
      titleAccent: "ЕЩЁ ДО НАЧАЛА МАТЧА.",
      subtitle:
        "ValoTools — локальное десктопное приложение с открытым исходным кодом на C# и .NET 10 WPF. Автоопределение региона и выбор агента, профили скинов для каждого агента (Снаряжение агентов), скины игроков в матче, локальная история чата и Discord Rich Presence на 4 языках (TR, EN, DE, RU).",
      downloadCta: "Скачать установщик ValoTools",
      sourceCta: "Открыть на GitHub",
      metaRuntime: "Включает .NET 10 Runtime",
      metaNoAdmin: "Без прав администратора",
      metaSafe: "Без чтения памяти и инжекта",
      metaLangs: "Интерфейс TR • EN • DE • RU",
      metaLicense: "Открытый код MIT",
      interactiveHint:
        "Переключайте вкладки «Снаряжение агентов», «Скины игроков» и языки в интерактивном окне ниже",
    },
    features: {
      eyebrow: "VALOTOOLS / ВОЗМОЖНОСТИ",
      heading: "СКОРОСТЬ, ПЕРСОНАЛИЗАЦИЯ И ЛОКАЛЬНЫЙ КОНТРОЛЬ",
      description:
        "Работает исключительно через локальную сессию Riot Client и открытые каталоги — без вмешательства в память игры, без инжекта DLL и без оверлеев.",
      cards: [
        {
          tag: "01 / ВЫБОР АГЕНТА",
          title: "Авторегион и выбор агента",
          desc: "Фильтруйте агентов по ролям и ищите по имени. Регион определяется автоматически через сессию GLZ, Riot Client или ShooterGame.log.",
        },
        {
          tag: "02 / СНАРЯЖЕНИЕ АГЕНТОВ • НОВОЕ",
          title: "Профили скинов и брелоков для агентов",
          desc: "Назначайте собственные скины, расцветки и брелоки каждому агенту или сохраняйте текущее снаряжение из игры в один клик. При автоприменении профиль активируется сразу после выбора агента.",
        },
        {
          tag: "03 / АРСЕНАЛ",
          title: "Скины игроков в текущем матче",
          desc: "Проверяет ID матча каждые 10 секунд, разделяет команды BLUE и RED и показывает скины и брелоки выбранного игрока в 4 колонках.",
        },
        {
          tag: "04 / ЧАТ И 4 ЯЗЫКА",
          title: "Локальная история чата и 4 языка",
          desc: "Сообщения читаются из локального Riot Client только в оперативную память и никуда не сохраняются. Мгновенное переключение языков TR, EN, DE и RU.",
        },
        {
          tag: "05 / ИНТЕГРАЦИЯ",
          title: "Discord Rich Presence",
          desc: "Отображайте режим, карту, агента и текущий счёт матча в Discord через локальный IPC-канал.",
        },
        {
          tag: "06 / БЕЗОПАСНОСТЬ И ОБНОВЛЕНИЯ",
          title: "Без чтения памяти и проверка SHA-256",
          desc: "Никакого сканирования памяти, хуков или внутриигровых оверлеев. Встроенный модуль обновлений проверяет хеш SHA-256 релизов с GitHub.",
        },
      ],
    },
    architecture: {
      eyebrow: "VALOTOOLS / АРХИТЕКТУРА И ПРИВАТНОСТЬ",
      heading: "ВАШИ ДАННЫЕ ОСТАЮТСЯ НА ПК",
      description:
        "У ValoTools нет серверов разработчика, аккаунтов, рекламы или аналитики. Токены сессии Riot хранятся только в оперативной памяти (RAM).",
      steps: [
        {
          num: "01",
          title: "Локальное обнаружение сессии Riot",
          detail:
            "Читает локальный lockfile (127.0.0.1), отображает ваш Riot ID и автоматически определяет игровой регион.",
        },
        {
          num: "02",
          title: "Профили снаряжения и открытый каталог",
          detail:
            "Загружает изображения из valorant-api.com без передачи токенов и хранит профили скинов агентов локально в %APPDATA%\\ValoTools\\agent-loadouts.json.",
        },
        {
          num: "03",
          title: "Полный контроль пользователя",
          detail:
            "Отслеживание и применение скинов работают только по вашему выбору. Сообщения чата и токены никогда не записываются на диск.",
        },
      ],
      endpointsTitle: "Карта локальных и сетевых подключений",
      endpoints: [
        {
          target: "127.0.0.1 (Локальный Riot Client)",
          purpose: "Обнаружение сессии, временные токены в RAM и локальная история чата по запросу",
          badge: "Локально",
        },
        {
          target: "valorant-api.com",
          purpose: "Публичный каталог агентов, карт, скинов и брелоков (токены не передаются)",
          badge: "Каталог",
        },
        {
          target: "Riot Pregame, Core-Game & Personalization",
          purpose: "Закрепление агента, чтение купленных скинов и применение профилей агентов, просмотр скинов матча",
          badge: "HTTP API клиента",
        },
        {
          target: "Локальный IPC Discord",
          purpose: "Опциональная передача статуса Rich Presence локальному клиенту Discord",
          badge: "Локальный IPC",
        },
        {
          target: "api.github.com",
          purpose: "Проверка новых версий и загрузка установщика с проверкой SHA-256",
          badge: "Обновления",
        },
      ],
    },
    download: {
      eyebrow: "VALOTOOLS / ЗАГРУЗКА",
      heading: "УСТАНОВИТЕ ИЛИ СОБЕРИТЕ ИЗ ИСХОДНИКОВ",
      description:
        "Установщик для x64 Windows 10 и 11 с поддержкой турецкого, английского, немецкого и русского языков.",
      installerCard: {
        badge: "РЕКОМЕНДУЕТСЯ • WINDOWS 10/11 (x64)",
        title: "Установщик Windows",
        desc: "Уже включает .NET 10 Desktop Runtime. Устанавливается в профиль пользователя без прав администратора и легко удаляется через параметры Windows.",
        bullets: [
          "Кастомная тёмная панель заголовка, ярлык в меню «Пуск» и на рабочем столе",
          "4 языка интерфейса (TR, EN, DE, RU) + профили скинов для каждого агента",
          "Автообновление в фоне с проверкой контрольной суммы SHA-256",
        ],
        cta: "Скачать:",
        allReleases: "Все релизы GitHub",
        signingNote:
          "Примечание: текущие сборки пока не подписаны сертификатом цифровой подписи, поэтому Windows SmartScreen может показать предупреждение.",
        signingLink: "Политика подписи кода →",
      },
      sourceCard: {
        badge: "ДЛЯ РАЗРАБОТЧИКОВ • .NET 10 SDK",
        title: "Запуск из исходного кода",
        desc: "ValoTools распространяется по лицензии MIT. Клонируйте репозиторий для запуска через .NET 10 SDK или сборки установщика в Inno Setup 7.",
        copy: "Копировать",
        copied: "Скопировано",
        buildHint: "Сборка портативной версии и установщика:",
      },
    },
    footer: {
      tagline:
        "Приватный локальный десктопный помощник для VALORANT на C# и .NET 10 WPF (TR, EN, DE, RU).",
      product: "Продукт",
      legal: "Политики и прозрачность",
      community: "Открытый код",
      privacyLink: "Политика конфиденциальности",
      codeSigningLink: "Политика подписи кода",
      mitLicense: "Лицензия MIT",
      issues: "Сообщить об ошибке",
      riotDisclaimer:
        "ValoTools не поддерживается Riot Games и не отражает взгляды или мнения Riot Games. VALORANT и Riot Games являются товарными знаками или зарегистрированными товарными знаками Riot Games, Inc.",
    },
    privacyPage: {
      eyebrow: "VALOTOOLS / КОНФИДЕНЦИАЛЬНОСТЬ",
      title: "Политика конфиденциальности",
      updated: "Последнее обновление: 17 декабря 2026 г.",
      intro:
        "ValoTools — локальное приложение для Windows без серверов разработчика, аккаунтов, рекламы и аналитики. Учётные данные Riot, Riot ID, данные матчей и логи никуда не отправляются.",
      localTitle: "Данные на вашем компьютере",
      localItems: [
        "ValoTools читает lockfile Riot Client и при необходимости ShooterGame.log для определения региона через локальный HTTPS-интерфейс (127.0.0.1).",
        "Временные токены сессии хранятся исключительно в оперативной памяти (RAM) и не записываются в файлы настроек.",
        "Выбранный агент, язык интерфейса (tr, en, de, ru) и переключатель автоприменения скинов сохраняются в %APPDATA%\\ValoTools\\settings.json. Профили скинов агентов хранятся локально в %APPDATA%\\ValoTools\\agent-loadouts.json.",
        "Сообщения на вкладке «История чата» запрашиваются из локального Riot Client только после выбора беседы и остаются в памяти.",
        "При включении Discord Rich Presence статус игры передаётся локальному клиенту Discord по IPC без Riot ID и токенов.",
        "Загруженные обновления сохраняются в %LOCALAPPDATA%\\ValoTools\\Updates и проверяются по SHA-256 перед установкой.",
      ],
      networkTitle: "Сетевые подключения",
      networkItems: [
        "valorant-api.com предоставляет публичные каталоги агентов, карт, скинов и брелоков (без передачи токенов Riot).",
        "Локальные чат-эндпоинты Riot Client предоставляют список бесед и историю сообщений только в память приложения.",
        "Игровой сервис VALORANT получает запросы выбора агента, просмотра скинов матча и персонализации снаряжения (GET/PUT /personalization/v3/players/{puuid}/playerloadout).",
        "Discord Rich Presence использует только локальное IPC-соединение.",
        "api.github.com запрашивается для проверки обновлений и загрузки установщика.",
      ],
      networkFooter:
        "Обработка сетевых запросов регулируется политиками соответствующих сервисов (Riot Games Privacy Notice и GitHub Privacy Statement). valorant-api.com — независимый сервис сообщества.",
      controlTitle: "Управление и удаление данных",
      controlText:
        "Закрытие ValoTools останавливает отслеживание и проверку обновлений. Для полного удаления локальных данных закройте приложение и удалите папки %APPDATA%\\ValoTools и %LOCALAPPDATA%\\ValoTools.",
      backHome: "← На главную",
    },
    codeSigningPage: {
      eyebrow: "VALOTOOLS / ПОДПИСЬ КОДА",
      title: "Политика подписи кода",
      subtitle: "Текущий статус Authenticode, роли в проекте, двухэтапный конвейер SignPath CI и локальная подпись signtool.",
      statusTitle: "Текущий статус",
      statusText:
        "Установщики ValoTools 1.2.8 и более ранних версий для Windows в настоящее время не подписаны (unsigned). Релиз не описывается как подписанный до проверки цифровой подписи Windows Authenticode.",
      rolesTitle: "Роли в проекте",
      rolesItems: [
        "Автор, коммитер и ревьюер: Aronshire (изменения других участников проходят проверку перед слиянием).",
        "Утверждающий релизы (Release Approver): Aronshire.",
      ],
      procedureTitle: "Процедура сборки и выпуска",
      procedureItems: [
        "Исходный код и скрипты сборки поддерживаются в репозитории Aronshire/ValoTools на GitHub.",
        "Сборка выполняется на чистом Windows-раннере GitHub Actions из тега vX.Y.Z, совпадающего с версиями в ValoTools.csproj и installer/ValoTools.iss.",
        "На подпись проекта отправляются только бинарные файлы ValoTools (ValoTools.exe, ValoTools.dll) и установщик ValoTools-Setup-X.Y.Z.exe; библиотеки среды выполнения Microsoft .NET сохраняют оригинальные подписи Microsoft.",
      ],
      signpathTitle: "SignPath Foundation (Двухэтапная подпись в CI)",
      signpathText:
        "После одобрения проекта фондом SignPath Foundation конвейер release.yml будет подписывать сборки через SignPath.io в два этапа с ручным подтверждением: (1) 'app-binaries' подписывает ValoTools.exe и ValoTools.dll до упаковки, (2) 'installer' подписывает ValoTools-Setup-X.Y.Z.exe с проверкой Get-AuthenticodeSignature.",
      localSignTitle: "Локальная поддержка signtool.exe",
      localSignText:
        "Скрипт installer/build.ps1 поддерживает SHA-256 Authenticode подпись с меткой времени RFC 3161 (-SignThumbprint, -SignSubjectName, -SignPfxPath, -RequireSignature).",
      verifyTitle: "Проверка целостности SHA-256",
      verifyText:
        "Встроенный модуль обновлений сверяет каждый загруженный установщик с официальным SHA-256 хешем релиза на GitHub.",
      backHome: "← На главную",
    },
  },
};
