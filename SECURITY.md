# Seguridad

Este archivo explica qué hay que configurar **a mano** en GitHub, Vercel y el dominio, cómo mantener el sitio y qué hacer si algo sale mal. Lo que ya está resuelto en el código se explica en el [README](README.md#seguridad).

Estas medidas reducen riesgos; ninguna garantiza seguridad absoluta. Los pasos y los planes se revisaron en la documentación oficial el **22 de diciembre de 2026** y pueden cambiar: ante la duda, valen los enlaces de cada sección.

## Cómo avisar de un problema

En este repositorio, pestaña **Security** → **Advisories** → **Report a vulnerability**. El aviso llega en privado. No abras un _issue_ público y no incluyas datos de pacientes.

El botón aparece cuando el dueño del repositorio lo activa: **Settings** → **Advanced Security** → «Private vulnerability reporting» → **Enable** ([guía](https://docs.github.com/en/code-security/how-tos/report-and-fix-vulnerabilities/configure-vulnerability-reporting/configure-for-a-repository)).

## Qué es gratis y qué requiere un plan pago

| Función                                                  | Gratis                                                      | Con plan pago                                                                      |
| -------------------------------------------------------- | ----------------------------------------------------------- | ---------------------------------------------------------------------------------- |
| **GitHub**                                               |                                                             |                                                                                    |
| Verificación en dos pasos                                | Sí                                                          |                                                                                    |
| Reglas para proteger `main`                              | En repositorios públicos                                    | En privados: desde GitHub Pro                                                      |
| Dependabot: alertas, arreglos y versiones nuevas         | Sí                                                          |                                                                                    |
| Detección y bloqueo de claves subidas por error          | En repositorios públicos                                    | En privados: Secret Protection, con GitHub Team o Enterprise                       |
| Aviso privado de vulnerabilidades                        | En repositorios públicos                                    |                                                                                    |
| **Vercel**                                               |                                                             |                                                                                    |
| Verificación en dos pasos                                | Sí                                                          |                                                                                    |
| Mitigación automática de ataques DDoS                    | Sí                                                          | Enterprise suma soporte dedicado                                                   |
| Attack Mode                                              | Sí                                                          |                                                                                    |
| Reglas propias del firewall                              | Hobby: 3                                                    | Pro: 40. Enterprise: 250                                                           |
| Bloqueo de direcciones IP                                | Hobby: 10                                                   | Pro: 40. Enterprise: 250                                                           |
| Límite de solicitudes (_rate limiting_)                  | Hobby: 1 regla, 1.000.000 de solicitudes permitidas         | Pro: hasta 40 reglas, se cobra por uso                                             |
| Protección contra bots                                   | Sí                                                          |                                                                                    |
| Reglas OWASP                                             |                                                             | Enterprise, o Pro con «Priority project» (USD 200 por mes por proyecto, más el uso) |
| Volver a una publicación anterior                        | Hobby: solo a la inmediata anterior                         | Pro y Enterprise: a cualquiera que siga disponible                                 |
| Registro de actividad                                    | Sí                                                          | Enterprise suma registros de auditoría                                             |
| Vistas previas privadas                                  | Con cuenta de Vercel                                        | Con contraseña: USD 20 por mes por proyecto en Pro                                 |
| Límite de gasto                                          |                                                             | Pro                                                                                |
| Sumar personas al equipo                                 |                                                             | Pro                                                                                |

**El plan Hobby de Vercel es solo para uso personal o no comercial**, y Vercel puede suspender esos proyectos sin aviso, por ejemplo durante un ataque ([términos, punto 4](https://vercel.com/legal/terms)). Para un sitio profesional con campañas publicitarias, revisá si corresponde el plan Pro.

Fuentes: [planes de GitHub](https://docs.github.com/en/get-started/learning-about-github/githubs-plans), [funciones de seguridad de GitHub](https://docs.github.com/en/code-security/getting-started/github-security-features), [precios del firewall de Vercel](https://vercel.com/docs/vercel-firewall/vercel-waf/usage-and-pricing), [plan Hobby](https://vercel.com/docs/plans/hobby).

## Verificación en dos pasos en GitHub

Gratis. La tiene que activar cada persona con acceso al repositorio.

1. Foto de perfil → **Settings** → **Password and authentication**.
2. En «Two-factor authentication», **Enable two-factor authentication**.
3. Escaneá el código con una app de autenticación y escribí el número que muestra.
4. Descargá los códigos de recuperación y guardalos fuera de la computadora: en un gestor de contraseñas o impresos.
5. Sumá un segundo método, como una passkey o una llave de seguridad. El SMS es la opción más débil.

[Guía oficial](https://docs.github.com/en/authentication/securing-your-account-with-two-factor-authentication-2fa/configuring-two-factor-authentication)

## Verificación en dos pasos en Vercel

Gratis. **Vercel exige que todas las cuentas tengan una app de autenticación antes del 20 de enero de 2027.**

1. Entrá a [Settings → Authentication](https://vercel.com/account/settings/authentication).
2. Agregá una app de autenticación: escaneá el código y escribí el número que muestra.
3. Guardá los códigos de recuperación en un lugar distinto de la computadora.
4. Si querés, sumá una passkey. No reemplaza a la app.
5. Si hay un equipo, el dueño puede exigírselo a todos sus integrantes.

[Guía oficial](https://vercel.com/docs/two-factor-authentication) · [Exigirla al equipo](https://vercel.com/docs/two-factor-enforcement)

## Protección de la rama `main`

Gratis en repositorios públicos.

1. En el repositorio: **Settings** → **Rulesets** → **New ruleset** → **New branch ruleset**.
2. Nombre: `Proteger main`. Estado (_Enforcement status_): **Active**.
3. En «Target branches», **Add target** → **Include default branch**.
4. Marcá **Restrict deletions**, **Block force pushes** y **Require a pull request before merging**.
5. Si trabajás sin otra persona que revise, dejá las aprobaciones obligatorias en 0: GitHub no permite aprobar un pull request propio.
6. Dejá vacía la lista de excepciones (_Bypass list_) y guardá.

Desde ese momento nadie sube cambios directo a `main`: van a una rama y entran por pull request.

[Guía oficial](https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-rulesets/creating-rulesets-for-a-repository)

## Permisos de colaboradores

**GitHub**

- **Settings** → **Collaborators** del repositorio: dejá solo a quienes trabajan hoy en el sitio. En un repositorio personal, todo colaborador puede leer y modificar el código; para dar permisos más finos hay que pasarlo a una organización (las hay gratuitas).
- En tu perfil, **Settings** → **Applications**: quitá las aplicaciones que ya no uses.
- En tu perfil, **Settings** → **Developer settings** → **Personal access tokens**: borrá los que no reconozcas. Los nuevos, de tipo _fine-grained_, solo para este repositorio y con vencimiento.
- Si no hace falta que el código sea público, se puede pasar a privado sin costo desde **Settings** → «Danger Zone». Antes mirá la tabla: algunas protecciones pasan a ser pagas.

**Vercel**

- Cada persona entra con su propia cuenta; no compartas usuario ni contraseña. Sumar integrantes requiere el plan Pro.
- En [Settings → Tokens](https://vercel.com/account/tokens), borrá los que no se usen.

[Permisos en repositorios personales](https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/repository-access-and-collaboration/permission-levels-for-a-personal-account-repository)

## Cuenta del dominio

Quien controla el dominio controla el sitio, aunque GitHub y Vercel estén bien protegidos.

- El titular tiene que ser la médica o quien ella decida, no un proveedor. Anotá con qué cuenta y qué email se registró.
- Activá la verificación en dos pasos en el registrador **y en el email asociado**: con ese email se recuperan todas las demás cuentas.
- Usá un email que no dependa del mismo dominio. Si el dominio vence, ese correo deja de funcionar.
- **Dominios `.com.ar`:** se administran en NIC Argentina con Trámites a Distancia y Clave Fiscal. Proteger el dominio es proteger esa clave: no la compartas.

### Renovación y bloqueo de transferencia

| Dónde se registró | Renovación                                                      | Bloqueo de transferencia                              |
| ----------------- | --------------------------------------------------------------- | ----------------------------------------------------- |
| Vercel            | Automática por defecto                                          | _Transfer Lock_ activado por defecto                  |
| Otro registrador  | Activá _Auto-renew_ y revisá que la tarjeta esté vigente        | Activá _Transfer lock_ o _Registrar lock_             |
| NIC Argentina     | **Manual, una vez por año.** Poné un recordatorio               | La documentación oficial no describe uno configurable |

En NIC Argentina la renovación se puede hacer desde 30 días antes del vencimiento hasta 45 días después. En los últimos 15 días el sitio ya no funciona, y luego el dominio queda libre para cualquiera.

[Renovar en NIC Argentina](https://www.argentina.gob.ar/servicio/renovar-un-dominio-de-internet) · [Transferir en NIC Argentina](https://www.argentina.gob.ar/servicio/transferir-un-dominio-de-internet) · [Renovación en Vercel](https://vercel.com/docs/domains/working-with-domains/renew-a-domain) · [Transfer Lock en Vercel](https://vercel.com/docs/domains/working-with-domains/transfer-your-domain)

### Al conectar un dominio propio

El sitio pide a los navegadores que usen siempre HTTPS (HSTS), sin `includeSubDomains` ni `preload`. No los agregues sin confirmar que **todos** los subdominios funcionan con HTTPS: `preload` es muy difícil de deshacer.

## Firewall de Vercel y ataques DDoS

No hay que activar nada: la mitigación de ataques es automática en todos los planes.

**Si el sitio está bajo ataque**

1. Proyecto → **Firewall** → menú **⋯** → **Enable Attack Mode**.
2. Elegí la duración: 1, 6 o 24 horas.
3. Desactivalo cuando pase. Mientras está activo, cada visitante ve una verificación antes de entrar, y eso puede afectar a las campañas. Los buscadores conocidos pasan igual.

**Si molesta un origen puntual:** en **Firewall** se puede bloquear una dirección IP o crear una regla.

Un sitio estático, sin servidor ni base de datos, no necesita las reglas OWASP. En el plan Pro conviene fijar un límite de gasto (_Spend Management_).

[Mitigación DDoS](https://vercel.com/docs/vercel-firewall/ddos-mitigation) · [Attack Mode](https://vercel.com/docs/vercel-firewall/attack-mode)

## Variables de entorno y claves

El sitio no usa ninguna. Si alguna vez hace falta una:

- El valor va en el panel de Vercel (**Settings** → **Environment Variables**) o en `.env.local`, que Git ignora. Nunca en el código ni en `.env.example`.
- Contraseñas, tokens y claves van con el tipo **Secret**: después de guardarlos nadie puede volver a leerlos en el panel.
- En Astro, todo lo que empieza con `PUBLIC_` queda a la vista de cualquier visitante. Sirve para identificadores públicos, nunca para claves.
- Cargá la variable solo en los entornos que la usan (producción, vistas previas o desarrollo).
- `vercel env pull` puede crear un `.env.local` con credenciales del proyecto. No lo compartas ni lo adjuntes.
- En GitHub, **Settings** → **Advanced Security** → «Push protection» frena los envíos que contengan claves conocidas. Activalo: es gratis en repositorios públicos.

[Guía oficial](https://vercel.com/docs/environment-variables/sensitive-environment-variables)

## Mantenimiento de dependencias

**Una sola vez.** En el repositorio, **Settings** → **Advanced Security**, activá «Dependabot alerts» y «Dependabot security updates» (gratis). Las actualizaciones semanales ya están en [`.github/dependabot.yml`](.github/dependabot.yml) y empiezan cuando ese archivo llega a `main` en GitHub.

**Cada pull request de Dependabot**

1. Leé qué cambia. Las versiones mayores vienen separadas: buscá su guía de migración.
2. Bajá la rama y probala en tu computadora:

   ```bash
   npm ci
   npm run check
   npm run build
   npm run preview
   ```

3. Recorré la portada, el menú, el mapa y el botón de WhatsApp, en escritorio y en teléfono. En la consola del navegador no tiene que haber mensajes de _Content Security Policy_.
4. Si está todo bien, fusionalo a mano. Nada se fusiona solo.

**No uses `npm audit fix --force`:** puede instalar versiones incompatibles o más viejas. Si un aviso todavía no tiene una versión compatible, anotalo y esperá la actualización.

[Actualizaciones de seguridad de Dependabot](https://docs.github.com/en/code-security/how-tos/secure-your-supply-chain/secure-your-dependencies/configure-security-updates)

## Qué hacer ante un incidente

**El sitio aparece cambiado o dejó de funcionar**

1. En Vercel, entrá al proyecto y usá **Instant Rollback** para volver a la publicación anterior.
2. Cambiá las contraseñas de GitHub, Vercel, el dominio y el email. Cerrá las sesiones abiertas y borrá los tokens.
3. Revisá los últimos commits, los colaboradores, el [registro de seguridad de GitHub](https://docs.github.com/en/authentication/keeping-your-account-and-data-secure/reviewing-your-security-log) y la [actividad de Vercel](https://vercel.com/docs/activity-log).
4. Corregí, probá y volvé a publicar. Después de un rollback, Vercel deja de poner en línea las publicaciones nuevas hasta que lo deshacés ([cómo](https://vercel.com/docs/instant-rollback)).

**Se filtró una clave**

1. Anulala primero en el servicio que la emitió. Borrarla del código no alcanza: queda en el historial de Git.
2. Creá una nueva, cargala en Vercel y volvé a publicar.
3. Revisá si alguien la usó.

**Se perdió el acceso a una cuenta:** usá los códigos de recuperación. Si no los tenés, seguí la recuperación oficial del servicio.

**Puede haber datos de pacientes involucrados:** el sitio no los guarda, pero WhatsApp y el email sí pueden tenerlos. Consultá a un profesional legal qué corresponde hacer.

**Reconstruir desde cero:** todo el sitio está en el repositorio. Clonalo, corré `npm ci` y `npm run build`, creá un proyecto nuevo en Vercel y conectale el dominio.

**Para poder recuperarte, guardá fuera de GitHub y de Vercel:** una copia del repositorio, las fotos originales, los códigos de recuperación y los datos de titularidad del dominio.

## Servicios externos de formularios

El sitio no tiene formulario y en el código nunca se configuró un servicio para recibirlo. Si alguien llegó a abrir una cuenta para eso (por ejemplo, en Formspree):

1. Descargá lo que haya que conservar.
2. Borrá los mensajes recibidos: pueden tener datos personales.
3. Desactivá el formulario y anulá sus claves.
4. Cancelá el plan, si era pago, y cerrá la cuenta.

La política de seguridad del sitio bloquea el envío de cualquier formulario (`form-action 'none'`).

## Antes de sumar Meta Pixel o Google Analytics

Hoy el sitio no tiene seguimiento publicitario. Solo tiene Vercel Web Analytics, que según su [documentación](https://vercel.com/docs/analytics/privacy-policy) cuenta visitas sin cookies de terceros. Recibe la dirección visitada, pero sin los identificadores de clic de los anuncios. Si se suma otra herramienta:

1. **Primero lo legal.** El aviso de privacidad y la forma de pedir permiso los tiene que validar un profesional.
2. **Nada se carga antes de que la persona acepte.** El script se agrega recién con el consentimiento, y rechazar tiene que ser igual de fácil que aceptar.
3. **Ningún dato de salud ni de contacto.** En un sitio médico, hasta el procedimiento que alguien miró dice algo de su salud. Medí solo el clic en WhatsApp, sin textos, nombres, teléfonos ni emails. Las [condiciones de Meta](https://www.facebook.com/legal/technology_terms) prohíben enviarle información de salud.
4. **En Meta, desactivá lo automático.** El píxel manda por su cuenta los clics en botones y datos de la página; se apaga con [`autoConfig`](https://developers.facebook.com/documentation/meta-pixel/advanced). No actives las coincidencias avanzadas automáticas.
5. **En Google Ads, sin remarketing.** Los procedimientos médicos invasivos y las cirugías son una categoría sensible: no se permiten las listas de visitantes propias ([política](https://support.google.com/adspolicy/answer/16701855?hl=es)).
6. **Abrí la CSP lo mínimo.** En `vercel.json` se agregan solo las direcciones exactas del servicio:
   - Meta: `https://connect.facebook.net` en `script-src`, y `https://www.facebook.com` en `img-src` y `connect-src`.
   - Google: las de su [guía de CSP](https://developers.google.com/tag-platform/security/guides/csp). No hace falta `unsafe-eval` ni `unsafe-inline`.
7. **Probalo en una vista previa** con la consola abierta antes de publicarlo.

## Revisión mensual

- [ ] El sitio abre bien en teléfono y escritorio; el botón de WhatsApp, el email y el mapa funcionan.
- [ ] Los pull requests de Dependabot están revisados y `npm audit` no trae avisos nuevos.
- [ ] No hay alertas pendientes en la pestaña **Security** de GitHub.
- [ ] Los colaboradores, las aplicaciones y los tokens de GitHub y Vercel son los que tienen que ser.
- [ ] La actividad y el firewall de Vercel no muestran nada raro.
- [ ] El dominio está lejos de vencer.
- [ ] Hay una copia reciente del repositorio y sabés dónde están los códigos de recuperación.
