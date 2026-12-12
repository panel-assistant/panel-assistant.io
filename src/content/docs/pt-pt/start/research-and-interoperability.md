---
sourceCommit: f48cae37b1569e09b02fb20336a54a662dfcbac6
title: Investigação e interoperabilidade
description: O Panel Assistant existe para manter em utilização, com segurança, equipamento que ainda é útil e para poupar aos fabricantes o desenvolvimento de suporte próprio para o Home Assistant.
---

O Panel Assistant existe para manter em utilização, com segurança, equipamento que ainda é útil e para poupar aos fabricantes o desenvolvimento de suporte próprio para o Home Assistant.

Muitos painéis de parede são vendidos para funcionar apenas com o serviço de um fabricante e ficam sem utilização quando esse serviço é descontinuado ou o produto é abandonado. O equipamento continua a funcionar, mas, sem uma forma de lhe dar outro uso, acaba num aterro. O Panel Assistant permite ao proprietário usar o seu próprio painel de controlo do Home Assistant nesse dispositivo.

O objetivo a longo prazo é criar uma via universal: uma única integração aberta que qualquer fabricante possa adotar para que o seu painel funcione com o Home Assistant sem ter de escrever nem manter código próprio. O projeto usa perfis de texto simples para descrever cada dispositivo e dar ao proprietário um acesso razoável ao equipamento que comprou. O código é aberto, os perfis são legíveis e o proprietário pode ver o que o painel é capaz de fazer.

**Os nossos princípios:**

- **Equipamento do próprio operador.** O trabalho destina-se a dispositivos que o operador possui ou que está expressamente autorizado a modificar. Não serve para aceder a equipamentos ou contas de terceiros.
- **Respeito pelas escolhas do fabricante, até ao limite das expectativas do comprador.** Respeitamos as decisões de segurança do fabricante, com um limite: se uma política retira uma função pela qual o utilizador pagou de boa-fé e que podia razoavelmente esperar usar, o proprietário deve poder recuperá-la no equipamento que lhe pertence. O caso mais evidente é o de um produto que o fabricante abandonou.
- **Segurança em primeiro lugar.** A segurança orienta o projeto e tem prioridade sobre as funcionalidades. Dar um novo uso a um dispositivo deve torná-lo mais seguro. Procuramos oferecer mais proteção do que o firmware antigo, mantendo o projeto atualizado e aberto quando esse firmware já não evolui. A aplicação e a integração recebem manutenção e correções. O acesso a qualquer sensor que possa enviar dados pessoais ou sensíveis para fora do dispositivo é limitado, para que cada perfil conceda apenas o acesso de que o painel de controlo precisa. Os microfones têm prioridade, por representarem o risco mais imediato num dispositivo de parede, seguidos das câmaras. Aplicamos as mesmas restrições a qualquer sensor capaz de transmitir dados identificáveis ou privados para fora do dispositivo. Em cada versão, procuramos melhorar a proteção existente.
- **Documentação aberta.** Publicamos métodos, perfis, resultados e limitações. Não reservamos técnicas para uso privado. Esta abertura permite que os proprietários decidam com conhecimento de causa e que os fabricantes e a comunidade analisem o nosso trabalho.
- **Apenas para fins construtivos.** O projeto destina-se à interoperabilidade, reparação, preservação e formação dentro da lei. Não serve para obter acesso não autorizado, contornar proteções em equipamento que não lhe pertence nem distribuir chaves ou credenciais de fabricantes.

O Panel Assistant é software de código aberto com licença Apache 2.0. Aceitamos contributos.
