import qrcode from "qrcode";

export async function generateQRCode(_hash: string) {
  try {
    // TODO: portare url in .env
    const url = `https://need4cars.vercel.app/confirm?id=${_hash}`;
    const qrcode_buffer = await qrcode.toBuffer(url, {
      type: "png",
      margin: 2,
      color: {
        dark: "#000000",
        light: "#FFFFFF",
      },
      width: 400,
    });
    return qrcode_buffer;
  } catch (error: any) {
    console.error(error.message);
  }
}
