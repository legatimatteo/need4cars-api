import dotenv from "dotenv";
dotenv.config();

import { sendEmail } from "../utils/mailer";
import { generatePaymentInformationTemplate } from "../controllers/templateController";
import subscriptionServices from "../services/subscriptionServices";

async function main() {
  try {
    const subscription = await subscriptionServices.getSubscriptionUsingHash(
      "3bd87b646437b7056aba61624826c7eb8dea3efcff15b46ac16361b2419d37cc",
    );
    const html = generatePaymentInformationTemplate(subscription!);

    await sendEmail(["legatimatteo@gmail.com"], "Benvenuto !", html, "");
    console.log("Processo di invio email completato."); // Messaggio di conferma
  } catch (err) {
    console.error("Errore nel mailTester:", err); // Cattura errori che vengono rilanciati da sendEmail
  }
}

main();
