---
title: 'Investigación e interoperabilidad'
description: 'Panel Assistant existe para mantener en uso de forma segura equipos que aún pueden ser útiles y ofrecer a los fabricantes una alternativa a desarrollar su propia compatibilidad con Home Assistant.'
sourceCommit: cc85f9d0a3bdc5a3eda1ab6e10a6fd72766afdb6
---

Panel Assistant existe para mantener en uso de forma segura equipos que aún pueden ser útiles y ofrecer a los fabricantes una alternativa a desarrollar su propia compatibilidad con Home Assistant.

Muchos paneles de pared se venden para funcionar con el servicio de un solo fabricante y quedan sin uso cuando se interrumpe ese servicio o se abandona el producto. El hardware sigue funcionando. Si no hay forma de darle otro uso, termina en un vertedero. Panel Assistant permite que el propietario de uno de estos dispositivos use en él su propio panel de control de Home Assistant.

El objetivo a largo plazo es ofrecer una vía universal mediante una única integración abierta que cualquier fabricante pueda adoptar para que su panel funcione con Home Assistant sin tener que escribir ni mantener código propio. El proyecto usa perfiles de texto sencillos para describir cada dispositivo y dar a su propietario un acceso razonable al hardware por el que pagó. El código es abierto, los perfiles son legibles y cada propietario puede ver qué puede hacer su panel.

**Nuestros principios**

- **Hardware del propietario.** El trabajo se centra en dispositivos que pertenecen a quien los opera o que esa persona tiene autorización expresa para modificar. Queda excluido el acceso a dispositivos o cuentas de otras personas.
- **Respeto por las decisiones del fabricante, con las expectativas del comprador como límite.** Seguimos las decisiones de seguridad del fabricante con una salvedad. Si una política elimina una función por la que el usuario final pagó de buena fe y que podía esperar razonablemente usar, el propietario debería poder recuperarla en hardware de su propiedad. El caso más claro es el de un producto que el fabricante ha abandonado.
- **La seguridad es lo primero.** La seguridad guía el proyecto y tiene prioridad sobre las funciones. Un dispositivo reutilizado debería quedar más seguro que antes. Queremos ofrecer más protección que el firmware antiguo manteniendo el proyecto abierto y actualizado allí donde ese firmware ha dejado de actualizarse. La aplicación y la integración reciben mantenimiento y parches. Restringimos el acceso a cada sensor que pueda transmitir información personal o sensible fuera del dispositivo, de modo que un perfil solo conceda el acceso que necesita el panel de control. Damos prioridad a los micrófonos, que representan el riesgo de exposición más inmediato en un dispositivo montado en la pared, y después a las cámaras. La misma limitación se aplica a cualquier sensor capaz de enviar fuera del dispositivo datos identificables o privados. Nos exigimos superar el nivel de protección de partida en cada versión.
- **Documentación abierta.** Publicamos los métodos, los perfiles, los hallazgos y las limitaciones. Hacemos públicas todas las técnicas que usamos. Esta transparencia permite que los propietarios tomen decisiones informadas y que los fabricantes y la comunidad revisen nuestro trabajo.
- **Solo para usos constructivos.** El proyecto se destina a fines lícitos de interoperabilidad, reparación, preservación y educación. Quedan excluidos el acceso no autorizado, la elusión de protecciones en hardware ajeno y la distribución de claves o credenciales de los fabricantes.

Panel Assistant es un proyecto de código abierto con licencia Apache 2.0. Las contribuciones son bienvenidas.
