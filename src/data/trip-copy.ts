// Borderless Guides · tailored trips. Shared by the teal screen on the Guides
// index and the /guides/plan page, so the two never drift apart.
export const tripCopy = {
  en: {
    head: 'Travel like me.',
    sub: 'You’ve read the guides. Now let’s make the journey yours.',
    body: 'I design tailor-made journeys to the places I’ve explored, working with people I’ve met along the way. Tell me what you have in mind, and we’ll take it from there.',
    name: 'Name', email: 'Email', message: 'Your message',
    send: 'Let’s talk', sending: 'Sending...', sent: 'Message sent', success: 'Got it. I’ll write back to you personally.',
    err: 'Something went wrong. Please try again or write to travel@lorenzomacovei.com.',
  },
  it: {
    head: 'Viaggia come me.',
    sub: 'Hai letto le guide. Ora rendiamo tuo il viaggio.',
    body: 'Disegno viaggi su misura nei luoghi che ho esplorato, lavorando con persone che ho conosciuto lungo la strada. Raccontami cos’hai in mente e partiamo da lì.',
    name: 'Nome', email: 'Email', message: 'Il tuo messaggio',
    send: 'Parliamone', sending: 'Invio...', sent: 'Messaggio inviato', success: 'Ricevuto. Ti rispondo personalmente.',
    err: 'Qualcosa è andato storto. Riprova o scrivi a travel@lorenzomacovei.com.',
  },
  es: {
    head: 'Viaja como yo.',
    sub: 'Ya has leído las guías. Ahora hagamos tuyo el viaje.',
    body: 'Diseño viajes a medida por los lugares que he explorado, trabajando con personas que he conocido en el camino. Cuéntame qué tienes en mente y partimos de ahí.',
    name: 'Nombre', email: 'Email', message: 'Tu mensaje',
    send: 'Hablemos', sending: 'Enviando...', sent: 'Mensaje enviado', success: 'Recibido. Te respondo personalmente.',
    err: 'Algo salió mal. Inténtalo de nuevo o escribe a travel@lorenzomacovei.com.',
  },
} as const;

export type TripLang = keyof typeof tripCopy;
