import { Resend } from "resend";

type Email = {
  para: string;
  asunto: string;
  mensaje: string;
  boton: { texto: string; url: string };
  aclaracion: string;
};

export async function enviarEmail(email: Email) {
  // Las cuentas de prueba no existen: el link se muestra en la terminal
  if (email.para.endsWith("@example.com")) {
    console.log(`\n[email de prueba] ${email.asunto}\n${email.boton.url}\n`);
    return;
  }

  const clave = process.env.RESEND_API_KEY;
  const remitente = process.env.EMAIL_REMITENTE;
  if (!clave || !remitente) {
    throw new Error("Faltan RESEND_API_KEY o EMAIL_REMITENTE en el entorno");
  }

  const { error } = await new Resend(clave).emails.send({
    from: remitente,
    to: email.para,
    subject: email.asunto,
    html: armarHtml(email),
    text: `${email.mensaje}\n\n${email.boton.url}\n\n${email.aclaracion}`,
  });

  // Resend no lanza el error, lo devuelve: sin esto, fallaría en silencio
  if (error) throw new Error(`No se pudo enviar el email: ${error.message}`);
}

// Los programas de correo no leen nuestro CSS: los estilos van en cada
// etiqueta. Mismos colores y tamaño de letra que el tema claro.
function armarHtml({ mensaje, boton, aclaracion }: Email) {
  const url = boton.url.replaceAll("&", "&amp;");

  return `<!doctype html>
<html lang="es">
  <body style="margin:0;padding:24px;background:#F7F5F0;color:#14284B;font-family:Arial,sans-serif;font-size:18px;line-height:1.5">
    <div style="max-width:480px;margin:0 auto">
      <p style="font-size:24px;font-weight:bold;margin:0 0 24px">KeratoVida</p>
      <p style="margin:0 0 24px">${mensaje}</p>
      <p style="margin:0 0 24px">
        <a href="${url}" style="display:inline-block;padding:14px 24px;border-radius:12px;background:#0F6E56;color:#FFFFFF;font-weight:bold;text-decoration:none">${boton.texto}</a>
      </p>
      <p style="margin:0 0 24px">Si el botón no funciona, copiá esta dirección en tu navegador:<br>
        <a href="${url}" style="color:#0F6E56;word-break:break-all">${url}</a>
      </p>
      <p style="margin:0;color:#55606E">${aclaracion}</p>
    </div>
  </body>
</html>`;
}
