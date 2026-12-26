import type { InterfaceLang } from '@/types';
import type { CvIssue } from '@/lib/cv-check';

interface CvCheckCopy {
  title: string;
  fix: string;
  anyway: string;
  issues: Record<CvIssue, string>;
  /** Next to a start/end pair. */
  dateHint: string;
  pages: (n: number) => string;
  /** Shown from two pages on. */
  shorten: string;
}

export const CV_CHECK: Record<InterfaceLang, CvCheckCopy> = {
  fr: {
    title: 'Avant de télécharger',
    fix: 'Corriger',
    anyway: 'Télécharger quand même',
    issues: {
      missingName: 'Votre nom est vide.',
      missingContact: 'Aucun moyen de vous contacter : ajoutez un e-mail, un téléphone ou un lien.',
      sampleIdentity: 'Le nom ou les coordonnées de l’exemple sont encore là. Un recruteur ne pourrait pas vous joindre.',
      sampleContent: 'Le profil, une expérience ou une formation vient encore de l’exemple.',
      placeholders: 'Il reste des passages entre [crochets] à remplacer.',
      dates: 'Une date de fin est avant la date de début.',
      sideOverflow: 'La colonne latérale est trop remplie : la fin serait coupée. Raccourcissez-la ou choisissez la mise en page Classique.',
    },
    dateHint: 'La fin est avant le début. À vérifier.',
    pages: (n) => (n === 1 ? '1 page' : `${n} pages`),
    shorten: 'Pour tenir sur une page, raccourcissez d’abord les expériences les plus anciennes. Sinon, la suite passe proprement à la page suivante.',
  },
  en: {
    title: 'Before you download',
    fix: 'Fix it',
    anyway: 'Download anyway',
    issues: {
      missingName: 'Your name is empty.',
      missingContact: 'There is no way to contact you: add an email, a phone number or a link.',
      sampleIdentity: 'The name or contact details of the example are still there. A recruiter could not reach you.',
      sampleContent: 'The profile, a job or a degree still comes from the example.',
      placeholders: 'Some parts in [brackets] are still to be replaced.',
      dates: 'An end date comes before its start date.',
      sideOverflow: 'The sidebar is too full: the end would be cut off. Shorten it or choose the Classic layout.',
    },
    dateHint: 'The end comes before the start. Please check.',
    pages: (n) => (n === 1 ? '1 page' : `${n} pages`),
    shorten: 'To fit on one page, shorten your oldest jobs first. Otherwise the rest flows cleanly onto the next page.',
  },
  de: {
    title: 'Vor dem Herunterladen',
    fix: 'Korrigieren',
    anyway: 'Trotzdem herunterladen',
    issues: {
      missingName: 'Ihr Name fehlt.',
      missingContact: 'Es gibt keine Kontaktmöglichkeit: Ergänzen Sie E-Mail, Telefon oder einen Link.',
      sampleIdentity: 'Name oder Kontaktdaten des Beispiels stehen noch da. So kann Sie niemand erreichen.',
      sampleContent: 'Profil, eine Station oder ein Abschluss stammt noch aus dem Beispiel.',
      placeholders: 'Einige Stellen in [Klammern] sind noch zu ersetzen.',
      dates: 'Ein Enddatum liegt vor dem Anfangsdatum.',
      sideOverflow: 'Die Seitenleiste ist zu voll: Das Ende würde abgeschnitten. Kürzen Sie sie oder wählen Sie das klassische Layout.',
    },
    dateHint: 'Das Ende liegt vor dem Beginn. Bitte prüfen.',
    pages: (n) => (n === 1 ? '1 Seite' : `${n} Seiten`),
    shorten: 'Für eine einzige Seite kürzen Sie zuerst die ältesten Stationen. Sonst geht es sauber auf der nächsten Seite weiter.',
  },
  es: {
    title: 'Antes de descargar',
    fix: 'Corregir',
    anyway: 'Descargar de todos modos',
    issues: {
      missingName: 'Falta tu nombre.',
      missingContact: 'No hay forma de contactarte: añade un correo, un teléfono o un enlace.',
      sampleIdentity: 'El nombre o los datos de contacto del ejemplo siguen ahí. Nadie podría localizarte.',
      sampleContent: 'El perfil, una experiencia o una formación todavía es del ejemplo.',
      placeholders: 'Quedan partes entre [corchetes] por sustituir.',
      dates: 'Una fecha de fin es anterior a la de inicio.',
      sideOverflow: 'La columna lateral está demasiado llena: el final quedaría cortado. Acórtala o elige el diseño Clásico.',
    },
    dateHint: 'El fin es anterior al inicio. Revísalo.',
    pages: (n) => (n === 1 ? '1 página' : `${n} páginas`),
    shorten: 'Para que quepa en una página, acorta primero las experiencias más antiguas. Si no, el resto pasa limpiamente a la página siguiente.',
  },
  it: {
    title: 'Prima di scaricare',
    fix: 'Correggi',
    anyway: 'Scarica comunque',
    issues: {
      missingName: 'Manca il tuo nome.',
      missingContact: 'Non c’è modo di contattarti: aggiungi un’email, un telefono o un link.',
      sampleIdentity: 'Il nome o i contatti dell’esempio sono ancora lì. Nessuno potrebbe raggiungerti.',
      sampleContent: 'Il profilo, un’esperienza o un titolo di studio viene ancora dall’esempio.',
      placeholders: 'Restano parti tra [parentesi] da sostituire.',
      dates: 'Una data di fine precede quella di inizio.',
      sideOverflow: 'La colonna laterale è troppo piena: la fine verrebbe tagliata. Accorciala o scegli l’impaginazione Classica.',
    },
    dateHint: 'La fine precede l’inizio. Da controllare.',
    pages: (n) => (n === 1 ? '1 pagina' : `${n} pagine`),
    shorten: 'Per stare in una pagina, accorcia prima le esperienze più vecchie. Altrimenti il resto passa alla pagina successiva.',
  },
  pt: {
    title: 'Antes de descarregar',
    fix: 'Corrigir',
    anyway: 'Descarregar mesmo assim',
    issues: {
      missingName: 'Falta o seu nome.',
      missingContact: 'Não há forma de o contactar: acrescente um email, um telefone ou um link.',
      sampleIdentity: 'O nome ou os contactos do exemplo ainda lá estão. Ninguém conseguiria contactá-lo.',
      sampleContent: 'O perfil, uma experiência ou uma formação ainda vem do exemplo.',
      placeholders: 'Ainda há partes entre [parênteses retos] por substituir.',
      dates: 'Uma data de fim é anterior à de início.',
      sideOverflow: 'A coluna lateral está demasiado cheia: o fim ficaria cortado. Encurte-a ou escolha o layout Clássico.',
    },
    dateHint: 'O fim é anterior ao início. Verifique.',
    pages: (n) => (n === 1 ? '1 página' : `${n} páginas`),
    shorten: 'Para caber numa página, encurte primeiro as experiências mais antigas. Caso contrário, o resto passa para a página seguinte.',
  },
};

/** Shown before the download of every printable that carries the credit. */
export const PRINTABLE_CREDIT: Record<InterfaceLang, string> = {
  fr: 'Gratuit. Une petite mention « margecv.com » et un QR code figurent en bas de page.',
  en: 'Free. A small “margecv.com” credit and a QR code appear in the footer.',
  de: 'Kostenlos. Unten auf der Seite stehen ein kleiner Hinweis „margecv.com“ und ein QR-Code.',
  es: 'Gratis. Al pie de página aparecen una pequeña mención «margecv.com» y un código QR.',
  it: 'Gratis. A piè di pagina compaiono una piccola dicitura «margecv.com» e un QR code.',
  pt: 'Grátis. No rodapé aparecem uma pequena menção «margecv.com» e um código QR.',
};
