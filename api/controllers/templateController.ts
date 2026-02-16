import Handlebars from "handlebars";
import { PAYMENT_INFORMATIONS_TEMPLATE } from "./../templates/template_payment_informations";

type SubscriptionData = {
  id: number;
  subscription_hash: string | null;
  registered_at: Date;
  status: string;
  notes: string | null;
  Attendee: {
    id: number;
    firstname: string;
    lastname: string | null;
    email: string;
    phone: string;
  };
  Event: {
    id: number;
    title: string;
    location: string;
    location_description: string | null;
    start_date_time: Date;
    end_date_time: Date;
    payment_information: string | null;
  };
  Car: {
    id: number;
    plate: string;
    description: string | null;
  };
  Package: {
    id: number;
    name: string;
    description: string | null;
    price: any; // Decimal type from Prisma
  };
};

// Cache per i template compilati
const templateCache = new Map<string, HandlebarsTemplateDelegate>();

// Helper registrati una sola volta
let helpersRegistered = false;

function registerHelpers() {
  if (helpersRegistered) return;

  // Helper per formattare le date in italiano
  Handlebars.registerHelper("formatDate", function (date: Date) {
    if (!date) return "";
    return new Intl.DateTimeFormat("it-IT", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
      timeZone: "Europe/Rome",
    }).format(new Date(date));
  });

  Handlebars.registerHelper("formatPrice", function (price: any) {
    if (price === null || price === undefined || price === "") {
      return "N/A";
    }

    const numericPrice = parseFloat(String(price));

    if (isNaN(numericPrice)) {
      console.warn(`formatPrice: impossibile convertire:`, price);
      return "N/A";
    }

    return new Intl.NumberFormat("it-IT", {
      style: "currency",
      currency: "EUR",
    }).format(numericPrice);
  });

  helpersRegistered = true;
}

// Mappa per associare i nomi dei template alle loro stringhe
const TEMPLATES = {
  "payment_informations.html": PAYMENT_INFORMATIONS_TEMPLATE,

} as const;

type TemplateNames = keyof typeof TEMPLATES;

/**
 * Genera l'HTML di una mail sostituendo i valori dinamici nel template
 *
 * @param data - Dati della subscription con tutte le relazioni incluse
 * @param template - Nome del template da utilizzare (default: 'payment_informations.html')
 * @returns HTML della mail con i valori sostituiti
 *
 * @example
 * ```typescript
 * const updatedSubscription = await prisma.subscription.update({
 *   where: { id: newSubscription.id },
 *   data: { subscription_hash: hashedId },
 *   include: {
 *     Attendee: true,
 *     Event: true,
 *     Car: true,
 *     Package: true,
 *   },
 * });
 *
 * const emailHTML = generatePaymentInformationTemplate(updatedSubscription);
 * ```
 */
export function generatePaymentInformationTemplate(
  data: SubscriptionData,
  template: TemplateNames = "payment_informations.html",
): string {
  try {
    templateCache.clear();
    // Registra gli helper se non sono già stati registrati
    registerHelpers();

    // Verifica che il template esista
    if (!TEMPLATES[template]) {
      throw new Error(
        `Template '${template}' non trovato. Template disponibili: ${Object.keys(TEMPLATES).join(", ")}`,
      );
    }

    // Controlla se il template è già stato compilato e messo in cache
    let compiledTemplate = templateCache.get(template);

    if (!compiledTemplate) {
      // Compila il template e mettilo in cache
      compiledTemplate = Handlebars.compile(TEMPLATES[template]);
      templateCache.set(template, compiledTemplate);
    }

    // Prepara i dati per Handlebars, trasformando la struttura Prisma
    const templateData = {
      // Dati della subscription
      id: data.id,
      subscription_hash: data.subscription_hash || data.id.toString(),
      registered_at: data.registered_at,
      status: data.status,
      notes: data.notes,

      // Dati dell'attendee (lowercase per Handlebars)
      attendee: {
        id: data.Attendee.id,
        firstname: data.Attendee.firstname,
        lastname: data.Attendee.lastname,
        email: data.Attendee.email,
        phone: data.Attendee.phone,
      },

      // Dati dell'evento (lowercase per Handlebars)
      event: {
        id: data.Event.id,
        title: data.Event.title,
        location: data.Event.location,
        location_description: data.Event.location_description,
        start_date_time: data.Event.start_date_time,
        end_date_time: data.Event.end_date_time,
        payment_information: data.Event.payment_information,
      },

      // Dati dell'auto (lowercase per Handlebars)
      car: {
        id: data.Car.id,
        plate: data.Car.plate,
        description: data.Car.description,
      },

      // Dati del pacchetto (lowercase per Handlebars)
      package: {
        id: data.Package.id,
        name: data.Package.name,
        description: data.Package.description,
        price: data.Package.price,
      },
    };

    if (templateData.event.payment_information) {
      // Compila il sub-template payment_information con i dati attuali
      const compiledPaymentInfo = Handlebars.compile(
        templateData.event.payment_information,
      );

      // Sostituisci il valore non processato con quello appena processato all'interno di templateData
      templateData.event.payment_information =
        compiledPaymentInfo(templateData);
    }

    // Genera l'HTML sostituendo i valori con il templateData aggiornato
    return compiledTemplate(templateData);
  } catch (error) {
    console.error("Errore nella generazione del template email:", error);
    throw new Error(
      `Impossibile generare il template email: ${error instanceof Error ? error.message : "Errore sconosciuto"}`,
    );
  }
}

/**
 * Funzione di utilità per pulire la cache dei template (utile durante lo sviluppo)
 */
export function clearTemplateCache(): void {
  templateCache.clear();
}

/**
 * Funzione di utilità per verificare se un template esiste
 */
export function templateExists(
  templateName: string,
): templateName is TemplateNames {
  return templateName in TEMPLATES;
}

/**
 * Funzione di utilità per ottenere la lista dei template disponibili
 */
export function getAvailableTemplates(): string[] {
  return Object.keys(TEMPLATES);
}
