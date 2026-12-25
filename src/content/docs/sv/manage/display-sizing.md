---
title: Visningsstorlek
description: Justera täthet och textstorlek så att Home Assistant-kontrollpanelen visas i samma storlek på panelen som i datorns webbläsare.
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

Om korten på panelen är för stora, kapas i kanterna eller är för små kan du ändra tätheten och textstorleken.

1. Öppna samma kontrollpanel i datorns webbläsare.
2. I Home Assistant väljer du panelen i sidofältet i Panel Assistant. Öppna **Installera** och sedan **Visningsstorlek**.
3. Ändra **Logisk täthet (dpi)** tills layouten stämmer överens med den på datorn. Högre täthet gör allt större och lägre täthet gör allt mindre.
4. Justera **Textstorlek** tills texten är lika stor som på datorn. Det här reglaget ändrar texten på kontrollpanelen medan tätheten ändrar hela layouten.

Ändringarna gäller direkt och finns kvar efter en omstart. **Återställ** återställer tätheten till Androids fabriksinställning och textstorleken till 1.0.

<a id="if-display-sizing-is-locked"></a>

## Om Visningsstorlek är låst

Appen kan för närvarande inte ändra de här inställningarna på panelen. Om panelen använder den [inbyggda renderaren](/sv/manage/built-in-renderer/) ändrar du i stället **Zoom (%)** på fliken **Konfigurera**.

Visningsstorlek kräver normalt rootåtkomst från tillverkaren (`su`) eller [root-hjälpprogrammet](https://github.com/panel-assistant/android/blob/main/helper/README.md). Även om båda saknas kan det gå att ändra visningsstorleken om panelens inbyggda programvara tillåter det.

<a id="recommended-values"></a>

## Rekommenderade värden

Vissa modeller som stöds levereras med en rekommenderad täthet. De flesta av dem har också en rekommenderad textstorlek. Om en panel som saknar både `su` och root-hjälpprogrammet rapporterar de rekommenderade värdena försöker Panel Assistant tillämpa dem under ADB-konfigurationen. Panel Assistant försöker återställa de tidigare värdena när den [tar bort appen](/sv/manage/removal-risks/).
