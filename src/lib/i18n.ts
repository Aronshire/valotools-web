export type Locale = "tr" | "en";

export const DEFAULT_VERSION = "1.2.7";
export const GITHUB_REPO_URL = "https://github.com/Aronshire/ValoTools";
export const GITHUB_RELEASES_URL = "https://github.com/Aronshire/ValoTools/releases/latest";
export const GITHUB_ISSUES_URL = "https://github.com/Aronshire/ValoTools/issues";
export const DEFAULT_INSTALLER_URL = `https://github.com/Aronshire/ValoTools/releases/download/v${DEFAULT_VERSION}/ValoTools-Setup-${DEFAULT_VERSION}.exe`;

export const translations = {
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
        "ValoTools; C# ve .NET 10 WPF ile geliştirilmiş, tamamen yerel çalışan açık kaynaklı bir VALORANT masaüstü aracıdır. Otomatik bölge algılama ile ajan seçimi, canlı maç oyuncu skinleri, yerel mesaj geçmişi ve Discord Rich Presence özelliklerini tek bir akıcı arayüzde sunar.",
      downloadCta: "ValoTools Kurulumunu İndir",
      sourceCta: "GitHub'da İncele",
      metaRuntime: ".NET 10 Runtime Dahil",
      metaNoAdmin: "Yönetici İzni Gerekmez",
      metaSafe: "Bellek Okuma / Enjeksiyon Yok",
      metaLicense: "MIT Açık Kaynak",
      interactiveHint: "Aşağıdaki interaktif uygulama simülasyonunda sekmelere tıklayarak ValoTools'u canlı deneyimleyin",
    },
    features: {
      eyebrow: "VALOTOOLS / ÖZELLİKLER",
      heading: "HIZ, ŞEFFAFLIK VE YEREL KONTROL",
      description:
        "Oyun dosyalarına veya belleğine dokunmadan, yalnızca yerel Riot Client oturumu ve resmi/topluluk HTTP uç noktaları üzerinden çalışan modern araç seti.",
      cards: [
        {
          tag: "01 / AJAN SEÇİMİ",
          title: "Otomatik Bölge & Ajan Kilitleme",
          desc: "Oynanabilir ajanları role göre filtreleyin veya arayın. Manuel bölge seçimi yoktur; aktif GLZ oturumu, Riot Client verisi veya ShooterGame.log üzerinden bölgeyi otomatik çözer ve seçim ekranında ajanınızı kilitler.",
        },
        {
          tag: "02 / CEPHANELİK",
          title: "Canlı Maç Oyuncu Skinleri",
          desc: "Aktif maç kimliğini 10 saniyede bir kontrol eder. Maç başladığında oyuncuları BLUE ve RED takımlarına ayırır; seçtiğiniz oyuncunun tüm silah skinlerini ve uğurlarını (buddy) 4 sütunlu VALORANT cephanelik düzeninde gösterir.",
        },
        {
          tag: "03 / SOHBET",
          title: "Yerel Mesaj Geçmişi",
          desc: "Yerel Riot Client üzerinden aktif konuşmaları ve katılımcı adlarını listeler. Mesaj içerikleri yalnızca bir konuşmayı seçtiğinizde yerel istemciden okunur; diske kaydedilmez, loglanmaz ve hiçbir sunucuya gönderilmez.",
        },
        {
          tag: "04 / ENTEGRASYON",
          title: "Discord Rich Presence",
          desc: "Yan menüdeki tek bir anahtarla oyun aşamasını, kuyruğu, haritayı, seçili ajanı ve canlı maç skorunu yerel IPC üzerinden Discord masaüstü uygulamanızda paylaşın. İstediğiniz an tek tıkla kapatın.",
        },
        {
          tag: "05 / GÜVENLİK",
          title: "Sıfır Bellek Müdahalesi & Overlay Yok",
          desc: "ValoTools oyun belleğini okumaz, taramaz, DLL enjekte etmez, kanca (hook) atmaz ve oyun içi katman (overlay) oluşturmaz. Tüm iletişim yerel HTTPS/IPC arayüzleri üzerinden gerçekleşir.",
        },
        {
          tag: "06 / GÜNCELLEME",
          title: "SHA-256 Doğrulamalı Güncelleyici",
          desc: "Kurulu uygulama GitHub Releases üzerinden yeni sürümleri denetler, kurulum paketini arka planda indirip GitHub'ın yayımladığı SHA-256 özetiyle doğrular ve yalnızca siz onayladığınızda kurar.",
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
            "Riot Client ve VALORANT açıkken yerel lockfile (127.0.0.1) üzerinden oturumu algılar, Riot ID'nizi sol alt bağlantı kartında gösterir ve bölgeyi otomatik belirler.",
        },
        {
          num: "02",
          title: "Katalog & Cephanelik Eşleştirme",
          detail:
            "Ajan, harita, silah skini ve uğur görsellerini hiçbir Riot token'ı göndermeden doğrudan topluluk destekli valorant-api.com kataloğundan yükler.",
        },
        {
          num: "03",
          title: "İsteğe Bağlı İzleme & Paylaşım",
          detail:
            "Ajan izleme yalnızca siz 'İzlemeyi Başlat' dediğinizde çalışır. Mesajlar ve oturum token'ları asla settings.json dosyasına veya hata ayıklama günlüklerine yazılmaz.",
        },
      ],
      endpointsTitle: "Ağ & Yerel Bağlantı Haritası",
      endpoints: [
        {
          target: "127.0.0.1 (Yerel Riot Client)",
          purpose: "Oturum algılama, geçici bellek içi token ve seçilen konuşmanın mesaj geçmişi",
          badge: "Sadece Yerel",
        },
        {
          target: "valorant-api.com",
          purpose: "Herkese açık ajan, harita, silah skini ve buddy görsel katalogları (Token gönderilmez)",
          badge: "Genel Katalog",
        },
        {
          target: "Riot Pregame & Core-Game HTTP",
          purpose: "İzleme açıkken ajan kilitleme; Oyuncu Skinleri veya RPC açıkken maç kadrosu/cephanelik okuma",
          badge: "Resmi Olmayan İstemci API",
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
        "Windows 10 ve Windows 11 (x64) için tek paket kurulum. Eski bir ValoInsta kurulumunuz varsa ayarlarınızı koruyarak otomatik günceller.",
      installerCard: {
        badge: "ÖNERİLEN • WINDOWS 10/11 (x64)",
        title: "Windows Kurulum Paketi",
        desc: ".NET 10 Desktop Runtime pakete dahildir; ek bir çerçeve kurmanıza gerek kalmaz. Yönetici izni istemeden mevcut kullanıcı hesabınıza kurulur ve Windows Uygulamalar menüsünden kolayca kaldırılabilir.",
        bullets: [
          "Kurulum sonrası Başlat menüsü ve isteğe bağlı masaüstü kısayolu",
          "Eski ValoInsta kurulumunu ve seçili ajan ayarını otomatik taşır",
          "SHA-256 özet doğrulamalı yerleşik güncelleme denetleyicisi",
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
        "C# ve .NET 10 WPF ile geliştirilmiş, gizlilik odaklı yerel VALORANT masaüstü yardımcısı.",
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
      updated: "Son güncelleme: 13 Aralık 2026",
      intro:
        "ValoTools yerel bir Windows uygulamasıdır. Geliştirici tarafından işletilen hiçbir sunucusu, hesap sistemi, reklamı veya analitik/telemetri takibi yoktur. Riot kimlik bilgilerinizi, Riot ID'nizi, maç verilerinizi veya günlük kayıtlarınızı ValoTools geliştiricisine göndermez.",
      localTitle: "Bilgisayarınızda Kullanılan Veriler",
      localItems: [
        "ValoTools, Riot Client lockfile dosyasını ve oyun bölgesini belirlemek için gerektiğinde güncel ShooterGame.log dosyasını okur. Riot Client ile yerel HTTPS arayüzü (127.0.0.1) üzerinden iletişim kurar.",
        "Görüntülemek üzere mevcut Riot ID'yi okur ve yerel Riot Client'tan geçici oturum belirteçleri (token) alır. Bu belirteçler yalnızca uygulama belleğinde (RAM) tutulur ve yalnızca istenen VALORANT pregame/maç API çağrılarını yapmak için kullanılır. ValoTools ayar dosyalarına yazılmaz.",
        "Seçilen ajan kimliği %APPDATA%\\ValoTools\\settings.json dosyasına kaydedilir. İlk kullanımda önceki seçimi geri yüklemek için eski %APPDATA%\\ValoInsta\\settings.json dosyası okunabilir.",
        "Mesaj Geçmişi sayfası, etkin konuşma üst verilerini ve katılımcı adlarını yerel Riot Client'tan okur. Mesaj içerikleri yalnızca siz bir konuşmayı seçtikten sonra istenir ve bellekte görüntülenir; ValoTools ayarlarına veya hata ayıklama günlüklerine kaydedilmez, Discord'a veya ValoTools geliştiricisine gönderilmez.",
        "Etkinleştirilirse Discord Rich Presence, yerel VALORANT oturum durumunu okur ve oyun aşamasını, kuyruğu, haritayı, ajanı, skoru, aşama başlangıç zamanını ve genel görsel URL'lerini Discord RPC C# kütüphanesi aracılığıyla yerel IPC hattı üzerinden çalışan Discord masaüstü istemcisine gönderir. Discord'a Riot kimlik bilgisi, Riot ID veya maç kimliği göndermez. Açık/kapalı tercihi %APPDATA%\\ValoTools\\settings.json içinde saklanır.",
        "İndirilen güncelleme kurulum dosyaları kullanıcı tarafından kaldırılana kadar %LOCALAPPDATA%\\ValoTools\\Updates klasöründe tutulur. Uygulama kurulumu sunmadan önce dosyanın SHA-256 özetini doğrular.",
      ],
      networkTitle: "Ağ Bağlantıları",
      networkItems: [
        "valorant-api.com: Herkese açık ajan, harita, silah skini ve uğur kataloglarını sağlar. Görseller bu API tarafından sağlanan URL'lerden yüklenir. Bu isteklere hiçbir Riot belirteci gönderilmez.",
        "Yerel Riot Client Sohbet Uç Noktaları: Konuşma listesini, katılımcı adlarını ve seçtiğiniz konuşmanın mesaj geçmişini sağlar. Mesaj metinleri ValoTools belleğinde kalır ve hiçbir yere yüklenmez.",
        "Riot Games VALORANT Oyun Servisi: Discord Rich Presence açıkken veya Oyuncu Skinleri sayfası görüntülendiğinde (mevcut maçtaki oyuncu adlarını ve silah dizilimlerini okumak için) kimlik doğrulamalı pregame ve canlı maç istekleri alır. Ajan kilitleme isteği yalnızca kullanıcı izlemeyi başlattıktan sonra gönderilir.",
        "Discord Rich Presence: Discord'un yerel IPC bağlantısını kullanır; ValoTools Discord'a ayrı bir ağ isteği yapmaz. Discord masaüstü uygulaması kendi ağ bağlantısını yönetir ve yalnızca yukarıda açıklanan Rich Presence alanlarını alır.",
        "api.github.com: Kurulu uygulama açıldığında, çalışırken 30 dakikada bir veya kullanıcı güncelleme düğmesine bastığında yeni ValoTools sürümleri için sorgulanır. Daha yeni bir sürüm varsa kurulum dosyası GitHub'dan indirilir. GitHub'a hiçbir Riot belirteci veya Riot ID gönderilmez.",
      ],
      networkFooter:
        "Bu servisler bir ağ isteği için gereken cihazın genel IP adresi gibi standart ağ bilgilerini alır. Bu bilgilerin işlenmesi ilgili servislerin kendi gizlilik politikalarına tabidir (Riot Games Gizlilik Bildirimi ve GitHub Gizlilik Beyanı). Topluluk tarafından işletilen valorant-api.com servisi ValoTools ve Riot Games'ten bağımsızdır.",
      controlTitle: "Kontrol ve Verilerin Silinmesi",
      controlText:
        "Ajan izleme yalnızca kullanıcı bir ajan seçip 'İzlemeyi Başlat' düğmesine bastıktan sonra başlar. Güncelleme kurulumu yalnızca kullanıcı 'Güncellemeyi kur' düğmesine bastıktan sonra başlar. ValoTools'u kapatmak tüm izleme ve güncelleme denetimlerini durdurur. Yerelde saklanan ValoTools verilerini tamamen kaldırmak için uygulamayı kapattıktan sonra yukarıda belirtilen %APPDATA%\\ValoTools ve %LOCALAPPDATA%\\ValoTools klasörlerini silebilirsiniz.",
      backHome: "← Ana Sayfaya Dön",
    },
    codeSigningPage: {
      eyebrow: "VALOTOOLS / KOD İMZALAMA",
      title: "Kod İmzalama Politikası",
      subtitle: "Windows kurulum paketlerinin mevcut imza durumu, derleme hattı ve planlanan doğrulama süreci.",
      statusTitle: "Mevcut Durum",
      statusText:
        "ValoTools 1.2.7 ve önceki Windows kurulum paketleri şu an için imzasızdır (unsigned). Proje güvenilir bir açık kaynak kod imzalama süreci üzerinde çalışmaktadır; hiçbir sürüm, Windows Authenticode imzası doğrulanana kadar imzalı olarak tanımlanmaz. MIT lisansının eklenmesi mevcut ikili dosyaları otomatik olarak imzalamaz.",
      procedureTitle: "Yayımlama ve Derleme Süreci",
      procedureItems: [
        "Bakımı yapılan kaynak kod ve derleme betikleri GitHub üzerinde Aronshire/ValoTools deposunda yer alır.",
        "Aronshire projenin mevcut yazarı, birleştiricisi (committer), kod inceleyicisi (reviewer) ve sürüm onaylayıcısıdır. Diğer katkıda bulunanların değişiklikleri birleştirilmeden önce incelenir.",
        "Her sürüm, proje (ValoTools.csproj) ve kurulum betiği (installer/ValoTools.iss) sürümüyle birebir eşleşen bir vX.Y.Z sürüm etiketinden (tag), GitHub tarafından barındırılan temiz bir Windows runner üzerinde otomatik olarak derlenir ve doğrulama testlerinden geçirilir.",
      ],
      signpathTitle: "Planlanan SignPath Entegrasyonu",
      signpathText:
        "SignPath Foundation projeyi kabul ettiğinde, sürüm imzalama işlemlerinde SignPath Foundation adına düzenlenmiş bir sertifika ile SignPath.io kullanılacaktır. Her imzalama isteği manuel onay gerektirecektir. İmzalanan kurulum paketi, imzasız sürüm varlığının yerini almadan önce Windows Authenticode doğrulaması ile kontrol edilecektir. Sürüm sayfası imzalama sağlayıcısını belirtecek ve bu politikaya bağlantı verecektir. Bu entegrasyon etkinleşene kadar GitHub Release varlığı imzasız kalmaya devam edecektir.",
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
        "ValoTools is an open-source, locally running VALORANT desktop app built with C# and .NET 10 WPF. Automatic region detection for agent select, live match player weapon skins, local chat history, and Discord Rich Presence — unified in one crisp dark interface.",
      downloadCta: "Download ValoTools Setup",
      sourceCta: "View on GitHub",
      metaRuntime: "Includes .NET 10 Runtime",
      metaNoAdmin: "No Admin Rights Needed",
      metaSafe: "No Memory Read / No Injection",
      metaLicense: "MIT Open Source",
      interactiveHint: "Click through the tabs in the interactive app simulator below to experience ValoTools live",
    },
    features: {
      eyebrow: "VALOTOOLS / FEATURES",
      heading: "SPEED, TRANSPARENCY & LOCAL CONTROL",
      description:
        "Built strictly around local Riot Client session endpoints and public catalogs — never touching game memory, never injecting DLLs, and never rendering overlays.",
      cards: [
        {
          tag: "01 / AGENT SELECT",
          title: "Auto-Region & Agent Locking",
          desc: "Filter playable agents by role or search instantly. No manual region dropdown: ValoTools resolves your region from the active GLZ session, Riot Client data, or ShooterGame.log and locks your chosen agent in pregame.",
        },
        {
          tag: "02 / ARSENAL",
          title: "Live Match Player Skins",
          desc: "Polls the active match ID every 10 seconds. Separates players into BLUE and RED teams and showcases any selected player's equipped weapon skins and gun buddies in a four-column VALORANT arsenal layout.",
        },
        {
          tag: "03 / CHAT",
          title: "Local Message History",
          desc: "Lists active conversations and participant names from your local Riot Client. Message history is fetched on demand only when you select a conversation and stays strictly in RAM — never saved or uploaded.",
        },
        {
          tag: "04 / INTEGRATION",
          title: "Discord Rich Presence",
          desc: "Publish your live VALORANT state — queue, map, agent, and live match score — to the Discord desktop app over local IPC with a single sidebar switch. Disable anytime.",
        },
        {
          tag: "05 / SAFETY",
          title: "Zero Memory Access & No Overlay",
          desc: "ValoTools does not read or scan process memory, inject into VALORANT, hook functions, or draw an in-game overlay. Every action runs over local HTTPS/IPC requests.",
        },
        {
          tag: "06 / UPDATES",
          title: "SHA-256 Verified Auto-Updater",
          desc: "Installed builds check GitHub Releases for updates, download the new installer in the background, verify its published SHA-256 digest, and install only when you click confirm.",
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
          title: "Public Catalog & Artwork Sync",
          detail:
            "Loads playable agent portraits, maps, weapon skins, and gun-buddy artwork from valorant-api.com without sending any Riot credentials or tokens.",
        },
        {
          num: "03",
          title: "Opt-In Monitoring & Presence",
          detail:
            "Monitoring only runs after you click Start. Chat messages and temporary tokens are never written to settings.json or debug logs.",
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
          target: "Riot Pregame & Core-Game HTTP",
          purpose: "Agent lock when monitoring; match roster & loadouts when Player Skins or Discord RPC is active",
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
        "Single-package installer for x64 Windows 10 & Windows 11. Automatically upgrades older ValoInsta installations while preserving your saved agent preference.",
      installerCard: {
        badge: "RECOMMENDED • WINDOWS 10/11 (x64)",
        title: "Windows Setup Installer",
        desc: "Includes the .NET 10 Desktop Runtime out of the box. Installs per-user without requiring Administrator privileges, adds Start menu shortcuts, and uninstalls cleanly via Windows Apps settings.",
        bullets: [
          "Start menu shortcut & optional desktop shortcut",
          "Seamlessly upgrades legacy ValoInsta installations & settings",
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
        "Privacy-first local VALORANT desktop companion built with C# and .NET 10 WPF.",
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
      updated: "Last updated: 13 December 2026",
      intro:
        "ValoTools is a local Windows application. It has no developer-operated server, account system, advertising, or analytics. It does not send Riot credentials, Riot ID, match data, or logs to the ValoTools maintainer.",
      localTitle: "Data Used on Your Computer",
      localItems: [
        "ValoTools reads the Riot Client lockfile and, when necessary to determine the game region, the recent ShooterGame.log file. It communicates with the Riot Client through its local HTTPS interface (127.0.0.1).",
        "It reads the current Riot ID for display and obtains temporary session tokens from the local Riot Client. These tokens are kept in application memory and used only to make the requested VALORANT pregame and live-match API calls. They are not written to ValoTools settings.",
        "The selected agent ID is saved in %APPDATA%\\ValoTools\\settings.json. On first use, an older %APPDATA%\\ValoInsta\\settings.json may be read to restore the previous selection.",
        "The Mesaj Geçmişi (Message History) page reads active conversation metadata and participant names from the local Riot Client. Message contents are requested only after you select a conversation and are displayed in memory; they are not saved to ValoTools settings or debug logs, sent to Discord, or sent to the ValoTools maintainer.",
        "If enabled, Discord Rich Presence reads the local VALORANT session state and sends the game phase, queue, map, agent, score, phase start time, and public artwork URLs to the running Discord desktop client over its local IPC pipe using the Discord RPC C# library. It does not send Riot credentials, Riot ID, or match ID to Discord. The on/off preference is stored in %APPDATA%\\ValoTools\\settings.json.",
        "Downloaded installers are stored in %LOCALAPPDATA%\\ValoTools\\Updates until removed by the user. The application verifies their SHA-256 digest before offering installation.",
      ],
      networkTitle: "Network Connections",
      networkItems: [
        "valorant-api.com supplies the public agent, map, weapon-skin, and gun-buddy catalogs. Public artwork is loaded from the image URLs supplied by that API. No Riot token is sent with these requests.",
        "The local Riot Client's chat endpoints provide the conversation list, participant names, and the message history for the conversation you select. Message text stays in ValoTools memory and is not uploaded.",
        "Riot Games' VALORANT game service receives authenticated pregame and live-match requests when Discord Rich Presence is enabled or when the Oyuncu Skinleri page is open (to read current-match player names and equipped weapon loadouts). Agent locking is requested only after the user starts monitoring.",
        "Discord Rich Presence uses Discord's local IPC connection; ValoTools does not make a separate network request to Discord. Discord's desktop client handles its own network connection and receives only the Rich Presence fields described above.",
        "api.github.com is queried for new ValoTools releases when the installed app starts, every 30 minutes while it runs, or when the user presses the update button. If a newer release is available, its installer is downloaded from GitHub. No Riot token or Riot ID is sent to GitHub.",
      ],
      networkFooter:
        "These services receive the normal network information required for a request, such as the device's public IP address. Their handling of that information is governed by their own policies: Riot Games Privacy Notice and GitHub Privacy Statement. The community-run valorant-api.com service is independent of ValoTools and Riot Games.",
      controlTitle: "Control and Deletion",
      controlText:
        "Agent monitoring starts only after the user selects an agent and presses 'İzlemeyi Başlat'. The update installer starts only after the user presses 'Güncellemeyi kur'. Closing ValoTools stops its monitoring and update checks. To remove locally stored ValoTools data, delete %APPDATA%\\ValoTools and %LOCALAPPDATA%\\ValoTools after closing the application.",
      backHome: "← Back to Home",
    },
    codeSigningPage: {
      eyebrow: "VALOTOOLS / CODE SIGNING",
      title: "Code Signing Policy",
      subtitle: "Current Authenticode signing status, build provenance, and intended release verification workflow.",
      statusTitle: "Current Status",
      statusText:
        "ValoTools 1.2.7 and earlier Windows installers are currently unsigned. The project is seeking a trusted code-signing route; a release must not be described as signed until its Authenticode signature has been verified. Adding the MIT license does not sign existing binaries.",
      procedureTitle: "Release & Build Provenance",
      procedureItems: [
        "The maintained source code and build scripts reside in Aronshire/ValoTools on GitHub.",
        "Aronshire is the current author, committer, reviewer, and release approver. Contributions from other authors are reviewed before merging.",
        "Each release is built on a clean GitHub-hosted Windows runner from a vX.Y.Z version tag verified to match both ValoTools.csproj and installer/ValoTools.iss.",
      ],
      signpathTitle: "Intended SignPath Integration",
      signpathText:
        "If SignPath Foundation accepts the project, release signing will use SignPath.io with a certificate issued to SignPath Foundation. Each signing request will require manual approval. The signed installer will be checked with Windows Authenticode verification before replacing the unsigned release artifact. The release page will identify the signing provider and link to this policy. Until that integration is active, the GitHub release asset remains unsigned.",
      verifyTitle: "SHA-256 Integrity Verification",
      verifyText:
        "The built-in updater verifies every downloaded ValoTools-Setup-<version>.exe binary against the official SHA-256 digest published by GitHub Releases before offering installation.",
      backHome: "← Back to Home",
    },
  },
} as const;
