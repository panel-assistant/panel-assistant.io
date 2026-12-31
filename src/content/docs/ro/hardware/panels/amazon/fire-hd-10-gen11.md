---
title: 'Amazon Fire HD 10 (generația a 11-a)'
description: 'Cum configurați tableta Amazon Fire HD 10 (generația a 11-a, 2021, KFTRWI / trona) cu Fire OS 7.3.3.1 ca panou de perete și care sunt specificațiile hardware.'
vendor: Amazon
model: 'Fire HD 10 (gen. a 11-a), KFTRWI'
soc: MediaTek MT8183
android: '9'
screen: '10,1 inchi, 1200 × 1920'
support: Netestat
root: 'Fără root pe Fire OS original (bootloader blocat, SELinux în mod enforcing); ADB prin USB este suficient pentru configurare'
webview_ships_with: 'Amazon WebView (com.amazon.webview.chromium), Chromium 120 pe Fire OS 7.3.3.1'
webview_can_reach: 'Limitat la com.amazon.webview.chromium; actualizările vin doar prin Amazon OTA sau Amazon Appstore (sub versiunea minimă Chromium 132 necesară pentru interfața modernă din Home Assistant 2026.12)'
released: '2021'
evidence: [firmware, documented]
sidebar:
  label: 'Fire HD 10 (gen. a 11-a)'
  order: 1
sourceCommit: dddada3cc5046f7051e063e78a37b73c1268d993
---

Urmați acești pași înainte de a monta tableta. **Netestat:** nu am testat această tabletă. Informațiile provin din firmware-ul original Fire OS 7.3.3.1 și din specificațiile publicate.

Panel Assistant 1.1 recunoaște automat modelul `KFTRWI` și folosește profilul `amazon-fire-hd-10-trona`. Acest profil nu se potrivește cu Fire HD 10 Plus (`KFTRPWI`) sau cu alte generații Fire.

<a id="set-up-the-tablet"></a>

## Configurați tableta

<a id="1-install-panel-assistant-over-usb"></a>

### 1. Instalați Panel Assistant prin USB

1. Deschideți **Setări › Opțiuni dispozitiv › Despre tableta Fire** și atingeți de șapte ori **Număr de serie**.
2. Deschideți **Setări › Opțiuni dispozitiv › Opțiuni pentru dezvoltatori** și activați opțiunea **Activare ADB** (depanare USB).
3. Conectați tableta la computer cu un cablu de date USB-C și acceptați solicitarea de depanare.
4. Instalați Panel Assistant cu [programul de instalare prin USB](/ro/install/install-over-usb/).

