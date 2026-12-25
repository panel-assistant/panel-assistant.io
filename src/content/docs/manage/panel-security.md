---
title: Panel account and network security
description: Choose the Home Assistant account your panel uses and plan its network access.
---

To give a panel dashboards without access to Home Assistant settings, sign it in as a non-administrator user.

## Change the panel's sign-in

1. In Home Assistant, open **Panel Assistant**, select the panel, then its **Configure** tab.
2. Under **Browser sign-in**, choose **Reconnect** and **Copy link**.
3. Open the link in a private browser window.
4. Sign in as the existing Home Assistant user the panel should use. Let the browser return to the panel.
5. If **Settings → System → Repairs** shows **Confirm the Home Assistant user for &lt;panel&gt;**, choose **Review and confirm**. Submit only if it names the user you chose.

If your browser cannot reach the panel, join the panel's network, or sign in from **Configure** on the panel.

## Which account a new panel uses

A new panel normally starts with the Home Assistant account signed in on your computer, with that account's permissions. USB installs and panels on HTTP keep their setup sign-in. Existing panels keep theirs until you change it.

A new panel can switch to the shared, local-only, non-administrator Panel Assistant account if all of these are true:

- you install over the network with Panel Assistant 1.1 and a compatible panel app;
- you set it up as a Home Assistant administrator;
- the panel connects to Home Assistant over trusted HTTPS.

## Give the panel its own dashboard

With **Home dashboard** set to **Auto**, the built-in renderer opens the panel user's default dashboard. A dashboard selected in the panel settings takes priority.

Hiding a sidebar item does not restrict access to it.

## Put the panel on a separate network

A panel can use a VLAN without internet access if your firewall still lets:

- the panel and Home Assistant reach each other;
- a browser on your network reach the panel for sign-in;
- Home Assistant reach the update source.

Panel Assistant can then send panel-app updates, and WebView updates on supported panels.

The panel needs internet access to download WebView during a first network install, or when Home Assistant [cannot supply it](/hardware/guides/update-the-webview/).

A separate network does not reduce the rights of the panel's account. The panel's web interface and routine controls assume a [trusted local network](/reference/security/).
