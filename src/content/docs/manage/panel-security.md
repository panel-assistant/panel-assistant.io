---
title: Panel account and network security
description: Choose the Home Assistant account your panel uses and plan its network access.
---

## Which Home Assistant account does the panel use?

When you add a new panel from Panel Assistant, its browser sign-in normally starts with the Home Assistant account already signed in on your computer. That account can load dashboards and talk to Home Assistant according to its permissions.

On a fresh network install with Panel Assistant 1.1 and a compatible panel app, the panel can switch to the shared, local-only Panel Assistant account if you set it up as a Home Assistant administrator and the panel connects to Home Assistant over trusted HTTPS. Panel Assistant creates this non-administrator user when needed. USB installs and panels on HTTP keep their setup sign-in. Existing panels keep their current sign-in until you choose to change it. You can use a separate existing non-administrator user if you want dashboard access without access to Home Assistant settings.

Home Assistant also saves a default dashboard and theme for each user. A panel user can have a wall dashboard and appearance without changing the choices on your phone or computer. The built-in renderer uses that default dashboard when **Home dashboard** is set to **Auto**; a dashboard selected in the panel settings takes priority. Its **Dashboard theme** setting can use **Follow Home Assistant** or choose **Light** or **Dark** for this panel without changing the light or dark choice saved in the Home Assistant profile. A named Home Assistant theme with only one mode still uses its own mode.

You can give the panel user its own sidebar items and order, language, time zone, and number, date and time formats in **Home Assistant → User profile → General**. Sidebar preferences matter when the sidebar is visible; the built-in renderer hides the docked sidebar on first run. Hiding a sidebar item does not restrict access to it. See [Home Assistant's user profile guide](https://www.home-assistant.io/docs/configuration/user-configuration/) for these account settings.

### Change the panel's sign-in

In Home Assistant, open **Panel Assistant**, select the panel, then open its **Configure** tab. Under **Browser sign-in**, choose **Reconnect** and **Copy link**. Open that link in a private browser window, sign in to Home Assistant as the existing user you want the panel to use, and let the browser return to the panel. A private window helps when your usual browser is already signed in as the administrator. You can also open **Configure** directly on the panel and start browser sign-in there.

If Home Assistant then shows **Confirm the Home Assistant user for &lt;panel&gt;** under **Settings → System → Repairs**, choose **Review and confirm**, and submit the form only if the named new user is the one you chose.

The browser must be able to reach both Home Assistant and the panel's local address to finish sign-in. The panel must be able to reach Home Assistant too. If you opened Configure remotely through Home Assistant but your browser cannot reach the panel's local address, complete sign-in while connected to the panel's network or directly on the panel.

## Put the panel on a separate network

A panel can use a VLAN without internet access if your firewall still lets the panel and Home Assistant reach each other, and a browser on your network can reach the panel when someone needs to sign in. The panel uses Home Assistant's local address for sign-in and its dashboard. Home Assistant also needs to reach the panel for management and updates.

Panel Assistant can fetch a verified panel-app update on the Home Assistant machine and send it to the panel over the local network. Home Assistant still needs access to the update source. On supported panels, Panel Assistant can also fetch a verified WebView update and send it over the panel's authenticated connection, including during a panel-app update. That route works without internet access on the panel itself. If Home Assistant cannot supply the WebView file, the panel tries to download it directly. During a first network install, the managed WebView step also downloads directly on the panel. Those direct downloads need panel internet access. Plan for the [WebView update route](/hardware/guides/update-the-webview/) your panel supports too.

Network separation limits which devices can reach the panel's web interface and API. It does not reduce the rights of a Home Assistant account already signed in on the panel. If the panel uses an administrator account, that sign-in remains an administrator sign-in even on an isolated VLAN. Choose the account and firewall rules to match what you trust on the wall and on the local network.

The panel's web interface and routine controls assume a trusted local network. See the [security reference](/reference/security/) for details on network access and the panel’s trust model.