Repornirea dezactivează depanarea prin rețea. Dacă o actualizare a aplicației eșuează după aceea, [reconectați tableta prin USB](/ro/manage/updates-and-recovery/#a-panel-that-cannot-be-updated).

<a id="2-turn-off-smart-suspend"></a>

### 2. Dezactivați Smart Suspend

Accesați **Setări › Baterie › Smart Suspend** și dezactivați funcția. Această funcție deconectează tableta de la Wi-Fi în perioadele de inactivitate și pe timpul nopții.

<a id="3-exempt-panel-assistant-from-battery-optimisation"></a>

### 3. Excludeți Panel Assistant de la optimizarea bateriei

În caz contrar, Fire OS poate trece rapid tableta în repaus profund. Modificați opțiunea în setările Fire OS sau rulați comanda de mai jos prin USB. Mai întâi, [instalați `adb` pe computer](/ro/hardware/guides/rescue-a-stuck-panel/#option-b-recover-over-adb).

```sh
adb shell dumpsys deviceidle whitelist +io.panelassistant.android
```

<a id="4-remove-the-lock-screen-and-its-ads"></a>

### 4. Eliminați ecranul de blocare și reclamele de pe acesta

1. Eliminați ofertele speciale (reclamele) din contul Amazon sau din setările dispozitivului.
2. Setați **Blocarea ecranului** la **Niciuna**. Fire OS împiedică afișarea altor aplicații peste ecranul de blocare.

Dacă nu puteți elimina reclamele, setați luminozitatea la minimum (`3` din `255`) și mențineți ecranul pornit. [Motorul de afișare integrat](/ro/manage/built-in-renderer/#setting-it-up) menține ecranul pornit cât timp opțiunea **Preveniți reducerea luminozității în perioadele de inactivitate** este activată și **Repaus automat** este dezactivat. Acestea sunt setările implicite.

<a id="5-turn-off-show-mode-alexa-and-the-screen-saver"></a>

### 5. Dezactivați Show Mode, Alexa și economizorul de ecran

În setările Fire OS, dezactivați **Alexa Hands-Free**, **Show Mode** și **Economizor de ecran / Dreams**. Show Mode și economizorul de ecran pot acoperi tabloul de bord la pornirea sau oprirea alimentării.

<a id="6-limit-charging-to-80"></a>

### 6. Limitați încărcarea la 80%

Menținerea bateriei la 100% accelerează umflarea acesteia. Panel Assistant nu poate limita încărcarea pe Fire OS original.

1. Conectați încărcătorul la o priză inteligentă din Home Assistant.
2. În Panel Assistant 1.1, folosiți entitatea **Nivelul bateriei** pentru a opri priza la **80%** și a o porni la **20%**.
3. Dacă folosiți o ramă închisă, urmăriți entitatea **Temperatura bateriei**.

<a id="7-check-the-mount"></a>

### 7. Verificați suportul

- Un magnet aflat lângă senzorul pentru husă stinge ecranul. Folosiți o ramă fără magneți sau testați poziția acestora cu ecranul pornit.
- Mențineți portul USB-C uscat și bine ventilat. Umiditatea din port poate opri încărcarea.

<a id="return-to-the-dashboard-automatically"></a>

## Revenirea automată la tabloul de bord

Folosiți [motorul de afișare integrat](/ro/manage/built-in-renderer/#setting-it-up), care afișează tabloul de bord Home Assistant. Pe pagina sa aflați cum să vă autentificați, să alegeți un tablou de bord și să deschideți **Configurare**.

Pe pagina **Configurare**, activați **Monitorizarea aplicației** în setările avansate de **Comportament**. Această funcție readuce tabloul de bord în prim-plan după ce o altă aplicație rămâne deschisă aproximativ cinci minute.

Funcția **Blocați Android pe tabloul de bord** necesită acces root, pe care Fire OS original nu îl oferă, așa că nu funcționează aici.

<a id="webview-and-https"></a>

## WebView și HTTPS

Nu instalați niciodată manual `com.android.webview` sau `com.google.android.webview`. Android le ignoră, iar Panel Assistant le refuză. Actualizările vin doar prin Fire OS sau Amazon Appstore.

Fire OS 7.3.3.1 include Chromium 120, care afișează în prezent tablourile de bord Home Assistant. Această versiune este sub [versiunea minimă Chromium 132](/ro/hardware/guides/home-assistant-frontend-floor/) din Home Assistant 2026.12, așa că Home Assistant furnizează versiunea pentru browsere mai vechi, care este mai lentă.

Începând cu 1.1.0-rc2, Panel Assistant instalează în schimb [propriul motor de navigare](/ro/hardware/guides/update-the-webview/#if-the-webview-cannot-be-updated), dacă există suficient spațiu. Dacă pe tabletă rulează încă versiunea 1.0 a aplicației, tableta va primi motorul de navigare cu o actualizare mai târziu.

Dacă folosiți HTTPS cu un certificat Let's Encrypt, lanțul de certificare trebuie să ducă la **ISRG Root X1**. Fire OS 7.3.3.1 nu include **ISRG Root X2**.

<a id="disable-amazon-apps-optional"></a>

## Dezactivați aplicațiile Amazon (opțional)

Aceste comenzi se execută prin USB pe Fire OS 7.3.2.2 și versiunile ulterioare. Pentru a anula efectul unei comenzi, rulați `adb shell pm enable <package>`.

În Windows PowerShell, blocul de mai jos nu funcționează. Rulați în schimb `.\adb.exe shell pm disable-user --user 0 <package>` o dată pentru fiecare nume de pachet.

```sh
# Disable the Show Mode, Alexa, demo and telemetry apps over USB ADB
for pkg in \
  com.amazon.alexa.multimodal.gemini \
  com.amazon.dee.app \
  com.amazon.kor.demo \
  com.amazon.advertisingidsettings \
  com.amazon.hybridadidservice \
  com.amazon.device.metrics \
  com.amazon.client.metrics \
  com.amazon.wirelessmetrics.service; do
  adb shell pm disable-user --user 0 "$pkg"
done
```

Lăsați activate următoarele pachete:

- **Necesare pentru tabletă:** `com.amazon.webview.chromium`, `com.amazon.settings`, `com.android.settings`, `com.android.systemui`, `com.android.launcher3`, `com.amazon.platform`
- **Necesar pentru actualizările WebView prin Appstore:** `com.amazon.venezia`
- **Protejate de Fire OS:** `com.amazon.firelauncher`, `com.amazon.device.software.ota`, `com.amazon.device.software.ota.override`, `com.amazon.kindle.otter.oobe.forced.ota`, `com.amazon.kindle.kso`, `com.amazon.dcp`. Orice încercare de a le dezactiva eșuează.

## Hardware

|              |                                                                                                                                                                                               |
| ------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Model        | `KFTRWI`, nume de cod `trona`                                                                                                                                                                 |
| Procesor     | MediaTek **MT8183**, 8 nuclee (4× Cortex-A73, 4× Cortex-A53), `arm64-v8a` și `armeabi-v7a`                                                                                                    |
| Memorie      | **3 GB** RAM, **32 GB** de stocare eMMC (24 GiB pentru aplicații și date), slot microSD                                                                                                       |
| Ecran        | IPS LCD de 10,1 inchi, **1200×1920** în mod portret, 240 dpi, 60 Hz; montare în mod portret sau peisaj                                                                                        |
| Luminozitate | Setare Android, de la `3` la `255`, implicit `77`                                                                                                                                             |
| Android      | **9** (API 28), Fire OS **7.3.3.1** (`PS7331.4494N`)                                                                                                                                          |
| Senzori      | Senzor de lumină ambientală, accelerometru, comutator magnetic Hall pentru husă. **Fără senzor de proximitate, giroscop sau busolă**; reactivați tableta prin atingere sau din Home Assistant |
| Camere       | Frontală de 2 MP (flux video opțional, dezactivat implicit, fără detectarea mișcării); posterioară de 5 MP, obturată dacă tableta este montată lipit de suprafață                             |
| Audio        | Două microfoane, difuzoare, mufă de 3,5 mm, audio prin USB-C și Bluetooth; 25 de trepte de volum                                                                                              |
| Baterie      | Li-ion de 6300 mAh                                                                                                                                                                            |
| Rețea        | Wi-Fi pe două benzi, Bluetooth / BLE; conexiune Ethernet prin cablu posibilă cu un splitter USB-C pentru Ethernet și alimentare                                                               |
| Butoane      | Pornire, mărire volum, reducere volum; fără motor de vibrații                                                                                                                                 |
| Root         | Fără root pe Fire OS original (bootloader blocat, SELinux în mod enforcing)                                                                                                                   |
