# Proyecto Pabellón 3D SENATI – Guía de instalación y ejecución

Este repositorio contiene un visor 3D interactivo del campus SENATI, con recorrido en primera y tercera persona, interacción con el entorno y modo multijugador con chat en tiempo real.

## 1. Requisitos

- Windows 10/11.
- [Laragon](https://laragon.org/) con Apache, MySQL y PHP 8 o superior.
- [Node.js](https://nodejs.org/) (versión LTS recomendada).
- Un navegador actualizado (Chrome, Edge o Firefox).

## 2. Descargar y colocar el proyecto

1. En GitHub, pulsa **Code → Download ZIP** y extrae el repositorio.
2. Copia la carpeta `pabellon-senati-futurista` dentro de:

   ```text
   C:\laragon\www\
   ```

   La ruta final debe quedar así:

   ```text
   C:\laragon\www\pabellon-senati-futurista\index.html
   ```

3. Abre Laragon y pulsa **Start All** para iniciar Apache y MySQL.

## 3. Preparar la base de datos

1. Abre phpMyAdmin desde Laragon.
2. Selecciona **Importar**.
3. Elige el archivo `pabellon-senati-futurista/database.sql`.
4. Ejecuta la importación.

La configuración local predeterminada está en `auth/config.php` (base de datos `senati_multijugador`, usuario `root` y contraseña vacía). Si tu instalación usa otros datos, ajusta esa configuración o las variables `DB_HOST`, `DB_NAME`, `DB_USER` y `DB_PASSWORD`.

## 4. Iniciar el servidor multijugador

El visor 3D puede abrirse directamente, pero el inicio de sesión, los jugadores en línea y el chat requieren Apache/PHP, MySQL y el servidor Node.js activos.

1. Abre **CMD** o **PowerShell**.
2. Entra a la carpeta del proyecto:

   ```bash
   cd C:\laragon\www\pabellon-senati-futurista
   ```

3. Instala las dependencias (solo la primera vez):

   ```bash
   npm install
   ```

4. Inicia el servidor Socket.IO:

   ```bash
   npm start
   ```

Deja esa terminal abierta mientras se utiliza el modo multijugador. El servidor escucha en el puerto **3001**.

## 5. Abrir el proyecto en el navegador

Con Laragon encendido, abre:

```text
http://localhost/pabellon-senati-futurista/index.html
```

Para crear una cuenta, visita:

```text
http://localhost/pabellon-senati-futurista/auth/register.php
```

Después inicia sesión desde el visor. Para jugar con varias personas, cada participante debe abrir el proyecto y entrar con su propia cuenta mientras el servidor Node.js permanece activo.

## 6. Comandos principales

Ejecutar dentro de la carpeta `pabellon-senati-futurista`:

| Comando | Función |
|---|---|
| `npm install` | Instala Express y Socket.IO. Se ejecuta la primera vez o cuando cambian las dependencias. |
| `npm start` | Inicia el servidor multijugador en el puerto 3001. |
| `Ctrl + C` | Detiene el servidor multijugador. |

## 7. Uso desde otras computadoras (misma red)

Para que otros equipos de la misma red local puedan conectarse, el servidor web de Laragon y el servidor Node.js deben ser accesibles desde la red. Se debe permitir el acceso a los puertos usados (Apache y **3001**) en el firewall y configurar el origen permitido mediante `CLIENT_ORIGIN` cuando no se use localhost, 127.0.0.1 o un dominio local `.test`. Si Node.js está en otra dirección, configura `window.MULTIPLAYER_SOCKET_URL` antes de cargar `js/multiplayer.js`.

## 8. Documentación adicional

- [Guía técnica del proyecto](pabellon-senati-futurista/README.md): descripción del campus 3D, controles y estructura de archivos.
- [Guía del modo multijugador](pabellon-senati-futurista/MULTIPLAYER.md): autenticación, conexión Socket.IO, configuración del servidor y detalles técnicos.

## Importante

- No cierres la terminal donde está ejecutándose `npm start` mientras se juega en multijugador.
- No publiques el archivo local `auth/secret.local.php` ni compartas el secreto de autenticación.
- Para detener el modo multijugador, vuelve a la terminal y presiona **Ctrl + C**.
