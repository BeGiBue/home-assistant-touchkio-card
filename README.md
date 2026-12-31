<p align="center">
  <img src="https://raw.githubusercontent.com/BeGiBue/home-assistant-touchkio-card/main/images/touchkio-card-logo-160.png" alt="TouchKio Card" width="160">
</p>

# TouchKio Card

**English** | [Deutsch](https://github.com/BeGiBue/home-assistant-touchkio-card#deutsch)

## English

Home Assistant card for [TouchKio](https://github.com/leukipp/touchkio): control and status of a Raspberry Pi kiosk.

<img src="https://raw.githubusercontent.com/BeGiBue/home-assistant-touchkio-card/main/screenshots/touchkio-normal-350-light.png" width="350" alt="TouchKio Card in normal operation, 350 px wide, light theme">

### Features

- Display brightness slider. Tapping the icon turns the display on or off
- On-screen keyboard, kiosk mode and theme as tiles
- Page selection from all Home Assistant dashboards and their views
- Processor temperature, CPU, RAM and package updates with warning colors. Tap **Packages** to list available system updates
- Network address and uptime
- App update row with an **Install** button when supported
- Refresh, reboot and shutdown. Reboot and shutdown need a second tap
- Compact view for small portrait displays such as a Raspberry Pi 7" in portrait
- Follows your theme. Empty entity fields hide their section

The card follows the language of Home Assistant: English, French, German, Italian, Portuguese, Spanish and Ukrainian. All other languages show English.

### Requirements

- Home Assistant with custom card support and the TouchKio entities. The card does not set up the device integration itself.
- Actions run with the signed-in user's permissions. Page selection only shows dashboards the session may read. App installation, reboot and shutdown need matching device entities and services.

### Installation

1. Open the card in the Marketplace and install it:

   [![Open in the Marketplace](https://my.home-assistant.io/badges/hacs_repository.svg)](https://my.home-assistant.io/redirect/hacs_repository/?owner=BeGiBue&repository=home-assistant-touchkio-card&category=plugin)

   Without the button: go to Settings → Marketplace and search for "TouchKio Card". Before Home Assistant 2026.11 the same button opens HACS.
2. Reload the browser. The Marketplace adds the dashboard resource itself. If you manage resources in YAML, add the line shown in the install dialog.
3. Edit the dashboard, select "Add card" and choose "TouchKio Card".

Independent community project with no affiliation to TouchKio or Home Assistant. License: [AGPL-3.0-only](https://github.com/BeGiBue/home-assistant-touchkio-card/blob/main/LICENSE).

## Deutsch

[English](https://github.com/BeGiBue/home-assistant-touchkio-card#english) | **Deutsch**

Home-Assistant-Karte für [TouchKio](https://github.com/leukipp/touchkio): Steuerung und Status eines Raspberry-Pi-Kiosks.

<img src="https://raw.githubusercontent.com/BeGiBue/home-assistant-touchkio-card/main/screenshots/touchkio-normal-350-light.png" width="350" alt="TouchKio Card im Normalbetrieb, 350 px breit, helles Theme">

### Funktionen

- Display-Helligkeit per Slider. Tippen auf das Symbol schaltet das Display ein oder aus
- Bildschirmtastatur, Kiosk-Modus und Theme als Kacheln
- Seitenauswahl aus allen Home-Assistant-Dashboards und deren Ansichten
- Prozessor-Temperatur, CPU, RAM und Paket-Updates mit Warnfarben. Tippen auf **Pakete** listet die verfügbaren System-Updates
- Netzwerkadresse und Laufzeit
- App-Update-Zeile mit Button **Installieren** (falls unterstützt)
- Aktualisieren, Neustart und Herunterfahren. Neustart und Herunterfahren verlangen ein zweites Tippen
- Kompakte Darstellung für kleine Hochformat-Displays wie den Raspberry Pi 7" hochkant
- Folgt dem Theme. Leere Entitätsfelder blenden ihren Bereich aus

Die Karte folgt der Sprache von Home Assistant: Deutsch, Englisch, Französisch, Italienisch, Portugiesisch, Spanisch und Ukrainisch. Bei allen anderen Sprachen erscheint sie auf Englisch.

### Voraussetzungen

- Home Assistant mit Custom-Card-Unterstützung und die TouchKio-Entitäten. Die Karte richtet die Geräteintegration nicht selbst ein.
- Aktionen laufen mit den Rechten des angemeldeten Benutzers. Die Seitenauswahl zeigt nur Dashboards, die die Sitzung lesen darf. App-Installation, Neustart und Herunterfahren benötigen passende Geräteentitäten und Dienste.

### Installation

1. Karte im Marketplace öffnen und installieren:

   [![Im Marketplace öffnen](https://my.home-assistant.io/badges/hacs_repository.svg)](https://my.home-assistant.io/redirect/hacs_repository/?owner=BeGiBue&repository=home-assistant-touchkio-card&category=plugin)

   Ohne Button: Einstellungen → Marketplace, nach „TouchKio Card“ suchen. Vor Home Assistant 2026.11 führt derselbe Button zu HACS.
2. Browser neu laden. Die Dashboard-Ressource trägt der Marketplace selbst ein. Wer Ressourcen in YAML pflegt, ergänzt die Zeile aus dem Installationsdialog.
3. Dashboard bearbeiten, „Karte hinzufügen“ und „TouchKio Card“ wählen.

Unabhängiges Community-Projekt ohne Verbindung zu TouchKio oder Home Assistant. Lizenz: [AGPL-3.0-only](https://github.com/BeGiBue/home-assistant-touchkio-card/blob/main/LICENSE).
