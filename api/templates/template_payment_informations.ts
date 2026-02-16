export const PAYMENT_INFORMATIONS_TEMPLATE = `<!DOCTYPE html PUBLIC "-//W3C//DTD XHTML 1.0 Transitional//EN" "http://www.w3.org/TR/xhtml1/DTD/xhtml1-transitional.dtd">
<html dir="ltr" xmlns="http://www.w3.org/1999/xhtml" xmlns:o="urn:schemas-microsoft-com:office:office" lang="it">
 <head>
  <meta charset="UTF-8">
  <meta content="width=device-width, initial-scale=1" name="viewport">
  <meta name="x-apple-disable-message-reformatting">
  <meta http-equiv="X-UA-Compatible" content="IE=edge">
  <meta content="telephone=no" name="format-detection">
  <title>{{event.title}} - Conferma Iscrizione</title><!--[if (mso 16)]>
    <style type="text/css">
    a {text-decoration: none;}
    </style>
    <![endif]--><!--[if gte mso 9]><style>sup { font-size: 100% !important; }</style><![endif]--><!--[if gte mso 9]>
<xml>
    <o:OfficeDocumentSettings>
    <o:AllowPNG></o:AllowPNG>
    <o:PixelsPerInch>96</o:PixelsPerInch>
    </o:OfficeDocumentSettings>
</xml>
<![endif]--><!--[if !mso]><!-- -->
  <link href="https://fonts.googleapis.com/css2?family=Changa:wght@200;300;400;500;600;700;800&display=swap" rel="stylesheet">
  <link href="https://fonts.googleapis.com/css2?family=Montserrat:ital,wght@0,400;0,500;0,600;0,700;0,800;1,400;1,500;1,600;1,700;1,800&display=swap" rel="stylesheet"><!--<![endif]-->
  <style type="text/css">
.rollover:hover .rollover-first {
  max-height:0px!important;
  display:none!important;
}
.rollover:hover .rollover-second {
  max-height:none!important;
  display:block!important;
}
.rollover span {
  font-size:0px;
}
u + .body img ~ div div {
  display:none;
}
#outlook a {
  padding:0;
}
span.MsoHyperlink,
span.MsoHyperlinkFollowed {
  color:inherit;
  mso-style-priority:99;
}
a.es-button {
  mso-style-priority:100!important;
  text-decoration:none!important;
}
a[x-apple-data-detectors],
#MessageViewBody a {
  color:inherit!important;
  text-decoration:none!important;
  font-size:inherit!important;
  font-family:inherit!important;
  font-weight:inherit!important;
  line-height:inherit!important;
}
.es-desk-hidden {
  display:none;
  float:left;
  overflow:hidden;
  width:0;
  max-height:0;
  line-height:0;
  mso-hide:all;
}
@media only screen and (max-width:600px) {
  .es-p-default { }
  *[class="gmail-fix"] { display:none!important }
  p, a { line-height:150%!important }
  h1, h1 a { line-height:120%!important }
  h2, h2 a { line-height:120%!important }
  h3, h3 a { line-height:120%!important }
  h4, h4 a { line-height:120%!important }
  h5, h5 a { line-height:120%!important }
  h6, h6 a { line-height:120%!important }
  .es-header-body p { }
  .es-content-body p { }
  .es-footer-body p { }
  .es-infoblock p { }
  h1 { font-size:40px!important; text-align:left }
  h2 { font-size:28px!important; text-align:left }
  h3 { font-size:20px!important; text-align:left }
  h4 { font-size:24px!important; text-align:left }
  h5 { font-size:20px!important; text-align:left }
  h6 { font-size:16px!important; text-align:left }
  .es-header-body h1 a, .es-content-body h1 a, .es-footer-body h1 a { font-size:40px!important }
  .es-header-body h2 a, .es-content-body h2 a, .es-footer-body h2 a { font-size:28px!important }
  .es-header-body h3 a, .es-content-body h3 a, .es-footer-body h3 a { font-size:20px!important }
  .es-header-body h4 a, .es-content-body h4 a, .es-footer-body h4 a { font-size:24px!important }
  .es-header-body h5 a, .es-content-body h5 a, .es-footer-body h5 a { font-size:20px!important }
  .es-header-body h6 a, .es-content-body h6 a, .es-footer-body h6 a { font-size:16px!important }
  .es-menu td a { font-size:16px!important }
  .es-header-body p, .es-header-body a { font-size:16px!important }
  .es-content-body p, .es-content-body a { font-size:16px!important }
  .es-footer-body p, .es-footer-body a { font-size:14px!important }
  .es-infoblock p, .es-infoblock a { font-size:14px!important }
  .es-m-txt-c, .es-m-txt-c h1, .es-m-txt-c h2, .es-m-txt-c h3, .es-m-txt-c h4, .es-m-txt-c h5, .es-m-txt-c h6 { text-align:center!important }
  .es-m-txt-r, .es-m-txt-r h1, .es-m-txt-r h2, .es-m-txt-r h3, .es-m-txt-r h4, .es-m-txt-r h5, .es-m-txt-r h6 { text-align:right!important }
  .es-m-txt-j, .es-m-txt-j h1, .es-m-txt-j h2, .es-m-txt-j h3, .es-m-txt-j h4, .es-m-txt-j h5, .es-m-txt-j h6 { text-align:justify!important }
  .es-m-txt-l, .es-m-txt-l h1, .es-m-txt-l h2, .es-m-txt-l h3, .es-m-txt-l h4, .es-m-txt-l h5, .es-m-txt-l h6 { text-align:left!important }
  .es-m-txt-r img, .es-m-txt-c img, .es-m-txt-l img { display:inline!important }
  .es-m-txt-r .rollover:hover .rollover-second, .es-m-txt-c .rollover:hover .rollover-second, .es-m-txt-l .rollover:hover .rollover-second { display:inline!important }
  .es-m-txt-r .rollover span, .es-m-txt-c .rollover span, .es-m-txt-l .rollover span { line-height:0!important; font-size:0!important; display:block }
  .es-spacer { display:inline-table }
  a.es-button, button.es-button { font-size:16px!important; padding:10px 20px 10px 20px!important; line-height:120%!important }
  a.es-button, button.es-button, .es-button-border { display:inline-block!important }
  .es-m-fw, .es-m-fw.es-fw, .es-m-fw .es-button { display:block!important }
  .es-m-il, .es-m-il .es-button, .es-social, .es-social td, .es-menu.es-table-not-adapt { display:inline-block!important }
  .es-adaptive table, .es-left, .es-right { width:100%!important }
  .es-content table, .es-header table, .es-footer table, .es-content, .es-footer, .es-header { width:100%!important; max-width:100%!important }
  .es-content-body, .es-footer-body { width:100%!important; max-width:100%!important }
  .adapt-img { width:100%!important; height:auto!important }
  .es-adapt-td { display:block!important; width:100%!important }
  .es-mobile-hidden, .es-hidden { display:none!important }
  .es-desk-hidden { width:auto!important; overflow:visible!important; float:none!important; max-height:inherit!important; line-height:inherit!important }
  tr.es-desk-hidden { display:table-row!important }
  table.es-desk-hidden { display:table!important }
  td.es-desk-menu-hidden { display:table-cell!important }
  .es-menu td { width:1%!important }
  table.es-table-not-adapt, .esd-block-html table { width:auto!important }
  .h-auto { height:auto!important }

  /* Fix completo per mobile - forza full width */
  body, .body { width:100%!important; min-width:100%!important; }
  .es-wrapper-color { width:100%!important; min-width:100%!important; }
  .es-wrapper { width:100%!important; min-width:100%!important; }
  .es-content, .es-footer, .es-header { width:100%!important; min-width:100%!important; }
  .es-content-body, .es-footer-body { width:100%!important; min-width:100%!important; margin:0!important; padding-left:0!important; padding-right:0!important; }

  /* Assicura che le tabelle interne rispettino la full width */
  .es-content-body > tr > td { padding-left:15px!important; padding-right:15px!important; }
  .es-footer-body > tr > td { padding-left:15px!important; padding-right:15px!important; }
}
@media screen and (max-width:384px) {
  .mail-message-content { width:100%!important }
  .es-content-body > tr > td { padding-left:10px!important; padding-right:10px!important; }
  .es-footer-body > tr > td { padding-left:10px!important; padding-right:10px!important; }
}
</style>
 </head>
 <body class="body" style="width:100%;height:100%;-webkit-text-size-adjust:100%;-ms-text-size-adjust:100%;padding:0;Margin:0">
  <div dir="ltr" class="es-wrapper-color" lang="it" style="background-color:#CD5966"><!--[if gte mso 9]>
 <v:background xmlns:v="urn:schemas-microsoft-com:vml" fill="t">
   <v:fill type="tile"  color="#cd5966" ></v:fill>
 </v:background>
<![endif]-->
   <table width="100%" cellspacing="0" cellpadding="0" class="es-wrapper" role="none" style="mso-table-lspace:0pt;mso-table-rspace:0pt;border-collapse:collapse;border-spacing:0px;padding:0;Margin:0;width:100%;height:100%;background-color:#CD5966">
     <tr>
      <td valign="top" class="es-m-margin" style="padding:0;Margin:0">
       <table cellspacing="0" cellpadding="0" align="center" class="es-content" role="none" style="mso-table-lspace:0pt;mso-table-rspace:0pt;border-collapse:collapse;border-spacing:0px;width:100%;table-layout:fixed !important">
         <tr>
          <td align="center" style="padding:0;Margin:0">
           <table cellspacing="0" cellpadding="0" align="center" class="es-content-body" style="mso-table-lspace:0pt;mso-table-rspace:0pt;border-collapse:collapse;border-spacing:0px;background-color:transparent;width:600px;max-width:600px" role="none">
             <tr>
              <td align="left" style="padding:0;Margin:0">
               <table cellpadding="0" cellspacing="0" width="100%" role="none" style="mso-table-lspace:0pt;mso-table-rspace:0pt;border-collapse:collapse;border-spacing:0px">
                 <tr>
                  <td align="center" valign="top" style="padding:0;Margin:0;width:600px">
                   <table cellpadding="0" cellspacing="0" width="100%" role="presentation" style="mso-table-lspace:0pt;mso-table-rspace:0pt;border-collapse:collapse;border-spacing:0px">
                     <tr>
                      <td align="center" height="112" style="padding:0;Margin:0"></td>
                     </tr>
                     <tr>
                      <td align="center" style="padding:0;Margin:0;font-size:0px"><img src="https://fwotstc.stripocdn.email/content/guids/CABINET_cbe8350d9b0fbfc12c5998bcb18e7fadb04e1ec03c89ff845280731e1053f7cc/images/image.png" alt="" width="450" class="adapt-img" style="display:block;font-size:15px;border:0;outline:none;text-decoration:none;border-radius:0" height="97"></td>
                     </tr>
                   </table></td>
                 </tr>
               </table></td>
             </tr>
             <tr>
              <td align="left" bgcolor="#f7dab2" style="Margin:0;padding-top:20px;padding-right:20px;padding-bottom:40px;padding-left:20px;background-color:#f7dab2">
               <table cellpadding="0" cellspacing="0" width="100%" role="none" style="mso-table-lspace:0pt;mso-table-rspace:0pt;border-collapse:collapse;border-spacing:0px">
                 <tr>
                  <td align="center" valign="top" style="padding:0;Margin:0;width:560px">
                   <table cellpadding="0" cellspacing="0" width="100%" role="presentation" style="mso-table-lspace:0pt;mso-table-rspace:0pt;border-collapse:collapse;border-spacing:0px">
                     <tr>
                      <td align="center" style="padding:0;Margin:0"><h1 class="es-m-txt-c" style="Margin:0;font-family:Changa, sans-serif;mso-line-height-rule:exactly;letter-spacing:0;font-size:55px;font-style:normal;font-weight:bold;line-height:55px;color:#1e282d">Ciao {{attendee.firstname}}!</h1></td>
                     </tr>
                     <tr>
                      <td align="center" style="padding:0;Margin:0"><h2 class="es-m-txt-c" style="Margin:0;font-family:Changa, sans-serif;mso-line-height-rule:exactly;letter-spacing:0;font-size:35px;font-style:normal;font-weight:bold;line-height:38.5px;color:#1e282d">La tua iscrizione è avvenuta con successo!</h2></td>
                     </tr>
                     <tr>
                      <td align="center" style="padding:0;Margin:0;padding-top:10px;padding-bottom:10px;font-size:0px"><img src="https://fwotstc.stripocdn.email/content/guids/CABINET_d9e64e61bd5ab14658ef0c95d79249160dd08cb38b25b963906cfe6c64bad7ae/images/star.png" alt="" width="54" style="display:block;font-size:15px;border:0;outline:none;text-decoration:none" height="56"></td>
                     </tr>

                     <!-- DETTAGLI ISCRIZIONE -->
                     <tr>
                      <td align="center" style="padding:0;Margin:0;padding-top:20px"><h3 class="es-m-txt-c" style="Margin:0;font-family:Changa, sans-serif;mso-line-height-rule:exactly;letter-spacing:0;font-size:22px;font-style:normal;font-weight:bold;line-height:26.4px;color:#cd5966">Dettagli della tua iscrizione</h3></td>
                     </tr>
                     <tr>
                      <td align="left" style="padding:0;Margin:0;padding-top:15px">
                        <table style="width:100%;border-collapse:collapse;font-family:Montserrat, sans-serif;font-size:16px;color:#1e282d;">
                          <tr>
                            <td style="padding:10px 0;border-bottom:1px solid #e0e0e0;"><strong>Evento:</strong></td>
                            <td style="padding:10px 0;border-bottom:1px solid #e0e0e0;">{{event.title}}</td>
                          </tr>
                          <tr>
                            <td style="padding:10px 0;border-bottom:1px solid #e0e0e0;"><strong>Data inizio:</strong></td>
                            <td style="padding:10px 0;border-bottom:1px solid #e0e0e0;">{{formatDate event.start_date_time}}</td>
                          </tr>
                          <tr>
                            <td style="padding:10px 0;border-bottom:1px solid #e0e0e0;"><strong>Data fine:</strong></td>
                            <td style="padding:10px 0;border-bottom:1px solid #e0e0e0;">{{formatDate event.end_date_time}}</td>
                          </tr>
                          <tr>
                            <td style="padding:10px 0;border-bottom:1px solid #e0e0e0;"><strong>Luogo:</strong></td>
                            <td style="padding:10px 0;border-bottom:1px solid #e0e0e0;">{{event.location}}</td>
                          </tr>
                          {{#if event.location_description}}
                          <tr>
                            <td style="padding:10px 0;border-bottom:1px solid #e0e0e0;" colspan="2">{{event.location_description}}</td>
                          </tr>
                          {{/if}}
                          <tr>
                            <td style="padding:10px 0;border-bottom:1px solid #e0e0e0;"><strong>Pacchetto:</strong></td>
                            <td style="padding:10px 0;border-bottom:1px solid #e0e0e0;">{{package.name}} - {{formatPrice package.price}}</td>
                          </tr>
                          {{#if package.description}}
                          <tr>
                            <td style="padding:10px 0;border-bottom:1px solid #e0e0e0;"><strong>Descrizione pacchetto:</strong></td>
                            <td style="padding:10px 0;border-bottom:1px solid #e0e0e0;">{{package.description}}</td>
                          </tr>
                          {{/if}}
                          <tr>
                            <td style="padding:10px 0;border-bottom:1px solid #e0e0e0;"><strong>Auto:</strong></td>
                            <td style="padding:10px 0;border-bottom:1px solid #e0e0e0;">{{car.plate}}{{#if car.description}} ({{car.description}}){{/if}}</td>
                          </tr>
                          <tr>
                            <td style="padding:10px 0;"><strong>Codice iscrizione:</strong></td>
                            <td style="padding:10px 0;">{{subscription_hash}}</td>
                          </tr>
                        </table>
                      </td>
                     </tr>

                     <!-- INFORMAZIONI PAGAMENTO -->
                     <tr>
                      <td align="center" style="padding:0;Margin:0;padding-top:30px"><h3 class="es-m-txt-c" style="Margin:0;font-family:Changa, sans-serif;mso-line-height-rule:exactly;letter-spacing:0;font-size:22px;font-style:normal;font-weight:bold;line-height:26.4px;color:#cd5966">Informazioni sul pagamento</h3></td>
                     </tr>
                     <tr>
                      <td align="left" style="padding:0;Margin:0;padding-top:15px">
                        <div style="font-family:Montserrat, sans-serif;line-height:24px;letter-spacing:0;color:#1e282d;font-size:16px;">
                          {{{event.payment_information}}}
                        </div>
                      </td>
                     </tr>

                     {{#if notes}}
                     <!-- NOTE AGGIUNTIVE -->
                     <tr>
                      <td align="center" style="padding:0;Margin:0;padding-top:30px"><h3 class="es-m-txt-c" style="Margin:0;font-family:Changa, sans-serif;mso-line-height-rule:exactly;letter-spacing:0;font-size:22px;font-style:normal;font-weight:bold;line-height:26.4px;color:#cd5966">Note aggiuntive</h3></td>
                     </tr>
                     <tr>
                      <td align="left" style="padding:0;Margin:0;padding-top:15px">
                        <p style="Margin:0;mso-line-height-rule:exactly;font-family:Montserrat, sans-serif;line-height:24px;letter-spacing:0;color:#1e282d;font-size:16px;">{{notes}}</p>
                      </td>
                     </tr>
                     {{/if}}

                   </table></td>
                 </tr>
               </table></td>
             </tr>
           </table></td>
         </tr>
       </table>

       <!-- FOOTER -->
       <table cellspacing="0" cellpadding="0" align="center" class="es-footer" role="none" style="mso-table-lspace:0pt;mso-table-rspace:0pt;border-collapse:collapse;border-spacing:0px;width:100%;table-layout:fixed !important;background-color:transparent;background-repeat:repeat;background-position:center top">
         <tr>
          <td align="center" style="padding:0;Margin:0">
           <table cellspacing="0" cellpadding="0" bgcolor="#ffffff" align="center" class="es-footer-body" role="none" style="mso-table-lspace:0pt;mso-table-rspace:0pt;border-collapse:collapse;border-spacing:0px;background-color:#E33650;width:600px;max-width:600px">
             <tr>
              <td align="left" bgcolor="#1e282d" style="Margin:0;padding-right:20px;padding-left:20px;padding-top:30px;padding-bottom:30px;background-color:#1e282d">
               <table cellspacing="0" cellpadding="0" width="100%" role="none" style="mso-table-lspace:0pt;mso-table-rspace:0pt;border-collapse:collapse;border-spacing:0px">
                 <tr>
                  <td align="left" style="padding:0;Margin:0;width:560px">
                   <table width="100%" cellspacing="0" cellpadding="0" role="presentation" style="mso-table-lspace:0pt;mso-table-rspace:0pt;border-collapse:collapse;border-spacing:0px">
                     <tr>
                      <td align="center" style="padding:0;Margin:0;padding-top:15px;padding-bottom:15px;font-size:0">
                       <table cellpadding="0" cellspacing="0" class="es-table-not-adapt es-social" role="presentation" style="mso-table-lspace:0pt;mso-table-rspace:0pt;border-collapse:collapse;border-spacing:0px">
                         <tr>
                          <td align="center" valign="top" style="padding:0;Margin:0;padding-right:10px"><a target="_blank" href="#" style="mso-line-height-rule:exactly;text-decoration:underline;color:#FFFFFF;font-size:12px"><img src="https://fwotstc.stripocdn.email/content/assets/img/social-icons/logo-white/instagram-logo-white.png" alt="Ig" title="Instagram" width="32" height="32" style="display:block;font-size:15px;border:0;outline:none;text-decoration:none"></a></td>
                         </tr>
                       </table></td>
                     </tr>
                     <tr>
                      <td align="center" style="padding:0;Margin:0;padding-top:10px"><p style="Margin:0;mso-line-height-rule:exactly;font-family:Montserrat, sans-serif;line-height:18px;letter-spacing:0;color:#FFFFFF;font-size:12px">Per maggiori informazioni consulta la nostra <a target="_blank" href="#" style="mso-line-height-rule:exactly;text-decoration:underline;color:#FFFFFF;font-size:12px">privacy policy</a>.</p></td>
                     </tr>
                   </table></td>
                 </tr>
               </table></td>
             </tr>
           </table></td>
         </tr>
       </table>
      </td>
     </tr>
   </table>
  </div>
 </body>
</html>`;
