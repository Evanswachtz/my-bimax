import { createPortal } from "react-dom";
import React, { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import {
  LayoutDashboard, Ruler, Dumbbell, HeartPulse, Download, Upload, Plus, Trash2, Check,
  Clock, Droplet, Pill, Calendar, Scale, Utensils, ClipboardCheck, X, Copy, AlertTriangle,
  Activity, Bone, CircleDot, ChevronRight, Milk, RotateCcw, Pencil, Maximize2, Minimize2, MoreHorizontal, Database, FoldHorizontal, UnfoldHorizontal, ClipboardCopy, FileDown, FileUp, ClipboardPaste, CalendarDays, BookOpen, Search, Star, ExternalLink, ChevronLeft, Loader2, Sparkles, ArrowUp, Square, SlidersHorizontal, KeyRound, Lightbulb, Wand2, Info, ScanLine, ChevronUp, ChevronDown, Eye, EyeOff, Minus, GripVertical, Languages,
  Camera, Plane, BedDouble, Hospital, Wallet, ShieldCheck, Smile, ImagePlus, Play, Pause, SwitchCamera, Timer, Car, MapPin, Stethoscope, Luggage, Receipt, Columns2,
} from "lucide-react";

/* ============================================================
   My Bimax // Surgical & Recovery Command Center
   Single-file React component · Tailwind · lucide-react
   All state persists to localStorage under STORAGE_KEY.
   ============================================================ */

const STORAGE_KEY = "ortho-vsp-command-center-v1";

/* ---------------- Language (English / Svenska) ---------------- */
// Swedish UI dictionary for My Bimax. Keys are the exact English UI strings.
const SV = {
  // navigation & chrome
  "Overview": "Översikt", "VSP & Ortho": "VSP & ortodonti", "VSP": "VSP", "Pre & Post-op": "Före & efter op", "Surgery": "Operation",
  "Calendar": "Kalender", "Research": "Forskning", "Research · Ask AI": "Forskning · Fråga AI", "AI": "AI", "More": "Mer",
  "More: backup and settings": "Mer: säkerhetskopia och inställningar", "Sections": "Sektioner", "Ask AI": "Fråga AI",
  "Command Overview": "Översikt", "VSP Blueprint & Ortho": "VSP-plan & ortodonti", "Pre-op": "Före op", "Post-op": "Efter op",
  "Post-op recovery": "Återhämtning efter op", "Surgical & Recovery Command Center": "Kirurgi- & återhämtningscentral",
  "Close": "Stäng", "Done": "Klar", "Save": "Spara", "Saved": "Sparad", "Add": "Lägg till", "Log": "Logga", "Search": "Sök",
  "Today": "Idag", "Send": "Skicka", "Stop": "Stoppa", "Start": "Start", "Target": "Mål", "Current": "Nu", "Projected": "Beräknat",
  "Baseline": "Utgångsläge", "Spare": "Marginal", "Buffer consumed": "Förbrukad buffert", "TBD": "Ej klart", "UPCOMING": "KOMMANDE",

  // ··· menu
  "Cancel": "Avbryt", "Copy": "Kopiera", "Edit": "Redigera", "Retry": "Försök igen", "Copied": "Kopierat", "All topics": "Alla ämnen", "Editing your message — sending replaces the answer below it": "Du redigerar ditt meddelande – när du skickar ersätts svaret nedanför",
  "Find reviews on nerve recovery after BSSO": "Hitta översikter om nervåterhämtning efter BSSO", "Studies on airway changes after bimax": "Studier om luftvägsförändringar efter bimax", "How should I prepare the week before surgery?": "Hur ska jag förbereda mig veckan före operationen?", "What will the first two weeks of recovery be like?": "Hur blir de första två veckorna av återhämtningen?",
  "Facial ratio": "Ansiktsproportion", "SD from average": "SD från genomsnittet", "typical": "typiskt", "Height : width": "Höjd : bredd", "Upper : lower face": "Övre : nedre ansikte", "vs. typical": "mot typiskt", "About these numbers": "Om siffrorna",
  "Very short & wide": "Mycket kort & brett", "Short & wide": "Kort & brett", "Balanced": "Balanserat", "Long & narrow": "Långt & smalt", "Very long & narrow": "Mycket långt & smalt",
  "Scans": "Röntgenbilder", "View your DICOM / CBCT files": "Visa dina DICOM-/CBCT-filer", "Open scan viewer": "Öppna bildvisaren", "Open your scans": "Öppna dina röntgenbilder", "Choose files": "Välj filer", "Open": "Öppna", "Keep on this device for next time": "Spara på enheten till nästa gång", "Files never leave your phone.": "Filerna lämnar aldrig din telefon.",
  "Top": "Ovan", "Front": "Framifrån", "Side": "Från sidan", "Contrast": "Kontrast", "Move": "Flytta", "Measure": "Mät", "Invert": "Invertera", "Clear": "Rensa", "Reset": "Återställ", "Auto": "Auto", "Bone": "Ben", "Soft tissue": "Mjukvävnad", "Teeth": "Tänder",
  "Open your CBCT, CT or X-ray DICOM files to scroll slices, view them from the front and side, adjust contrast and measure in mm. Files stay on this phone.": "Öppna dina CBCT-, CT- eller röntgenfiler (DICOM) för att bläddra mellan snitt, se dem framifrån och från sidan, justera kontrasten och mäta i mm. Filerna stannar på telefonen.",
  "Pick DICOM files (.dcm or files without an extension), or a .zip of the scan folder from your clinic. CBCT and CT stacks open as 3D, so you can view them front-on and from the side too.": "Välj DICOM-filer (.dcm eller filer utan filändelse) eller en .zip med mappen från kliniken. CBCT- och CT-serier öppnas i 3D, så du kan se dem framifrån och från sidan också.",
  "Setup guide": "Installationsguide", "Welcome to": "Välkommen till", "Surgery date or start of surgical window": "Operationsdatum eller start på operationsfönstret", "Not booked yet? Pick your best estimate; the countdown can be edited anytime.": "Inte bokat än? Välj din bästa gissning – nedräkningen kan ändras när som helst.", "A few quick questions set up the app for your surgery: which jaws are operated, your measurements and your weight. Everything stays on this phone, and you can change any answer later.": "Några snabba frågor anpassar appen efter din operation: vilka käkar som opereras, dina mått och din vikt. Allt stannar på telefonen och du kan ändra svaren senare.", "Get started": "Kom igång", "Continue": "Fortsätt", "Back": "Tillbaka", "Skip": "Hoppa över", "Start using My Bimax": "Börja använda My Bimax", "Your surgery": "Din operation", "Choose what's planned for each part. Not sure yet? Pick the closest; you can change it later.": "Välj vad som är planerat för varje del. Osäker? Välj det närmaste – du kan ändra senare.", "Upper jaw (maxilla)": "Överkäke (maxilla)", "Lower jaw (mandible)": "Underkäke (mandibel)", "Chin": "Haka", "No upper jaw surgery": "Ingen överkäksoperation", "Upper jaw moved in one piece": "Överkäken flyttas i en del", "Upper jaw split in 2–3 pieces (widening / levelling)": "Överkäken delas i 2–3 delar (breddning/nivellering)", "No lower jaw surgery": "Ingen underkäksoperation", "BSSO advancement": "BSSO-framflyttning", "BSSO setback": "BSSO-tillbakaflyttning", "BSSO asymmetry correction": "BSSO-asymmetrikorrigering", "Lower jaw moved forward": "Underkäken flyttas fram", "Lower jaw moved back": "Underkäken flyttas bak", "Rotation / one side lengthened": "Rotation / ena sidan förlängs", "No chin surgery": "Ingen hakoperation", "Vertical sliding genioplasty": "Vertikal glidande genioplastik", "Genioplasty advancement": "Genioplastik, framflyttning", "Reduction genioplasty": "Reduktionsgenioplastik", "Chin lengthened or shortened": "Hakan förlängs eller förkortas", "Chin moved forward": "Hakan flyttas fram", "Chin moved back / reduced": "Hakan flyttas bak / minskas", "Fixation (optional)": "Fixation (valfritt)", "Custom implants": "Specialtillverkade implantat", "e.g. PEEK cheekbone or jaw-angle implants": "t.ex. PEEK-implantat för kindben eller käkvinkel", "Your measurements": "Dina mått", "From your ceph X-ray or your orthodontist. These drive the facial ratio and the projection. Leave a field empty if you don't know it.": "Från din kefalometriska röntgen eller din ortodontist. De styr ansiktsproportionen och prognosen. Lämna tomt om du inte vet.", "More measurements": "Fler mått", "Fewer measurements": "Färre mått", "Planned movements": "Planerade förflyttningar", "The millimetres from your virtual surgical plan (VSP). Usually you get these a few weeks before surgery, so it's fine to skip this now.": "Millimetrarna från din virtuella operationsplan (VSP). Oftast får du dem några veckor före operationen, så det går bra att hoppa över nu.", "No procedures selected.": "Inga ingrepp valda.", "Weight": "Vikt", "Current weight": "Nuvarande vikt", "Pre-op target": "Mål före operation", "Most people lose a few kilos after jaw surgery, so it helps to build a small reserve beforehand. The app tracks your progress toward a pre-op target.": "De flesta går ner några kilo efter käkkirurgi, så det hjälper att bygga en liten reserv innan. Appen följer din väg mot ett mål före operationen.", "You're all set": "Klart!", "Here's what the app will track. Change any of it later from ··· → Setup guide, or directly on each tab.": "Det här följer appen. Ändra när som helst via ··· → Installationsguide eller direkt i varje flik.", "Procedures": "Ingrepp", "Date": "Datum", "Face height": "Ansiktshöjd", "Movements": "Förflyttningar", "Double jaw (bimax)": "Dubbelkäke (bimax)", "Upper jaw only": "Endast överkäke", "Lower jaw only": "Endast underkäke", "Chin only": "Endast haka", "No jaw surgery": "Ingen käkoperation", "One-piece maxilla": "Maxilla i en del",
  "Diagnosis": "Diagnos", "Skeletal class": "Skelettal klass", "Vertical pattern": "Vertikalt mönster", "Also present": "Förekommer också", "Select all that apply": "Välj alla som stämmer", "What your orthodontist or surgeon described. It frames the plan and the AI's answers. Not sure? Pick the closest.": "Det din ortodontist eller kirurg beskrivit. Det styr planen och AI:ns svar. Osäker? Välj det närmaste.", "Skeletal Class II": "Skelettal klass II", "Skeletal Class III": "Skelettal klass III", "Skeletal Class I": "Skelettal klass I", "Lower jaw behind the upper · large overjet · ANB > 4°": "Underkäken bakom överkäken · stort overjet · ANB > 4°", "Lower jaw ahead / upper behind · underbite · ANB < 0°": "Underkäken fram / överkäken bak · underbett · ANB < 0°", "Normal front–back relation · vertical, transverse or asymmetry problem": "Normal fram–bak-relation · vertikalt, transversellt eller asymmetriproblem", "Normal vertical pattern": "Normalt vertikalt mönster", "Long face / high angle": "Långt ansikte / hög vinkel", "Short face / low angle": "Kort ansikte / låg vinkel", "Steep mandibular plane · often open bite or gummy smile": "Brant mandibularplan · ofta öppet bett eller gummy smile", "Flat mandibular plane · often deep bite, little tooth show": "Flackt mandibularplan · ofta djupt bett, lite tandvisning", "Deep bite": "Djupt bett", "Anterior open bite": "Främre öppet bett", "Facial asymmetry": "Ansiktsasymmetri", "Too little tooth show (vertical maxillary deficiency)": "För lite tandvisning (vertikal maxillär brist)", "Gummy smile (vertical maxillary excess)": "Gummy smile (vertikalt maxillärt överskott)", "Narrow upper jaw / crossbite": "Smal överkäke / korsbett", "Obstructive sleep apnea": "Obstruktiv sömnapné", "TMJ symptoms": "Käkledsbesvär", "Planned surgery": "Planerad operation", "Options are listed from most to least common. You can change everything later.": "Alternativen är sorterade från vanligast till ovanligast. Du kan ändra allt senare.", "Maxilla moved in one piece": "Maxillan flyttas i en del", "Maxilla split in 2–4 pieces: arch width, levelling": "Maxillan delas i 2–4 delar: bågbredd, nivellering", "No maxillary surgery": "Ingen maxillär operation", "Front–back": "Fram–bak", "Vertical": "Vertikalt", "No front–back change": "Ingen fram–bak-förändring", "Setback": "Tillbakaflyttning", "Impaction": "Impaktion", "Downgraft": "Nedflyttning (downgraft)", "No vertical change": "Ingen vertikal förändring", "Moved up: shorter face, less gum show": "Flyttas upp: kortare ansikte, mindre tandkött syns", "Moved down: longer face, more tooth show (usually grafted)": "Flyttas ner: längre ansikte, mer tandvisning (oftast med bentransplantat)", "Impaction where": "Var impaktionen görs", "Downgraft where": "Var nedflyttningen görs", "Posterior": "Bakre", "Anterior": "Främre", "Parallel (total)": "Parallell (total)", "Whole maxilla evenly": "Hela maxillan lika mycket", "Back moved up most: closes open bite, counter-clockwise rotation": "Bakre delen upp mest: stänger öppet bett, moturs rotation", "Front moved up most": "Främre delen upp mest", "Front moved down most: more incisor show, clockwise rotation": "Främre delen ner mest: mer tandvisning, medurs rotation", "Back moved down most": "Bakre delen ner mest", "Lower jaw forward (Class II)": "Underkäken fram (klass II)", "Lower jaw back (Class III)": "Underkäken bak (klass III)", "BSSO with asymmetry correction": "BSSO med asymmetrikorrigering", "Rotation / one side moved more": "Rotation / ena sidan flyttas mer", "IVRO setback": "IVRO-tillbakaflyttning", "Vertical ramus osteotomy (Class III)": "Vertikal ramusosteotomi (klass III)", "No mandibular surgery": "Ingen mandibulär operation", "Chin (genioplasty)": "Haka (genioplastik)", "Setback / reduction": "Tillbakaflyttning / reduktion", "Lengthening": "Förlängning", "Shortening": "Förkortning", "Interpositional graft": "Interpositionellt transplantat", "Wedge resection": "Kilresektion", "Centering (asymmetry)": "Centrering (asymmetri)", "Adjuncts": "Tillägg", "Custom implants (e.g. PEEK cheekbone / jaw angle)": "Specialimplantat (t.ex. PEEK kindben / käkvinkel)", "Cephalometric measurements": "Kefalometriska mått", "From your lateral ceph X-ray report. These are the standard values used to diagnose Class II and III. Fill in what you have; reference values are shown under each field.": "Från din kefalometriska röntgenrapport. Det här är standardmåtten för att diagnostisera klass II och III. Fyll i det du har; referensvärden visas under varje fält.", "Skeletal – sagittal": "Skelettalt – sagittalt", "Skeletal – vertical": "Skelettalt – vertikalt", "Dental": "Dentalt", "Soft tissue & display": "Mjukvävnad & tandvisning", "Arch widths & lengths": "Bågbredder & längder", "Facial proportions (aesthetic)": "Ansiktsproportioner (estetiskt)", "Arch widths & facial proportions": "Bågbredder & ansiktsproportioner", "Hide arch widths & facial proportions": "Dölj bågbredder & ansiktsproportioner", "Only used for the facial height-to-width ratio card. Surgeons don't use it to diagnose or plan jaw movements.": "Används bara för kortet om ansiktets höjd–bredd-proportion. Kirurger använder det inte för diagnos eller planering av käkförflyttningar.", "Overbite": "Overbite (vertikalt överbett)", "Upper face height N–ANS": "Övre ansiktshöjd N–ANS", "Lower face height ANS–Me": "Nedre ansiktshöjd ANS–Me", "Upper incisor U1–SN": "Överkäksincisiv U1–SN", "Lower incisor IMPA": "Underkäksincisiv IMPA", "Nasolabial angle": "Nasolabialvinkel", "Chin–neck length": "Haka–hals-längd", "Bizygomatic width (soft tissue)": "Bizygomatisk bredd (mjukvävnad)", "Wits appraisal (AO–BO)": "Wits-värde (AO–BO)", "SN–MP angle": "SN–MP-vinkel", "Class II range": "Klass II-område", "Class III range": "Klass III-område", "Class II tendency": "Klass II-tendens", "Class III tendency": "Klass III-tendens", "High angle (long face)": "Hög vinkel (långt ansikte)", "Low angle (short face)": "Låg vinkel (kort ansikte)", "High angle": "Hög vinkel", "Low angle": "Låg vinkel", "Increased (Class II)": "Ökat (klass II)", "Reverse overjet (Class III)": "Omvänt overjet (klass III)", "Open bite": "Öppet bett", "Anterior vertical": "Främre vertikal", "Posterior vertical": "Bakre vertikal", "Midline / yaw correction": "Mittlinje-/rotationskorrigering", "Midline correction": "Mittlinjekorrigering", "Vertical shortening": "Vertikal förkortning", "Centering": "Centrering",
  "Preview": "Förhandsvisa", "Unfold": "Vik upp", "Fold": "Vik ihop",
  "Recovery": "Återhämtning",
  "Trip & costs": "Resa & kostnader",
  "Trip": "Resa",
  "Daily": "Dagligen",
  "Photos": "Foton",
  "Costs": "Kostnader",
  "Daily check-in": "Daglig incheckning",
  "Pain": "Smärta",
  "Swelling": "Svullnad",
  "Sleep": "Sömn",
  "Mood": "Humör",
  "0 none · 10 worst": "0 ingen · 10 värst",
  "0 awful · 10 great": "0 hemsk · 10 toppen",
  "0 low · 10 great": "0 låg · 10 toppen",
  "Mouth opening": "Gapförmåga",
  "Upper to lower front teeth. Typical ≥ 40 mm.": "Övre till nedre framtänder. Normalt ≥ 40 mm.",
  "Note": "Anteckning",
  "Meds, food, anything unusual": "Medicin, mat, något ovanligt",
  "Trend": "Trend",
  "Mouth opening (mm)": "Gapförmåga (mm)",
  "Opening": "Gap",
  "Log at least two days to see the trend.": "Logga minst två dagar för att se trenden.",
  "Worth keeping an eye on": "Värt att hålla koll på",
  "Numbness map": "Domningskarta",
  "Normal": "Normal",
  "Tingling": "Stickningar",
  "Reduced": "Nedsatt",
  "Numb": "Domnad",
  "Inside the mouth": "I munnen",
  "Palate": "Gom",
  "Upper gums": "Övre tandkött",
  "Lower gums": "Nedre tandkött",
  "Tongue": "Tunga",
  "Normal feeling everywhere.": "Normal känsel överallt.",
  "Right cheek": "Höger kind",
  "Left cheek": "Vänster kind",
  "Nose": "Näsa",
  "Upper lip, right": "Överläpp, höger",
  "Upper lip, left": "Överläpp, vänster",
  "Lower lip, right": "Underläpp, höger",
  "Lower lip, left": "Underläpp, vänster",
  "Chin, right": "Haka, höger",
  "Chin, left": "Haka, vänster",
  "Numb lips and chin after lower-jaw surgery, and cheeks or palate after upper-jaw surgery, are common and usually improve over months. Your surgical team tests this at check-ups.": "Domningar i läppar och haka efter underkäksoperation, och i kinder eller gom efter överkäksoperation, är vanliga och blir oftast bättre under några månader. Ditt kirurgteam testar detta vid återbesöken.",
  "Swelling diary": "Svullnadsdagbok",
  "Front": "Framifrån",
  "Left side": "Vänster sida",
  "Right side": "Höger sida",
  "Take today's photo": "Ta dagens foto",
  "Retake today": "Ta om dagens",
  "Import": "Importera",
  "Take a photo from the same angle each day. Played back as a timelapse, slow changes in swelling become easy to see.": "Ta ett foto från samma vinkel varje dag. Som timelapse blir långsamma förändringar i svullnaden lätta att se.",
  "Photos stay on this phone only and aren't included in backups.": "Fotona stannar bara på den här telefonen och ingår inte i säkerhetskopior.",
  "Before & after": "Före & efter",
  "Before": "Före",
  "After": "Efter",
  "Slider": "Reglage",
  "Side by side": "Sida vid sida",
  "Add at least two photos to compare. Import an old photo from before treatment to see the whole journey.": "Lägg till minst två foton för att jämföra. Importera ett gammalt foto från före behandlingen för att se hela resan.",
  "Last photo": "Senaste foto",
  "Import a photo": "Importera ett foto",
  "Same light, same distance, neutral face, teeth together. Line up with the faint last photo.": "Samma ljus, samma avstånd, neutralt ansikte, tänderna ihop. Linjera med det svaga senaste fotot.",
  "Destination": "Resmål",
  "Depart": "Avresa",
  "Return": "Hemresa",
  "Itinerary": "Resplan",
  "Add": "Lägg till",
  "Save": "Spara",
  "Cancel": "Avbryt",
  "Delete": "Ta bort",
  "Flight": "Flyg",
  "Stay": "Boende",
  "Hospital": "Sjukhus",
  "Appointment": "Besök",
  "Transport": "Transport",
  "Other": "Övrigt",
  "City": "Stad",
  "Booking reference (optional)": "Bokningsnummer (valfritt)",
  "Address or note (optional)": "Adress eller anteckning (valfritt)",
  "Add flights, the hotel, the hospital admission and follow-ups. Dated items also show in the calendar.": "Lägg till flyg, hotell, inskrivning på sjukhuset och återbesök. Daterade poster syns även i kalendern.",
  "Packing list": "Packlista",
  "Add an item": "Lägg till en sak",
  "Untick all": "Avmarkera alla",
  "Passport or national ID": "Pass eller nationellt id-kort",
  "European health insurance card (EHIC)": "Europeiskt sjukförsäkringskort (EU-kort)",
  "Insurance documents and policy number": "Försäkringshandlingar och försäkringsnummer",
  "Surgeon's letters, VSP and scans (paper + phone)": "Kirurgens brev, VSP och röntgen (papper + mobil)",
  "List of medications and allergies": "Lista över mediciner och allergier",
  "Prescription medication for the trip": "Receptbelagd medicin för resan",
  "Lip balm (plenty)": "Läppbalsam (mycket)",
  "Catheter-tip syringes and a squeeze bottle": "Kateterspetssprutor och en klämflaska",
  "Protein shakes or meal replacement": "Proteinshakes eller måltidsersättning",
  "Cold packs or a cold face wrap": "Kylklampar eller kylmask för ansiktet",
  "Wedge or neck pillow to sleep upright": "Kil- eller nackkudde för att sova upprätt",
  "Button-up or zip tops (nothing over the head)": "Tröjor med knappar eller dragkedja (inget över huvudet)",
  "Small scissors for elastics, if your surgeon uses them": "Liten sax för gummiband, om din kirurg använder dem",
  "Phone charger and power bank": "Laddare och powerbank",
  "Card and some cash (EUR)": "Kort och lite kontanter (EUR)",
  "Questions for your surgeon": "Frågor till kirurgen",
  "What did the surgeon say?": "Vad sa kirurgen?",
  "Copy open questions for the consult": "Kopiera öppna frågor till besöket",
  "Copied": "Kopierat",
  "Total": "Totalt",
  "Paid so far": "Betalt hittills",
  "Reimbursed": "Ersatt",
  "Out of pocket": "Egen kostnad",
  "Paid": "Betald",
  "Insurance claim": "Försäkringsanspråk",
  "Not claimed": "Ej anmält",
  "To claim": "Att anmäla",
  "Submitted": "Inskickat",
  "Denied": "Avslaget",
  "Amount": "Belopp",
  "e.g. Surgery deposit": "t.ex. Handpenning operation",
  "Surgery & hospital": "Operation & sjukhus",
  "Orthodontics": "Ortodonti",
  "Travel": "Resor",
  "Accommodation": "Boende",
  "Medication & supplies": "Medicin & förbrukning",
  "Log the surgery, orthodontics, flights and hotel, and track what insurance pays back.": "Logga operation, ortodonti, flyg och hotell, och följ vad försäkringen betalar tillbaka.",
  "Insurance": "Försäkring",
  "Insurer": "Försäkringsbolag",
  "Company": "Bolag",
  "Policy / claim number": "Försäkrings-/skadenummer",
  "Number": "Nummer",
  "Claims phone": "Telefon skadeanmälan",
  "Call": "Ring",
  "Deductible": "Självrisk",
  "EUR → SEK rate": "Kurs EUR → SEK",
  "What's covered, deadlines, contacts": "Vad som täcks, deadlines, kontakter",
  "Stored on this phone only. Planned care in another EU country may be partly reimbursed by Försäkringskassan, sometimes only with prior approval. Check before you book.": "Sparas bara på den här telefonen. Planerad vård i ett annat EU-land kan delvis ersättas av Försäkringskassan, ibland bara med förhandstillstånd. Kolla innan du bokar.",
  "Leaving today": "Avresa idag",
  "Today": "Idag",
  "Some ups and downs are normal. If it keeps rising, or comes with fever, redness, pus, a bad taste or a change in your bite, call your surgical team.": "Lite upp och ner är normalt. Om det fortsätter öka, eller kommer med feber, rodnad, var, dålig smak eller ändrat bett, ring ditt kirurgteam.",
  "Photo date": "Fotodatum", "Add a photo for an earlier date": "Lägg till ett foto för ett tidigare datum", "Choose photo": "Välj foto",
  "Add at least two photos to compare. Add an old photo from before treatment to see the whole journey.": "Lägg till minst två foton för att jämföra. Lägg till ett gammalt foto från före behandlingen för att se hela resan.",
  "Check for updates": "Sök efter uppdateringar", "Checking for updates…": "Söker efter uppdateringar…", "You're up to date": "Du har senaste versionen", "Couldn't check. Are you online?": "Kunde inte kolla. Är du online?", "A new version is ready": "En ny version är klar", "Restart": "Starta om",
  "How far will each jaw move, and what bite is the target?": "Hur långt flyttas varje käke och vilket bett är målet?", "Is the upper jaw moved in one piece or in segments?": "Flyttas överkäken i ett stycke eller i segment?", "What fixation is used, and does it stay in permanently?": "Vilken fixation används och sitter den kvar permanent?", "Do I need a genioplasty or any other additional procedure?": "Behöver jag hakplastik eller något annat tillägg?", "What changes to my nose and face should I expect?": "Vilka förändringar av näsa och ansikte kan jag vänta mig?", "How long will I wear a splint and elastics?": "Hur länge ska jag ha splint och gummiband?", "What is the risk of nerve injury with the planned movements?": "Hur stor är risken för nervskada med planerade förflyttningar?", "Surgical archwires in place": "Kirurgiska bågar på plats", "Wire progression reviews": "Kontroller av bågarna", "Implant design approved (if planned)": "Implantatdesign godkänd (om planerat)", "Add your upper and lower face height and cheekbone width in the setup guide to see your facial ratio.": "Lägg in övre och nedre ansiktshöjd och kindbensbredd i installationsguiden för att se dina ansiktsproportioner.", "Surgical plan": "Operationsplan", "Plan": "Plan", "Measurements": "Mätvärden", "Expected result": "Förväntat resultat", "Braces log": "Tandställningslogg", "Weight buffer": "Viktbuffert", "Food today": "Mat idag", "Checklist": "Checklista", "Fluids & liquid calories": "Vätska & flytande kalorier", "Medication & rinses": "Medicin & sköljning", "What to expect": "Vad du kan vänta dig", "Build-up": "Uppbyggnad", "Extra food": "Extra mat", "Pace needed": "Takt som krävs", "Weight at surgery": "Vikt vid operation", "Lowest after surgery": "Lägst efter operation", "Compared with start": "Jämfört med start", "Loss on liquid diet": "Nedgång på flytande kost", "Waiting for measurements": "Väntar på mått", "Open plan": "Öppna planen", "Log a meal": "Logga måltid", "To do today": "Att göra idag", "Pain, swelling, sleep and mood": "Smärta, svullnad, sömn och humör", "Drink enough": "Drick tillräckligt", "Due now": "Dags nu", "Eat towards your target": "Ät mot ditt mål", "Weigh in": "Väg dig", "No weight logged yet": "Ingen vikt loggad än", "Go through your questions": "Gå igenom dina frågor", "Fluids": "Vätska", "Event": "Händelse", "Next up": "Härnäst", "of the way": "av vägen", "days to go": "dagar kvar", "day to go": "dag kvar", "after surgery": "efter operation", "See all": "Visa alla", "Everything is done.": "Allt är klart.", "How are you today?": "Hur mår du idag?", "Log fluids": "Logga vätska", "Add an event": "Lägg till händelse", "Add a note (optional)": "Lägg till en anteckning (valfritt)", "What did you have?": "Vad åt du?", "Save as a favourite": "Spara som favorit", "Take back 50 ml": "Ta bort 50 ml", "e.g. Orthodontist visit": "t.ex. besök hos tandreglerare", "Deleted": "Borttagen", "Cleared": "Rensat", "Checked off": "Avbockad", "Undo": "Ångra", "Next": "Nästa", "Daily targets": "Dagliga mål", "AI settings": "AI-inställningar", "Add your Gemini API key": "Lägg till din Gemini API-nyckel", "Suggestions": "Förslag", "Add a Gemini API key in AI settings to chat here": "Lägg till en Gemini API-nyckel i AI-inställningar för att chatta här", "The key is stored only on this device and sent only to Google's Gemini API.": "Nyckeln sparas bara på den här enheten och skickas bara till Googles Gemini API.", "Your measurements, plan and timeline are included with every question.": "Dina mått, din plan och tidslinje skickas med varje fråga.",
  "Backup & data": "Säkerhetskopia & data", "Backup and data": "Säkerhetskopia och data", "Copy, save or restore": "Kopiera, spara eller återställ",
  "Customize": "Anpassa", "Tabs and Overview cards": "Flikar och översiktskort", "Full screen": "Helskärm", "Exit full screen": "Avsluta helskärm",
  "Preview unfold": "Förhandsvisa utfällning", "Preview fold": "Förhandsvisa ihopfällning", "Gemini, with your data": "Gemini, med dina data",
  "Language: English": "Språk: engelska", "Tap for Svenska": "Tryck för svenska",

  // backup sheet
  "Everything is stored only on this device. Keep a copy somewhere safe.": "Allt sparas bara på den här enheten. Spara en kopia på ett säkert ställe.",
  "Export": "Exportera", "Copy backup": "Kopiera säkerhetskopia", "Paste it into Notes or a message": "Klistra in den i Anteckningar eller ett meddelande",
  "Save as file": "Spara som fil", "Restore": "Återställ", "Paste backup": "Klistra in säkerhetskopia", "Paste backup here": "Klistra in säkerhetskopian här",
  "Restore from pasted backup": "Återställ från inklistrad kopia", "Choose file": "Välj fil", "Reset to defaults": "Återställ till standard",
  "Tap again to erase everything": "Tryck igen för att radera allt", "Backup copied": "Säkerhetskopia kopierad", "Backup restored": "Säkerhetskopia återställd",
  "That isn't a valid backup": "Det där är ingen giltig säkerhetskopia", "Saving file…": "Sparar fil…", "Saving blocked here — use Copy": "Spara blockeras här – använd Kopiera",
  "Copy blocked by the browser": "Kopiering blockerades av webbläsaren", "Reset to defaults ": "Återställ till standard",

  // customize
  "Customize layout": "Anpassa layout", "Drag tabs in the bar. Hold a card, then drag. Tap − to hide.": "Dra flikarna i fältet. Håll på ett kort och dra. Tryck − för att dölja.",
  "Hidden:": "Dolda:", "Reset layout": "Återställ layout", "Wide": "Bred",

  // overview
  "Surgical window": "Operationsfönster", "Ortho & VSP": "Ortodonti & VSP", "Reserve": "Reserv", "Recovery": "Återhämtning",
  "Countdown": "Nedräkning", "VSP status": "VSP-status", "Awaiting VSP millimetres": "Väntar på VSP-millimeter", "VSP complete": "VSP klar",
  "Facial index (now)": "Ansiktsindex (nu)", "Blueprint": "Plan", "Weight vs. pre-op target": "Vikt mot preoperativt mål", "Weight vs. target": "Vikt mot mål",
  "kg to go · start": "kg kvar · start", "Today's macros": "Dagens makron", "Energy": "Energi", "Protein": "Protein",
  "Log Daily Mass Shake": "Logga daglig gainer-shake", "Next ortho milestone": "Nästa ortodontiska milstolpe", "Next milestone & checklist": "Nästa milstolpe & checklista",
  "No upcoming entry logged.": "Inga kommande händelser loggade.", "Pre-op checklist": "Checklista före op", "Phase 1": "Fas 1", "Phase 2": "Fas 2", "Phase 3": "Fas 3",

  // VSP tab
  "Baseline cephalometrics": "Kefalometriska utgångsvärden", "Vertical & Dental": "Vertikalt & dentalt", "Transverse & Lengths": "Transversellt & längder",
  "Soft Tissue & Display": "Mjukvävnad & exponering", "Nasion → ANS": "Nasion → ANS", "ANS → Menton": "ANS → Menton", "Deepbite": "Djupbett", "Overjet": "Overjet",
  "Upper intermolar width": "Övre intermolarbredd", "Lower intermolar width": "Nedre intermolarbredd",
  "Effective maxillary length": "Effektiv maxillär längd", "Effective mandibular length": "Effektiv mandibulär längd", "Upper lip length": "Överläppens längd",
  "Incisor show at rest": "Incisivexponering i vila", "Incisor show at smile": "Incisivexponering vid leende", "Chin–neck distance": "Avstånd haka–hals",
  "Bizygomatic width (soft)": "Bizygomatisk bredd (mjukvävnad)", "Planned surgical movements": "Planerade kirurgiska förflyttningar",
  "Segmental Le Fort I": "Segmenterad Le Fort I", "2/3-piece maxilla": "Maxilla i 2–3 delar", "Advancement": "Framflyttning",
  "Transverse expansion": "Transversell expansion", "Anterior downgraft / CWR": "Anterior nedflyttning / CWR", "BSSO": "BSSO",
  "Ramus vertical height": "Vertikal ramushöjd",
  "Jaw angle augmentation": "Förstärkning av käkvinkeln", "Vertical Sliding Genioplasty": "Vertikal glidande genioplastik", "Osseous chin": "Hakans skelett",
  "Vertical lengthening": "Vertikal förlängning", "Horizontal AP adjustment": "Horisontell AP-justering", "Chin is pronounced now": "Hakan är framträdande nu",
  "Custom PEEK Implants": "Specialtillverkade PEEK-implantat", "Infraorbital-malar": "Infraorbitalt–malart", "Anterior projection": "Anterior projektion",
  "Lateral feather-edge notes": "Anteckningar om lateral avfasning", "Clear VSP entries": "Rensa VSP-värden", "Live post-op projection": "Beräknat resultat efter op",
  "Lower face": "Nedre ansiktshöjd", "Total face": "Total ansiktshöjd", "Facial index": "Ansiktsindex", "Lower / total": "Nedre / total",
  "Upper molars": "Övre molarer", "ideal ≈ 55": "ideal ≈ 55", "How it's calculated": "Så räknas det",
  "Linear approximation: ANS–Me grows by anterior downgraft + genioplasty lengthening; Na–ANS held constant; index = Na–Me ÷": "Linjär uppskattning: ANS–Me ökar med anterior nedflyttning + genioplastikförlängning; Na–ANS hålls konstant; index = Na–Me ÷",
  "mm × 100. Ignores autorotation, soft-tissue ratios and any width change from the PEEK implants — your VSP values override this.": "mm × 100. Tar inte hänsyn till autorotation, mjukvävnadsproportioner eller breddförändring från PEEK-implantaten – dina VSP-värden gäller före detta.",
  "Orthodontic decompensation log": "Logg för ortodontisk dekompensation", "e.g. Gaps 1.0 mm, new wire": "t.ex. luckor 1,0 mm, ny båge", "Add entry": "Lägg till post",
  "Delete entry": "Ta bort post", "Surgeon VSP questions": "Frågor till kirurgen inför VSP", "Add a question": "Lägg till en fråga", "Add question": "Lägg till fråga",
  "Delete question": "Ta bort fråga", "Toggle answered": "Markera som besvarad",
  // default ortho log
  "Braces bonded": "Tandställning fastsatt", "Power chains engaged": "Powerchains påsatta",
  
  
  
  
  // default surgeon questions
  
  
  
  
  
  
  
  
  

  // pre-op
  "Weight trend → pre-op reserve": "Viktkurva → preoperativ reserv", "Weight trend toward target": "Viktkurva mot målet", "To target": "Kvar till mål",
  "Required pace": "Nödvändig takt", "Surplus ≈": "Överskott ≈", "at ~7,700 kcal/kg": "vid ~7 700 kcal/kg", "kg/wk": "kg/v", "kcal/d": "kcal/d",
  "target": "mål", "post-op floor": "lägsta vikt efter op", "surgery": "operation", "Log weight": "Logga vikt",
  "Post-op shock absorber": "Buffert för viktnedgång efter op", "Surgery entry weight": "Vikt vid operation", "Liquid-diet drop": "Nedgång på flytande kost",
  "Post-op floor": "Lägsta vikt efter op", "vs. start baseline": "mot startvikt", "If surgery were today": "Om operationen vore idag", "Adjust numbers": "Justera värden",
  "Drop": "Nedgång", "Nutrition & shake calculator": "Kost- & shakeräknare", "Mass Shake": "Gainer-shake",
  "150 g gainer · 75 g whey · 400 ml milk · banana": "150 g gainer · 75 g vassle · 400 ml mjölk · banan", "Meal": "Måltid", "g P": "g P",
  "Add meal": "Lägg till måltid", "Nothing logged today": "Inget loggat idag", "kcal target": "kcal-mål", "protein target (g)": "proteinmål (g)",
  "Logistics & hospital kit": "Logistik & sjukhusväska", "Add item": "Lägg till sak", "Delete item": "Ta bort sak",
  "Orthodontics": "Ortodonti", "Imaging & VSP": "Röntgen & VSP", "Medical": "Medicinskt", "Travel & Logistics": "Resa & logistik", "Post-Op Supplies": "Förnödenheter efter op",
  
  "Orthodontist sign-off: arches decompensated & coordinated": "Ortodontistens klartecken: bågar dekompenserade & samordnade",
  "Surgical hooks placed on archwires": "Kirurgiska krokar på bågarna", "Pre-op CBCT scan": "Preoperativ CBCT", "Intraoral / dental scans sent for VSP": "Intraorala skanningar skickade för VSP",
  "VSP session & millimetre sign-off": "VSP-möte & godkännande av millimeter", 
  "Splints & cutting guides confirmed": "Splintar & sågmallar bekräftade", "Pre-op bloodwork (CBC, coagulation, etc.)": "Blodprover före op (blodstatus, koagulation m.m.)",
  "Anaesthesia consult": "Narkosbedömning", "Medication & supplement list reviewed with surgeon": "Läkemedel & kosttillskott genomgångna med kirurgen",
  "Flights booked (incl. flexible return)": "Flyg bokat (inkl. flexibel hemresa)", "Accommodation near clinic for follow-ups": "Boende nära kliniken för återbesök",
  "Companion arranged for first week": "Sällskap ordnat första veckan", "Travel / medical insurance confirmed": "Rese-/sjukförsäkring bekräftad",
  "Syringe feeders (catheter-tip)": "Matningssprutor (kateterspets)", "Wedge pillow for elevated sleep": "Kilkudde för högt huvudläge",
  "Bromelain (if approved by surgeon)": "Bromelain (om kirurgen godkänner)", "Jaw bra / ice packs": "Käkbandage / kylpåsar",
  "Nasal decongestant spray + saline spray": "Avsvällande nässpray + koksaltspray", "Chlorhexidine rinse + soft/small toothbrush": "Klorhexidinsköljning + mjuk/liten tandborste",
  "Lip balm, blender, protein powder, straws/cups": "Läppbalsam, mixer, proteinpulver, sugrör/muggar",

  // post-op
  "Recovery protocol": "Återhämtningsprotokoll", "Days 1–3": "Dag 1–3", "Days 4–7": "Dag 4–7", "Weeks 2–3": "Vecka 2–3", "Weeks 4–6": "Vecka 4–6", "Weeks 6–12": "Vecka 6–12",
  "Peak Edema": "Maximal svullnad", "Discharge & Clear Liquids": "Utskrivning & klara vätskor", "No-Chew Soft Diet": "Mjuk kost utan tuggning",
  "Bone Consolidation": "Benläkning", "Functional Rehab": "Funktionell rehab", "Avoid / watch": "Undvik / håll koll", "Goals": "Mål",
  "Peaks at 48–72 h. Numb lips/chin and a blocked nose are normal.": "Når sin topp efter 48–72 h. Domningar i läppar/haka och täppt näsa är normalt.",
  "Plateaus, then slowly recedes. Bruising may move down the neck.": "Planar ut och går sedan långsamt tillbaka. Blåmärken kan vandra ner mot halsen.",
  "About half gone. Morning puffiness is common.": "Ungefär hälften borta. Svullnad på morgonen är vanligt.",
  "Most visible swelling gone; some firmness at jaw angles and cheeks.": "Det mesta av den synliga svullnaden borta; viss fasthet vid käkvinklar och kinder.",
  "Fine swelling settles for months; final shape at ~6–12 months.": "Fin svullnad lägger sig under månader; slutlig form efter ~6–12 månader.",
  "No nose blowing — sneeze mouth open": "Snyt dig inte – nys med öppen mun", "Head up 30–45°, also when sleeping": "Huvudet högt 30–45°, även när du sover",
  "Ice / jaw bra on schedule": "Kyla / käkbandage enligt schema", "Gentle rinses, no spitting or suction": "Skölj försiktigt, ingen spottning eller sugning",
  "Fever, one-sided swelling, heavy bleed or breathing trouble → call surgeon": "Feber, ensidig svullnad, kraftig blödning eller andningsbesvär → ring kirurgen",
  "Hit fluid target": "Nå vätskemålet", "Pain meds on schedule": "Smärtstillande enligt schema", "Short walks": "Korta promenader",
  "Still no nose blowing": "Fortfarande inget snytande", "Saline + decongestant as prescribed": "Koksalt + avsvällande enligt ordination",
  "Splint & elastics as instructed": "Splint & gummiband enligt instruktion", "Clean mouth after every intake": "Rengör munnen efter varje måltid",
  "Fluid target daily": "Vätskemål varje dag", "Calories from shakes, protein first": "Kalorier från shakes, protein först", "First follow-up": "Första återbesöket",
  "No chewing — blended / spoon-soft only": "Ingen tuggning – bara mixat / skedmjukt", "No lifting, bending or contact": "Inga lyft, framåtböjningar eller kontakt",
  "Sinus precautions until cleared": "Bihåleförsiktighet tills du fått klartecken", "Back to maintenance calories": "Tillbaka till underhållskalorier",
  "Daily walks": "Dagliga promenader", "Track weight vs. buffer": "Följ vikten mot bufferten", "Soft-chew only when allowed": "Mjuk tuggning först när det är tillåtet",
  "No face impact; no lifting until cleared": "Inga slag mot ansiktet; inga lyft förrän klartecken", "Ortho visit to resume finishing": "Ortodontibesök för att återuppta slutbehandlingen",
  "Widen mouth opening": "Öka gapförmågan", "Regain pre-op weight": "Återfå vikten från före op", "Light cardio if cleared": "Lätt kondition om klartecken",
  "Step up food texture": "Trappa upp matens konsistens", "Ease back into training once cleared": "Kom gradvis tillbaka till träning efter klartecken",
  "Report bite shifts or clicking": "Rapportera bettförändringar eller klickande", "Opening ≥ 35–40 mm": "Gapförmåga ≥ 35–40 mm", "Full training": "Full träning",
  "Imaging & bite review": "Röntgen & bettkontroll", "Your surgeon's discharge sheet wins over this.": "Kirurgens utskrivningsinstruktioner gäller före detta.",
  "Hydration & liquid calories": "Vätska & flytande kalorier", "Fluid": "Vätska", "targets": "mål", "protein g": "protein g",
  "Add liquid calories": "Lägg till flytande kalorier", "Reset today's intake": "Nollställ dagens intag", "Medication & rinse intervals": "Intervall för läkemedel & sköljning",
  "Chlorhexidine rinse": "Klorhexidinsköljning", "Pain management": "Smärtlindring", "Decongestant": "Avsvällande", "Saline spray": "Koksaltspray",
  "every": "var", "Not logged today": "Inte loggat idag", "Taken now": "Tagen nu", "Undo last": "Ångra senaste",
  "Set intervals to match your prescriptions.": "Ställ in intervallen efter dina ordinationer.",

  // calendar
  "Previous month": "Föregående månad", "Next month": "Nästa månad", "Previous year": "Föregående år", "Next year": "Nästa år",
  "Jan": "jan", "Feb": "feb", "Mar": "mar", "Apr": "apr", "May": "maj", "Jun": "jun", "Jul": "jul", "Aug": "aug", "Sep": "sep", "Oct": "okt", "Nov": "nov", "Dec": "dec",
  "Appointment": "Besök", "Ortho": "Ortodonti", "Training": "Träning", "Nutrition": "Kost", "Weigh-in": "Vägning", "Note": "Anteckning",
  "Swipe to change month · tap the month name to jump": "Svep för att byta månad · tryck på månadsnamnet för att hoppa",
  "Nothing logged this day": "Inget loggat den här dagen", "What did you do?": "Vad gjorde du?", "Note (optional)": "Anteckning (valfritt)",
  "Add to calendar": "Lägg till i kalendern", "Coming up": "Kommande", "Nothing upcoming": "Inget kommande", "Delete": "Ta bort",
  "Ortho log": "Ortodontilogg", "Weight log": "Viktlogg", "Countdown target": "Nedräkningens mål", "Surgical window opens": "Operationsfönstret öppnar",

  // research
  "Search studies": "Sök studier", "e.g. bimax relapse, BSSO nerve": "t.ex. bimax recidiv, BSSO nerv", "Best match": "Bäst matchning", "Newest": "Nyast",
  "Most cited": "Mest citerade", "Reviews": "Översikter", "Free full text": "Gratis fulltext", "Last 10 yrs": "Senaste 10 åren",
  "PubMed · ranked by best match": "PubMed · sorterat efter bästa träff", "Start with a topic": "Börja med ett ämne", "Searching…": "Söker…",
  "Relapse after bimax": "Recidiv efter bimax", "Le Fort I advancement": "Framflyttning med Le Fort I", "Segmental Le Fort": "Segmenterad Le Fort",
  "BSSO nerve injury": "Nervskada vid BSSO", "Genioplasty outcomes": "Resultat av genioplastik", "PEEK cheek implants": "PEEK-implantat i kinderna",
  "Swelling & bromelain": "Svullnad & bromelain", "Weight loss after surgery": "Viktnedgång efter operation", "Airway changes": "Förändringar av luftvägen",
  "VSP accuracy": "VSP:s precision", "Recovery & quality of life": "Återhämtning & livskvalitet", "Summary": "Sammanfattning", "Review": "Översikt",
  "cited": "citerad", "Show more": "Visa fler", "No results — try broader words": "Inga träffar – prova bredare sökord",
  "Tap ☆ on a study to save it here": "Tryck på ☆ på en studie för att spara den här", "Save study": "Spara studie", "Remove from saved": "Ta bort från sparade",
  "Couldn't reach the study database from here. It works in the installed app (GitHub version); the links below work everywhere.": "Kunde inte nå studiedatabasen härifrån. Den fungerar i den installerade appen (GitHub-versionen); länkarna nedan fungerar överallt.",
  "Search elsewhere": "Sök på andra ställen", "Uses what's in the search box.": "Använder det som står i sökrutan.", "Reading tips": "Lästips",
  "Reviews and meta-analyses summarise many studies — start there.": "Översikter och metaanalyser sammanfattar många studier – börja där.",
  "Check the year: fixation and VSP have changed a lot since 2015.": "Kolla årtalet: fixation och VSP har förändrats mycket sedan 2015.",
  "Small case series ≠ strong evidence.": "Små fallserier ≠ starkt vetenskapligt stöd.",
  "Take questions to your surgeon rather than changing your plan.": "Ta frågor till din kirurg i stället för att ändra din plan.",
  // study reader
  "Study": "Studie", "Study summary": "Studiesammanfattning", "Bottom line": "Slutsats", "Open study": "Öppna studien", "Ask AI about this study": "Fråga AI om studien",
  "No summary available for this study — open it to read more.": "Ingen sammanfattning finns för den här studien – öppna den för att läsa mer.",
  "Background": "Bakgrund", "Objective": "Syfte", "Objectives": "Syften", "Purpose": "Syfte", "Aim": "Syfte", "Aims": "Syften", "Introduction": "Inledning",
  "Methods": "Metod", "Method": "Metod", "Materials and methods": "Material och metod", "Results": "Resultat", "Conclusion": "Slutsats", "Conclusions": "Slutsatser",
  "Registration": "Registrering", "Trial registration": "Studieregistrering", "Clinical trial number": "Kliniskt prövningsnummer", "Funding": "Finansiering",

  // AI
  "History": "Historik", "New chat": "Ny chatt", "Delete chat": "Ta bort chatt", "No saved chats yet": "Inga sparade chattar ännu", "Thinking": "Tänkande",
  "Low": "Låg", "Medium": "Medel", "High": "Hög", "Gemini 4 Hydrogen": "Gemini 4 Hydrogen", "How can I help?": "Hur kan jag hjälpa till?",
  "Your measurements, plan and timeline are included with every question.": "Dina mätvärden, din plan och tidslinje skickas med varje fråga.",
  "Add a free API key to chat here — without one, questions are copied and Gemini opens.": "Lägg till en gratis API-nyckel för att chatta här – utan den kopieras frågan och Gemini öppnas.",
  "Find studies on relapse after bimax surgery": "Hitta studier om recidiv efter bimaxoperation", "Explain my planned surgery step by step": "Förklara min planerade operation steg för steg",
  "What should I ask my surgeon at the VSP meeting?": "Vad ska jag fråga kirurgen på VSP-mötet?", "What does research say about swelling and bromelain?": "Vad säger forskningen om svullnad och bromelain?",
  "Explain this study in plain words": "Förklara studien med enkla ord", "How does this apply to my surgery?": "Hur gäller det här min operation?", "How strong is this evidence?": "Hur starkt är det vetenskapliga stödet?",
  "Ask Gemini…": "Fråga Gemini…", "Gemini can make mistakes. Your surgeon's advice comes first.": "Gemini kan göra misstag. Kirurgens råd går alltid först.",
  "About:": "Om:", "About: ": "Om: ", "Reading the studies…": "Läser studierna…", "Connect Gemini (free API key)": "Anslut Gemini (gratis API-nyckel)",
  "Paste API key": "Klistra in API-nyckel", "Paste a new key to replace": "Klistra in en ny nyckel för att ersätta", "Remove key": "Ta bort nyckel",
  "1. Open": "1. Öppna", "and sign in.": "och logga in.", "2. Tap “Create API key” and copy it.": "2. Tryck på ”Create API key” och kopiera den.",
  "3. Paste it here — it stays on this device.": "3. Klistra in den här – den stannar på den här enheten.",
  "No API key yet, so your question (with your data) was copied and Gemini opened — paste it there. Add a key in ··· → AI settings to chat here.": "Ingen API-nyckel ännu, så din fråga (med dina data) kopierades och Gemini öppnades – klistra in den där. Lägg till en nyckel i Fråga AI för att chatta här.",
  "Gemini's free limit was hit — wait a minute, or try Low thinking.": "Geminis gratisgräns nåddes – vänta en minut eller prova Låg tänkande.",
  "Gemini 4 Hydrogen isn't available for this key yet.": "Gemini 4 Hydrogen är inte tillgänglig för den här nyckeln än.",
  "The claude.ai version isn't allowed to contact Google. Use My Bimax from your home screen (the GitHub version) for Gemini.": "Versionen på claude.ai får inte kontakta Google. Använd My Bimax från hemskärmen (GitHub-versionen) för Gemini.",
  "Here's what I found.": "Det här hittade jag.", "No answer came back — try rephrasing.": "Inget svar kom tillbaka – prova att formulera om.",
  "now": "nu", "reply": "svar", "replies": "svar", "· study": "· studie",

  // edit badges etc.
  "Move up": "Flytta upp", "Move down": "Flytta ner",
};

// Patterns for text that contains numbers or names
const SV_RX = [
  [/^(\d+) days? to surgery$/, "$1 dagar till operation"],
  [/^Day (\d+) after surgery$/, "Dag $1 efter operation"],
  [/^(\d+) days? ago$/, "för $1 dagar sedan"],
  [/^(\d+) open$/, "$1 kvar"],
  [/^(\d+) of (\d+) filled in$/, "$1 av $2 ifyllda"],
  [/^Take photo for (.+)$/, "Ta foto för $1"],
  [/^Retake for (.+)$/, "Ta om för $1"],
  [/^Added (\d+) photos? for (.+)\.$/, "Lade till $1 foto för $2."],
  [/^Swelling is (\d+) points higher than a few days ago\.$/, "Svullnaden är $1 poäng högre än för några dagar sedan."],
  [/^Pain is (\d+) points higher than a few days ago\.$/, "Smärtan är $1 poäng högre än för några dagar sedan."],
  [/^Day (\d+)$/, "Dag $1"],
  [/^(\d+)d pre-op$/, "$1 d före op"],
  [/^(\d+) photos?$/, "$1 foton"],
  [/^Leaving in (\d+)d$/, "Avresa om $1 d"],
  [/^(\d+) days apart$/, "$1 dagar emellan"],
  [/^(.+) waiting$/, "$1 väntar"],
  [/^Next up · (.+)$/, "Härnäst · $1"],
  [/^(\d+) days left$/, "$1 dagar kvar"],
  [/^now (.+)$/, "nu $1"],
  [/^lower (.+)$/, "nedre $1"],
  [/^([\d,\s]+) kcal left$/, "$1 kcal kvar"],
  [/^(\d+) g left$/, "$1 g kvar"],
  [/^([\d,\s]+) results for “(.+)”$/, "$1 träffar för ”$2”"],
  [/^(\d+) saved$/, "$1 sparade"],
  [/^Weight (.+) kg$/, "Vikt $1 kg"],
  [/^Next in (\d+)h (\d+)m$/, "Nästa om $1 h $2 min"],
  [/^Due (\d+) min ago$/, "Skulle tagits för $1 min sedan"],
  [/^Searching studies: “(.+)”$/, "Söker studier: ”$1”"],
  [/^API key ••••(.+)$/, "API-nyckel ••••$1"],
  [/^(\d+)\/(\d+) values entered$/, "$1/$2 värden ifyllda"],
  [/^(\d+) (min|h)$/, "$1 $2"],
  [/^Gemini refused the request: (.+)$/, "Gemini avvisade förfrågan: $1"],
  [/^Gemini error (\d+): (.+)$/, "Gemini-fel $1: $2"],
  [/^Couldn't reach Gemini \((.+)\)\. Check your connection and try again\.$/, "Kunde inte nå Gemini ($1). Kontrollera anslutningen och försök igen."],
];

SV["H"] = "T"; // countdown: hours → timmar
SV_RX.push([/^Hide (.+)$/, (m, a) => "Dölj " + (SV[a] || a)]);
SV_RX.push([/^Double jaw \(bimax\) \+ (.+)$/, (m, a) => "Dubbelkäke (bimax) + " + a.replace("chin", "haka").replace("implants", "implantat")]);
SV_RX.push([/^(\d+) entered$/, (m, a) => a + " ifyllda"]);
SV_RX.push([/^Gemini key (.+)$/, (m, a) => "Gemini-nyckel " + a]);
let CUR_LANG = "en";
// While sliding on the rail, tiles grow only as far as the screen allows: the rail's top has to stay
// below the iPhone's status column (time, battery, music) at the top right, about 190 px.
// The Duo's status column (music island + time + signal) reaches ~215 px down the right edge while
// music plays; nothing on the right rail may sit above this line.
const STATUS_SAFE = 250;
const railTileH = () => { const n = Math.max(1, document.querySelectorAll("nav.rail [data-tab]").length); return Math.max(50, Math.min(68, Math.floor((window.innerHeight - 24 - STATUS_SAFE - 12 - (n - 1) * 2) / n))); };
// Bridge from the Windows desktop app (Electron preload); undefined in browsers and on the phone
const DESK = typeof window !== "undefined" ? window.bimaxDesktop : undefined;
let HAPTIC_EL = null;
const haptic = (ms = 6) => {
  try { if (navigator.vibrate && navigator.vibrate(ms)) return; } catch {}
  try {
    if (!HAPTIC_EL) {
      const l = document.createElement("label"), i = document.createElement("input");
      i.type = "checkbox"; i.setAttribute("switch", ""); i.tabIndex = -1; i.setAttribute("aria-hidden", "true");
      l.appendChild(i); l.setAttribute("aria-hidden", "true");
      l.style.cssText = "position:fixed;left:-9999px;top:0;width:1px;height:1px;opacity:0;pointer-events:none";
      document.body.appendChild(l); HAPTIC_EL = l;
    }
    HAPTIC_EL.click();
  } catch {}
};
const LOC = () => (CUR_LANG === "sv" ? "sv-SE" : "en-GB");
const trSV = (t) => {
  const k = (t || "").trim();
  if (!k) return null;
  if (Object.prototype.hasOwnProperty.call(SV, k)) return t.replace(k, SV[k]);
  for (const [rx, rep] of SV_RX) if (rx.test(k)) return t.replace(k, k.replace(rx, rep));
  return null;
};

const SKULL = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEUAAABgCAYAAABL7L+sAAAvgklEQVR42s19eVQc15X3r6p63+hm62Zp9h0hIxCW0IbkRbJlWZstWbE9ju1kbCdxfCaJk/kSj40Yx6MkJ55MvGVGYyW2bH8TG8uSZdlStKEVSQgBAQkEtKAFNA00vUHvXVXv+yNUfYBAi5eZqXP6AN3Vr967766/e++Dwjdwbdq0iamtreUBELlcjrVr1xadOXPm3lAotJIQkieTyZJpmpYpFArQNA2O48BxHMLhMABwLMvaWZa9KpFILqnV6jOlpaUX9uzZc4lhGJ7neQCgADAAOADk654/9Q2MRwPg5HI5brvttvusVuv3FArFisLCQtXChQtRVFQEs9kMg8EAtVoNmqbR3NyMcDiM/Px8uN1ujIyMoL+/HxaLBR0dHejv7494vd5LAP5SWFi469y5c42hUEh4pkCc/5UXAwASiQT33HPPEoPB8Jc5c+aQ6upq0tbWRggh3MSLJ9Ouzs5OcuzYsclv8RP3soQQzmq1kg8//JB897vfJXl5eSQ+Pv5MSUnJ44QQxWTu/F9DierqalrguJdfftmcnJy8PTMzk3/ppZfI0NCQsDCeEEJYlhVfHMcRlmUJz/Okp6eH7N27l0SjUfFz4fdpRIparVby6quvkoqKChIfH99RXl7+bUIIPTEdemI+//PcoVQqUVJS8lRiYuLwo48+Strb2/kJYogE4PlrGIRwHEcIIcThcJA9e/YQn8/3NwpMupfnecJx3HQicWNjY+wbb7xB5s2bRxISEs6sWrXqLolEMnle/+3EoQAwFEXhmWeeyU9KSjo0f/58snfvXkIIiQrEEBY3E0Emvx8IBMinn35KnE4n4Xl+1vuF70wmjsvlYl988UWSlJREMjIyPt6yZcs8qVQ6mTjUfxt3yGQylJaWficpKcn7ve99jwwPD7OEEJ7jOJEDpi9+NqKwLEv27dtHbDbbrPdPf4/neRKNRkXi7Nu3j1+7di0xm83RlJSUP/zkJz9JZxhmypy/qUsCAHV1dfqMjIz/W1xcTN59910yWVS+7PWXv/yFWCyW6xJxpkvQTYQQMj4+zh47dow88sgjJDk52WM2m1/evXu3XtA33wTXSADggQcemG8ymTrWr19PLl26xP5tDfwtLWQmDjh+/Djp6Oi4ZaJM108TSpn9/PPPyQMPPEDi4+N75s2bt2WSSFFfm+/BMAzKy8sfTk1N9b344oskGAxeozu+ClHOnTtHWlpavjRRJusblmVJR0cHb7Vao++99x4pLCwkWVlZOwghMgAghFBfmSAymQyFhYU1eXl5grhw03Zn1kneaIHC5y0tLaS5ufmmiXKjeyKRCHE6naSzs5M7fvx4dPHixcRsNu8nhCgn1jUrYegbEISSyWS82Wx+W6VSvfTmm29yjz32GCGE0IQQ0PT1rR5FUaComZ9NyFTvXKlUIhqN3tS9wtjXu6RSKWJjY+H1eunx8XFJTU1NNCUl5Z6srKz/muCUWXUMfT2TK5PJ+NTU1LcNBsN3Xn311ehdd93F8DxPEUJmnJQw+emLuN6ihM9Ylp2VyBRFzTg2IWTGsYXPeJ7H/PnzQVEUQqGQ9Pnnn48qlcp1JSUlL9M0zW3atIm+FaIwNE2zubm52xQKxXdeeOGFaFVVlVQgxvUmP9MuXm9Xhc+CwSCUSuUN75s81vU4UfiMoiiUlZUhEonAYDBInnnmGdbr9f589erVlbW1tdxM4QE9U4QLgK2srNzscrn+z+OPP87efffdkptl21tWWpOIYjAYvvaxCSEwmUyQy+UYGRmhSktLqfvuu49qbGx8ixAiqa2tJdPFiJ4ex9TW1vJPPvlkut1u375582b+nnvuodVq9awicyPRme3eyazPsiwikQhiY2Nv6v4bjT2TmFVWViItLQ0ul4vZuHEjl5OTU1pQUPAYAH66czeFKDU1NZREIiEHDx787Z133hlz//3388nJyfSt7Pj1dM1sbO/z+SCTySCXyzET8SeLws2MPdNPg8GA2267DeFwGFKplHr00UeJz+d7saWlRT0BPVDXEGVCbLjy8vLlJpPpwTvvvJNTKBQSYfcmT+hmduxWrrGxMVF0rqc4b+a92TaM53kolUro9Xr09/fTFRUV/NKlSzPuv//+RymKIlVVVcw1RKmtrSUSiQRDQ0M/X7FiBXw+H8xm8xTNf6ticrOLCoVCiImJue4zrqdQb2YuAqctWrQITqcTXq8XmzdvJjRN/4Dneeb48ePcFKJMYBB8cXFxcWpq6p25ublEIpEwKSkps2r8W1G4s90vvBeNRqFWq6+590bPoChKgDBvWulqNBosWbIE58+fZ6RSKZk3b15JcnLynQCIYInoCV1CUxSFkZGRLRUVFYxer+eSk5PBMMzXLiqzTVihUNySdRPm5XK54HQ6b4p7aZoWfReJRIL29naybt068Dz/Y4lEgglLJHp1HM/zjE6n2zhnzhwwDEN/U/pjJk6RyWSYBBDd0ndjYmJgsVhu+dlr165Fc3Mzs3TpUj4vL2/lnDlzFgHgN23axNATXh3Jy8srT0tLK/T5fGRsbIyWSqWYyZWfSb/cyPTeSKfwPH/dsWb7LiEEKpUKwWAQ4XD4uvpl+vuDg4OIRqPQ6/X8Y489RvX39z/FMAxqa2spura2lqIoCj6fb21BQQHF8zyXkpKCxMREUWtPHlR4sGA6I5GIGLNMJ4CgH67n4xBCoNfrYbFYEI1GbxjnzDSP9PR01NXVgeO4WQkxnWBSqRQlJSVoaGhgHnroIZjN5vs2btwYC4ClJ0SHksvlq4uLiyGTyaiMjAxcvHgRPp8PNE1fsyjhd57n4fP5ZvUNblYEhA0Qxroe10weW5hbVlYWkpKSMDY2NuX711PuoVAI6enpsNvtFCGEW7VqVfynn366nKIo0ABIVlZWSWZm5m1ms5nIZDImNzcXCxcuxP79++H1emecqMAlvb29NxUt3+iSy+WQyWRfKpQghCASidxQDIWx3W43KIpCQkICVCoVent7yerVq4nBYHiApmnQFEWBZdmNS5cupSmK4pKTkwEAaWlpuOOOO3Do0CG4XK4Z5ZLjOKhUqhnF7FbcfIHrJqFjUy5hsTO9hOfabDZIpdIpYjXbWH19fcjOzkYwGAQADA8PM9nZ2VR2dvYdpaWlMTTP85KYmJj18+fPh06noysqKsQFx8XFwWg0QiaTTfEfhAd2dnYiLS3tK/ktwk+WZWcdg6bpKf7R5JdEIgFFUcjIyMB//ud/IhQKiaZ3Ns82OzsbCoVCJLbf76eGhoZIYWGh8fLlyxV0Xl7enPj4+GKKolBZWUlPBnsIIRgfH58VH2EYBlar9RoFeLPu+OR75XL5jGLKcRy8Xi+GhoYwODgIq9UKq9WKgYEBDA4OYmRkBA6HA4WFhUhMTERNTQ2i0SgEJH+6tWQYBhqNBuPj42BZFuFwGBKJBMFgkM/Ly6MUCsUSSSAQWL1s2TJJfHw8R1EUEwqFIJPJ4PP5YDAYUFJSgvPnz+OOO+4Az/OicgOASCSCixcvori4+Ev5KZMVuFQqndH8syyLYDCIUCgElmXh8Xjg8XjEzRI4hqZpZGRkoKmpCS+99BJ+9KMfISYmRgwyBffi6tWroGkaDocDSqUSWq0WPM+DZVnk5eVBrVbfRut0urvLy8sRDocpQggUCgV8Ph+CwSDGx8dhNptFmy5MmmEY8DyPiooKxMfH4+TJk7Oy7M3ELRMsjGg0eo3JDwQCCIfDCIfDCIVCkMvlkMvlkEgkkMlkkEqlogg5nU5s2rQJIyMj2Lt3L06dOgWr1TqFAy9duoSxsTF4PB4Eg0EEg0EwDINQKERnZmYiLi6ukI6Njc3JzMwEAIrnefHhANDe3g6e5yGTyeD3+6/ZYZ/Ph8HBQcTFxX0pz3fyTisUCggOo/C+3W5HY2MjWltb0dHRAYvFgp6eHng8nmsUNiEEHMfB5/MhISEBDocDhBA0NDSgs7MTDMNgaGgIV65cEYmtUqlETopGo9BqtYiJiYmnNRpNYl5eHjiOoyQSCeLj46HX66HX6zE4OIienh7wPD9FzwiT/vTTT1FSUoKioiLxPZ7nZzSNM1kOIaDr6OjA6OgoPB6PKApjY2M4f/48AoEAhGoGiURyjYgJXKjX65GamgqtVgudTofh4WFIJBIoFApcunQJQ0NDMJlM0Gg0aGpqglQqBcdxIpdFo1GK4zjExsbqJBqNRuZwODAwMICzZ8+KVDaZTCgoKEBnZyeuXr0qxiaTXf/R0VE89NBDoq6ZSVSi0aj44OmX0+lEU1MTvF4vGIbBwMAAkpKSYDQa0d/fD47jruEe4RlCsBqJRMQFyuVymM1mKBQKvPLKKwgEAqKFamlpwfz586FSqZCWloa2tjbwPI/MzMwpPo5Op5NKwuEwazQaJY8++iguXbqEF198EU899RRCoRAGBwfBcRw8Hg9UKtUUi0BRFLxer0gsl8sFl8uFSCQCmqYRExODuLg40DQNp9OJUCiE8fFxSCQSMAwDp9MJu90OQgiUSqW4cJvNhoGBATAMA6lUCp7nwTAMotGouHC5XA6DwQCDwQCpVCroBEQiETidTpjNZmg0GtEosCwLQgj27dsHt9uNOXPmwG63Izc3FxzHiRstWC2Jz+ezXb16NT0nJ4eUlJRQK1euhMViwe23347h4WEEAgFRr7AsKxLBbrfjwoULePnll9HZ2SmyvkajgcFgAMMwMBgMSElJwW233YZIJCI6gRzHgaZpURwmK+jJDpwwWb/fD5VKhZSUFDgcDly9ehV9fX1ToA2DwYDU1FSYzWbEx8ejqKgIfr8fS5YsQUNDA8LhMIxGIzo6OnDs2DEQQkTLo1Kp4HA4EI1G/6bE/X7/BavVmm40GnmtVstUVVXh448/xieffIK8vDy43W5xJyUSCTweD3bs2IHdu3cjEongwoULsNvt4DhO3BGKoiCTyRAfHw+LxYLm5mYkJycjOTlZhARnA6On+xWRSAS5ubkwGAx444030NXVBa/XO8UXcTqdouuempqKZcuWiR6u0WjEnXfeidOnTyMajSI3NxdXrlxBYmIidDod7HY7BgcH0dzcTFQqFcUwzDjj9/u5BQsWbGZZFhaLhcrLy8OKFSsQDofh8/lw8eJFFBYWoqSkBH/6059QU1ODlJQUhEIhXLlyBR6PByMjIxgbG0MgEEAgEIDf74fX68XAwADsdruIl7AsC71eLwJK10PneJ6HRqMBRVG4ePEi3nzzTezatQt2ux2jo6Nwu90YHR2Fy+VCNBoVxcjlcqGhoQG9vb3o7OxEf38/Fi9ejIKCArhcLgwPD6OrqwsZGRmwWq3gOA6tra0oKChAfn4+VVdX18+Ew+GhgoKCx5csWaLt7u4mOTk5lEKhQEpKCux2O+rq6vD000/jF7/4BTo7O/Gzn/0MJ06cwOHDhxGNRqdMaPpLJpOBEIL+/n60tbXh3LlzuHTpEjIzM5GYmCiKkSD30/0ciUSC7du3IxAI4PTp05DJZFAoFKIlkkqlotMncJhEIhFNbTAYxPHjx3H48GGsXr0ahYWF8Hg8+Pzzz1FaWgqDwQCj0YisrCzExcURiqKohoaGyzQAd29v72GO46DVarn29na0trais7MT77//PhYuXIiamhpotVr80z/9E5566im89957osIUzPD1gjWVSoWYmBgYDAbY7Xbs2LEDPp8PDMOAZVkoFAqYTCYkJiZCrVZDKpVCp9OhtbUVo6OjokMplJdOf8Z0kRNKUBmGgclkQmdnJ+6//350dXVhxYoVyMzMBMMwSEhIEJ1SiqJINBpFIBDooQFQnZ2dnzU2NkKhUFB2ux02mw3nz58HRVGirnjyySdRVVWFwcFBGI3GWb3X2SJTYRytVgubzYaWlhYRLkhLS0MoFEJSUhIoikJTUxOsVitGRkbAcRxOnTo1hRtuxTmMRqOIiYmB1WrFgw8+CLfbjWeeeQZHjhwRuUww/V6vF4ODgw00ANLa2lrf29sbYhiGoSiKKBQKdHR0QKlU4ujRo3juueewadMmRCIRaDSaWasDbpZAgp4Ih8PgeR7j4+MoKioSvU6WZREKhUAIweXLlzE0NCR6nl/mEnRZX18fvvvd76KsrAwZGRn47W9/C7VaLRgRxuPxkO7u7mZ6wumy+Xw+q0BgnucxPDyMv/71r1i9ejU++eQTXLp0CTqdDizLfiWwmhACqVQKm80Gh8OBzMxMVFRUIDY2FrGxsVi2bBkWLFgAnU6HoaEhEa/5qgB6NBpFbGwsjhw5goMHD6KmpgYajQbbt2+HVqslFEXBZrON+ny+yzTHcTQAnqZpx4SiIn6/H319fSLbv/vuu6L8fV0XIUS0IJPFSwgpdDodAoGAqBu+jsS+AB18/PHHAIAdO3agp6cHHR0dvFQqxdWrVzsBjIqBhEKh4ATt7XK5MDIyAq1Wiz/+8Y/weDyYVGn4tUxOJpMhMTER58+fh9/vh0wmQzQahUajgV6vx9WrV7F48WLodDq4XC5RwX6Vi+d5yOVytLa2wuFwQKVS4cEHH8SJEyfIhJN4FBO1bDwAWi6XG3meh0QioQYHByGRSDAyMoKBgQGoVKpbUqw3Qt04jkNCQgJomoZMJoPb7RbRNZ1Oh1AoBIfDgZUrV+Lee+9FZWUlFi1aBIPBcF2E7qaqGSUSjI6OorW1FYQQzJs3D0NDQ9RE5N0AAJKJxaqlUmmcQJSBgQGYTCYMDw9Dp9OJKPnXxSUMwyAnJwfhcFg0wRPPhlQqRTgchkajwZUrV/DjH/8YbW1t6OzsFJ21r7opLMuKgHxCQgJCoRDjdDoJy7IDkxPscqVSKRdc9KGhIaSnp0MqlaKwsBA3qk252YumaUQiERiNRpSXl8NqtSIvL0+MfyQSCXieRyAQgE6nQ1dXF1paWhCJRMAwDGJjY79yKpfjOOh0OkgkEiEqJgzDIBgM8h6PxzeZKISmaTKBK2BoaAgVFRWQSCTIzc2FyWRCJBL5SoQRxtZqtaiqqhKtSnl5OZqbmyGRSMTItqCgAHq9HjqdDufPn0dxcTG8Xi/MZjPUavWXFmVhU3JycsS4SggvOI5DMBikJhOFi0ajHMMw8Pl8GB0dxaJFi2A2m2G325GSkvKViCJgLVKpFKWlpbj33nvR1NSEDRs2QKVSob29HS0tLaAoCocOHUJbWxuWLl0qEuLUqVPYvHkz7HY7QqHQV1L6NE3jrrvuQigUEh02IZ8dCoX+RpSJ8skxv98/oFKp0N3dTQSZX7x4MaxWK3Q63aw5mdm4gqZp0DQtYh1jY2NYuHAhvv3tb8NqtWLDhg2YO3cuXn75Zfz617/Gli1bsG/fPjz55JP4+7//exw7dgx33HEHAoEA+vr6UF9fj8cee0wMOG+VMFKpFMPDw3jwwQeRmZkppm16e3sRExMDmUwWcTgcQQCgt27dygDgvV7vGblcji+++IJftWoVaJrG0qVLodVqkZGRgYSEBITD4RknI8QgAkdwHCeCSj6fD6mpqfjxj3+M73//+xgcHMSKFSswb948vPHGG3jllVfAMAxUKhWam5uFKkb86le/QmpqKiorKzF37lwEAgFcvnwZb7/9NgoLC+H1enEztbwCd7hcLixZsgRr1qxBY2MjFi9eDIqisH//fhIXF4doNDpms9mcFEWBbm9vJxMY5x8/++yz4NWrV5kf/ehHhBCCkpISZGdnIzc3F0888QSUSqWIfk9OjMnlcmg0GvEztVqNvLw8LFmyBFu3bsXOnTtRWVmJlpYWLFy4EAUFBWhra8O2bdtgMpkgZBGSk5PBcRyUSiWsVivOnDmD8vJylJSU4KGHHkJycjIOHz6MJUuWYMWKFdBoNOJGzVQnJ3CqUJOyePFifPHFF9iwYQMSExPR19eH999/nygUCsjl8loAwQ8//JBh2tvbAQCHDx92bdiw4e9/+MMf6u6//35CCKFYlkV2djb+8Ic/4De/+Q2MRiOam5vFIhmBBVmWxZIlSzBv3jykpqYiPz8fK1asQGlpqQhASyQSbNiwAVlZWQCADz/8EI2NjSCEIBwOIzs7G3fffTd27doFhUIhlpCuXr1aFN/S0lKUlpbCZrNhaGgIGzZsgM1mg9VqFVOmQkjAsiz8fj/Gx8dhNBqRm5sLo9GIn/3sZ0hPT8fo6Ci2bNmC9PR0cvnyZbqxsXH/8PDwMUIILamqqmKOHz/Ozp0797HMzMyUZ599liOEMKOjo1CpVMjNzcXmzZvx9NNP449//CMqKyvx+uuv48iRIxgYGEAwGMTdd9+NlJQUWCwWFBYWYuHChXA4HGAYBmvWrEFiYuKUQr9QKITe3l4wDCOG+VqtFnPmzIFarRbhhKamJhECFcICjUaDH/zgB1i8eDH27NmDoqIiaDQaDA8Pi54vTdOIjY1FYWEhKisrUVlZibKyMsjlcni9Xrzzzjv43e9+h+LiYnz/+99nnE4n2bZtW3VpaelntbW1FyTHjx8nEokEAwMDq5977jnExMQQAZPt6OiAwWDAqlWr4HQ68fjjj+MXv/gFfve736GnpwfNzc1wuVwCSCOCzQCQlJQkAslarRYGg0GMY9xut6iAhe8MDAxgdHRUDOVlMhkcDgf6+/uRmZkppjhtNhui0SiKi4tRWloqiovf74fb7QbHcdBoNNBoNGhpaUF9fT06Ozuxe/duXL58GQ6HAwqFAps3b0ZVVRXS09OxZMkSUltbS+3fv98g9vBMhNdymUzGA6A4joNer0d+fj46OjowMDCA5cuXg2EYPP/888jNzUVBQQESExNFgPjKlStwu90YGhoSzV1sbCzKyspETHZy4Z9erxd3VbAM77//PiKRiBgHxcTEwG63IzMzE3K5XBynvb0du3fvhtFoRE5ODkwmE2iahlarxfj4OM6dO4e9e/eipaUFRqMRcXFx0Ol0WLJkCdLT02EwGETO1Gq1fGNjI33q1CnbD3/4w7M1NTUUVVVVJTl+/DhbXl7+TDAY/MNnn30WzcrKkk5H7q1WK6LRKMLhMNrb22G320UcVa1WQ6lUIjY2FqmpqUhOTkZaWto1dWyTM4s7d+5ETU0NlEql6IzJ5XKxTItlWRgMBrz66qtYtWqVyGUAEA6HYbfb4XA40NnZiZ6eHigUChBCEAgEEBcXh+XLl8NoNGJ4eBhjY2MQsp9+vx/x8fEoKyuDSqVCKBTi77vvPtpisTzY39+/68EHH2QElU0TQkhWVtZbRqPxmYMHD/JarZYWEHPB7AnlV4JSEyqCxsfHxYXp9XrI5fIp+aHJoLRA7M8//xyPP/74FA91esIrHA7j7bffxpo1a0SiTL7H4/Hgs88+w+rVqxEXF3dNwXJzczNGR0fFsbVaLfLy8pCeni6EFtyjjz7KnDhx4tXh4eHnWZZlAHDCVhKKoiilUvm9aDSavGbNmrU7duzgcnJyGGEhguy73W5EIhFotVq0tbWJCezJ1+23346MjAwx8p28YLfbDa1Wi/z8/Gsgxsl/C9jv5LyPMIYgdmfPnsWKFStEghBCMDo6CqvVCrfbjUAgAJlMhpiYGJjNZpjNZpF7Q6EQnnjiCfr8+fOYM2fO/7XZbNSmTZtQW1v7/2Of6upqBINB/Ou//ut3tVqt95577qH/4R/+gVitVjHtOTY2hvb2drjdbpw4cQI2mw1qtRoqlQoqlQoajUaEHCZXPk6OVUKhENra2vDiiy/elCcqeLDTa90EPyQhIUGoRoLD4UAoFIJSqUR2djbmz5+PqqoqLFu2DJmZmeIYNpsN9957L1m4cCH18MMPk6NHj/IURZGioiIyRdHW1NQQQghFUZT30KFDrsHBwZh33nmHX758OfXII4/glVdeEbX82NgYhDqW6SVaNE1DLpeL6c6BgQHo9XpotVrR3X799dexf/9+6PV6kWACBwgiIjh0TqcTkUjkmioFISsoQA0dHR2YO3cu5HI5kpKSpugzQYwZhsGxY8dQXV2NZ555Bt/61rfwyCOPuKPR6FWKolBTU0Ou6eJgGIYAYAcGBiL5+fl44YUX8G//9m+or6/HQw89BJ1Oh/T0dASDQSgUihnRMMEjFZTi9DhFpVJhaGhILDufXAmt0+lEvCUYDCIxMREajUbMY09Op0z+bkdHBzIzM8VUiuD/TFoXKIrC66+/jp/+9Kd46aWX8K1vfYv3eDzo6+u7DMDN8zwlnLBBT1sQBYCwLBtSq9UYHh5GXFwc6urqQFEUNm7cCJVKBZlMhrGxMajVashkMhGhj0ajMJlMyM7OFscMBoOQy+Wik6bT6ZCVlQWXyyUmzEZHR1FeXo5/+Zd/gdPpFH2NiooKmEwmxMbGTinimWytBgcHEYlEYDabRc4VuMLtdsNiseCTTz7Bli1b8Oc//xm//OUvYTKZAIC0tLSgt7f36AT3MTP1+5CJ4JDYbLYLeXl5RK/X8zabDc3Nzfjzn/8Ms9mMZcuW4bXXXsMLL7yAV199FcPDw1CpVGBZFkqlEmVlZSJnCM4ZwzBiYwEhBD/96U+xePFieL1e2O12VFRU4LXXXsP69evxgx/8ABKJBFVVVVi6dCkWLlwo1t4JnChkFJKSktDZ2YmkpKQp9b4WiwWbN2/GsmXLUFVVhV27dmH58uW45557hNiMAKDee+891uFwvEcIQXV1NT/rYTAAsHz58nUjIyPE5/NFT548yR8+fJjY7XYSjUbJfffdR3bt2kVWr15NlEolyc3NJX/605/IZ599RqxW65TG6f7+ftLV1UUIISQUCk1pneU4jpw8eZLs3buXjI6OTmmf7evrE1v8hcvlcpFoNEq8Xi8ZGRkRx9y9e7c4NiGEOJ1OMn/+fKJWq0lKSgpJTk4mu3fvJu+99x75zW9+Q86cOUMIIeEDBw6Q1NTUtybcjeviENQEvqL693//98mz4oeGhgjHceTnP/852blzJ9m+fTtJSUkhCQkJZNGiReTQoUMkHA4Tn88nLvz06dPE6/WScDg8pYd5ej+z2+0mPT09ZHR0lDQ1Nc3YexwIBMj4+DhhWZZcvHhRbMzu6Oggra2tpK+vj0QiEbJ9+3aiVCpJfn4+iY+PJ3feeSc5cuQI2bZtG9m1axchhLB1dXWkuLj4Ynl5ecxMrbjTwQiyefNmGkBgz549//jRRx9d3bNnj+vChQuU0WgERVEoLCzE0NAQUlNTodPpIGQTLRYLZDIZrl69KjYZCQCV3+8XHUCfzycqaI7jxBzPwMAA3nvvPYRCITEPJECGgrIUi2okEthsNjAMg9zcXGg0Guzbtw/RaBSnTp0So2yVSoWHH34Yfr8fcXFxKCoq4n/5y18yTzzxxO74+Pi7mpqavMK6r9ttWltbywGgDhw48P5DDz1UvGHDhvwNGzY8sW/fPkJRFMnKyoLP54NGo0FCQoKYwOru7hbhBKvVivPnzyMrK0t0sQV94PF4RHMpBIY0TaOsrAx9fX1ITU2dgoMIRX9COgQATCYTBgcHRWKpVCr4fD6oVCr09fVBJpMhEAhgy5YtKCwsxNWrV1FcXMzv37+frqmpeWlgYGDjiRMnhiakgr/ZvmRSXV1N0zTtZxhmtL+//50333zzi1AoRBUVFXFCQW5qaipYloVMJkNXV5f45a6uLgwPD6OgoEB05ATIYHJs09/fLypftVoNo9EIjUYzpapgenEzz/OIiYkBy7IYGxsT75szZ47IfcFgEPPnz8eWLVvgdrvh8XiIXq+nz549O6bT6X7PsixFCGFmO+RqViyvpqaG53meKi0tlVZXV9P19fUfHDlyBAaDATExMejv70dFRYWIvPX394uFwF1dXWItm9CZLjhnQjkqTdMIh8OiP0EIQUZGBtRq9ZQSc6FsTPBPaJrG0NAQFAqFCHLFx8dj3rx5YnlZNBrF+vXrkZqaiq6uLqSlpZHY2Fh4PB6nVquNUBRFZuKQmznrABMdHvw///M/82NjY5Zz584BAL169Wq0t7ejpKQEJSUlGB8fh8PhgNPpREFBAdauXYs5c+ZALpeLwaNANKHa0ev1isXBk5seBRxHqDqKiYkRCaNQKPCTn/wETzzxBHbu3ImdO3fikUcewfHjx0VYc2RkBEajEStWrEBbWxtYlkVKSgoGBgbgcrkCt99+e/RGeaMbQuLt7e0URVFEJpOpMzIyvrdu3TqGoiii1+spt9uN22+/Hd3d3VAoFCgrK0MoFILf78eOHTtw7NgxnDhxAmfOnIFUKoXJZEIwGMTu3bvB8zzmzJmDAwcOoKGhQaxu2rp1K5qbm7Fs2TI0Njbi1KlT6OvrQ1lZGaqrq6HX6/HSSy/hv/7rv6DX67F69WocPXoUAwMD+Pzzz7Fnzx48++yzWL58Oc6cOSMUAvFut5s+ePBgb11d3X9OWBvypYkyKS5hzGbzM+vWrVMMDg6CYRiqsLAQKpUKlZWVIipmNBoxODiIkpIS+Hw+PPfcc8jJycHy5csxNjaGQ4cOYdOmTSgoKMBHH32EYDCIkpISGAwG/P73vwfDMNi6dStaW1uRmJiIgwcP4u/+7u9w+fJl9PX1Ye3atejo6MCyZcuwfPlyDA0NISUlBS0tLfjggw+gUqmwfft2WCwWSCQSyOVyRKNRotfr6VOnTvX39fXtuNHBMvQtdHbyhBAidG91d3fDZDLBbDajvLwcLMvi3nvvRX5+PpKTk5GTk4Mnn3xS7NhqaGhAQkICCgsLRZyDoigkJSXBYrGgvb0d4XAYFRUVOHnyJHp7e9HW1obNmzfDarWit7cXS5cuxcjICCKRCMLhMCwWCyKRCEKhkFj5nZ2djYSEBAwNDSExMREejwccx5EJQKn/ZtZ9K8d+hVmWDUy04BOPx4NwOAydTgeNRoO4uDiMj4/j4sWLMJlMaGtrw/nz53H06FH4/X4MDg5CJpNBr9fDZrNhcHAQpaWlGB8fh0qlgsvlEpNULpdLjLGECkm5XI6xsTH4/X7I5XKxSlqtVkOj0SAjIwMKhQITfQZTytlNJpPQGtMAAFVVVdQNz1m6mau8vDwcDodDAiEYhkF/fz+ys7Mx0SuElpYWxMfHo76+HosXL8b58+fF4puMjAzs3LkT8fHxyMrKwunTpxEbGzslTbJo0SKYTCYcO3YMUqkUfr8fnZ2dIITAYDDA5/NBLpeLhGltbRV6dRAMBtHd3Y1t27ZN6UL1+XxgWZapr69nBwcH91MUhePHj/NflSgEANXY2MhWVlaORSIR+Hw+YjQa0draipycHLAsi5UrVyIYDIpA99atWzE+Po5wOAyXy4Xk5GSMjIwgJSUF2dnZOHDgABiGgU6ng1qthlqthl6vh0ajgcfjQSAQgMPhgMfjQXZ2NuLi4iCRSLBy5UpoNBp0dHSgu7tbdCTHxsbw8MMP4+6774bL5UJMTAyGh4ehUCi4YDDInD179mJ1dfXlmpoa6nrm+FY4haYoiisqKhpwu92ler0e6enp2LNnD9atWydGxevWrcPChQthNBpx5coVhMNhbN++HZcuXUJ+fj4WLVqEAwcOwOv14umnnwbP87hy5QrsdjvGx8cxPDwsnFoBhUKBoqIiVFVVITMzE1arFSaTCVqtFhKJBImJiVi6dKnoLWu1Wly4cEF09gQfJzc3l3R3d6OpqemDo0eP8hNrZr8OolATDQqd/f39azQaDRHKJjo7O1FUVASe5zEyMoKmpiYsWLAAMpkM2dnZ+NWvfgWFQgG/3y82CQg4i9DhIXihfr8fxcXFGBoagsPhwIIFC6BUKnH69GksWLAANE3D4/EgKytL7CxxuVxQq9Vob29HIBCAVqtFIBCA0+lEXFwc0el0zOnTp6Nut3svAFRXV/M1NTX4yoq2qqpKQMhbBwYGEIlEKCERPjAwIN4XiUQQExMj9vw5nU4cOHBAdPFzcnKgUCiQl5eHjIwMeDweXL16Fbfddhvi4uIQDAbhcrkQFxcHqVSKM2fOiI1NIyMjmDt3rojkhcNheDweJCQkYHx8HDabDd/+9rfFuGnu3LmgaZoPBAJUS0tLGyGkGwBVU1Nzw+KWmyJKYmIimSjUvdLX1wcAtMPhgMvlQnx8vKjtk5OTERsbK7btRqNRXLp0CRRFia6/VCoVgzelUomenh54vV4kJyeLdSqCpdm7d6+oRAOBAEZGRnDlyhVcuHABbrcbw8PDcLvdyMnJwcaNG2GxWOB2u6FWq0XLOMGlQzRNk5s9+O6miDJxCjFCoVCX3W73SiQSyu/3k+Hh4Smxi9CUIJSEnT17FoQQnDt3DiMjI6AoClKpVEw9KBQKnDt3DvX19UhNTUVdXR3q6uqgVqtx4cIFaLVa/PWvf4Xb7UZzc7PYaFBfXw+O40QdJgSXKSkpMBgMIISgp6cHZrMZwWAQMpmMvpWSsJv1U8iEXnH09fVd9vl8RKlU8vHx8WhoaJjSDldQUCBipH6/H+vXr8fRo0fR3d0Nnudx6tQpvPPOO+Iujo+P44MPPsCyZcvw7LPPYs2aNXjqqadQXFyMrVu3oq6uDgCwZMkS2Gw2LF26FNu2bcMTTzyB3t5evP322wgEAli1ahXS0tJESNLpdIo6R6VSGSYyAOSmz4PEzZ8uyg4PDx9tampacNddd3GZmZlMfX292AUqpDAqKipw4cIF0Vtdv349LBYLtm3bBrPZjIKCAvz6179GV1cX/uM//gMymQwjIyNi1L1mzRpRN/3jP/4jTCaTGEhSFIV3330XJpMJFy5cwJNPPgmTySSC50KH1+joKPr6+hCNRnlCiBS3eozqrXDLihUrOurq6h6NjY2NKSsrizY2NjIpKSlITU0VcQ+pVIq0tDQRiRcqBSZ6apCeno5oNIoNGzYgPj4eCQkJyMrKQmdnp1husWvXLgwMDIDjOPT19cFisUCr1aK7uxscx8FoNOKOO+5AYmLiNT2MNpsNJ06cQH5+PtvW1iapr68/7vF4dl0PQ/kqB3/TFEXxd911V2l3d/cHmzdvLlKr1bxMJqMeeeQRymw2z9rJ3t7ejs7OTni9XnAch6ysLPA8LypGiqIwPj4OmUwGm80GnudRVFQEi8UCk8mEoqIiJCUlweFwICMj45qk/eQus7feegtqtZplWVby5ptv9sbGxt5dV1fXU11dfVPW51bLDAkAuqenx/7666+//9Zbb2n6+voWBoNBKjU1lfd4PFRycvKU/LEw0cTERBiNRvG4ICGZNtFjI4qf0G2xZs0asfXkvvvuE0MCvV4vInDTew0pikJ9fT2am5s5rVYree211/ZSFLXu3LlzAwCo48ePk69bfKYQZvfu3aGxsbH9SUlJPZcvX763sLBQqlKpeIfDIXLM9IoDpVIp1qkFg0Ex0AsGg6JjJpVKodVqsXDhQuj1etGSTe54n36AhJCI6+vrw6lTpziHw8GcPn16T319/cbh4WHfhEEh34ROuUa/EEIkdru9pbi4+OS5c+ceKC4uVkgkEs7r9dIpKSnXVGpPVDgjKSkJgUAAoVBIhBqF3p+UlBSkpaXBaDSKAPd0IkwXUavVioaGBjidTu7jjz9mGhoarPn5+Submpoi7e3tTHt7O/9NKdoZGyPKy8ulDQ0NvRkZGadOnz79QHFxsVIikXAcx9Hx8fGiVZi8ILlcjrS0NOTk5CA9PR3JycliOmPVqlWIjY2dcjzIbEcBeDweNDY2oqurCwkJCeyhQ4ckn376aaCoqGjNRx991Nve3s5MZCfw30kU2O12HoBkcHDQajabD588eXJtbm6uTiaTsTKZjI6JiZlSWTB5p4XSLrVaLUbFgrjMdEKG8H2n04n29nZ0dXXxhBCOpml88cUXzK5du8bT09M3Hjly5CQApr29nfvSJ5t/DZdAmIGCgoIvjhw5skKlUhl1Oh2n0+mIWq2mp58pKxQkcxwnNiuMjo4iPT19SsGy8KJpGsFgkFy+fJnv6enhXS4XPTw8TJ06dYp+//33qbNnzx4pKyvbcvDgwfqv+q8oqG/g+HjuO9/5TuyhQ4feLC8v37Jy5UosXboUmZmZvEqlItOOUp7y/D179mD9+vUz6S8+Go1SR44coS0WCzo7O9He3o6+vr6uQCBwLDk5uba1tfXwRDbxK/9vjm/ioH0aAC+VSpGamnq/TCZ73mg0LsjNzZXn5OSI5xBwHCfCiwJnnD17Fg8//DBomkYoFILH44HP50MoFBII4XO5XKe9Xu8BlUp10mKxtDIME530n1xuCCD9TxFlygRlMhkyMzNL3G73YoqiytRqdSHHcUafz2eIRqOxLMvSgnuuVCrFDOJE9VGYYZgeQsjZ+Pj4k1VVVWffeeedjmmFO5JNmzaRL6NQZ7v+H2OZUs/83jlJAAAAAElFTkSuQmCC";

const pad = (n) => String(n).padStart(2, "0");
const localDate = (d = new Date()) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
const uid = () => Math.random().toString(36).slice(2, 10);
const num = (v) => {
  if (v === "" || v === null || v === undefined) return null;
  const n = parseFloat(String(v).replace(",", "."));
  return Number.isFinite(n) ? n : null;
};
const fmt = (n, d = 1) => (n === null || n === undefined || !Number.isFinite(n) ? "—" : n.toFixed(d));
const parseLocal = (s) => {
  const [y, m, d] = s.split("-").map(Number);
  return new Date(y, m - 1, d);
};
const shortDate = (s) => parseLocal(s).toLocaleDateString(LOC(), { day: "2-digit", month: "short" });

/* ---------------- Defaults ---------------- */

const CEPH_GROUPS = ["Skeletal – sagittal", "Skeletal – vertical", "Dental", "Soft tissue & display", "Arch widths & lengths", "Facial proportions (aesthetic)"];
// norm = adult reference (Steiner, McNamara, Jacobson/Wits, Tweed); shown next to each input
const DEFAULT_CEPH = [
  { key: "sna", group: "Skeletal – sagittal", label: "SNA", value: "", unit: "°", norm: "82 ± 3°", hint: "Maxilla vs skull base" },
  { key: "snb", group: "Skeletal – sagittal", label: "SNB", value: "", unit: "°", norm: "80 ± 3°", hint: "Mandible vs skull base" },
  { key: "anb", group: "Skeletal – sagittal", label: "ANB", value: "", unit: "°", norm: "2 ± 2° · > 4 Class II · < 0 Class III", hint: "Auto from SNA − SNB if empty" },
  { key: "wits", group: "Skeletal – sagittal", label: "Wits appraisal (AO–BO)", value: "", unit: "mm", norm: "men −1, women 0 (± 2) mm · + Class II · − Class III" },
  { key: "snmp", group: "Skeletal – vertical", label: "SN–MP angle", value: "", unit: "°", norm: "32 ± 5° · high = long face" },
  { key: "fma", group: "Skeletal – vertical", label: "FMA (FH–MP)", value: "", unit: "°", norm: "25 ± 5°" },
  { key: "naAns", group: "Skeletal – vertical", label: "Upper face height N–ANS", value: "", unit: "mm", norm: "≈ 45 % of N–Me" },
  { key: "ansMe", group: "Skeletal – vertical", label: "Lower face height ANS–Me", value: "", unit: "mm", norm: "≈ 55 % of N–Me" },
  { key: "overjet", group: "Dental", label: "Overjet", value: "", unit: "mm", norm: "2–3 mm · large = Class II · negative = Class III" },
  { key: "deepbite", group: "Dental", label: "Overbite", value: "", unit: "mm", norm: "2–3 mm · > 4 deep bite · < 0 open bite" },
  { key: "u1sn", group: "Dental", label: "Upper incisor U1–SN", value: "", unit: "°", norm: "103 ± 6°" },
  { key: "impa", group: "Dental", label: "Lower incisor IMPA", value: "", unit: "°", norm: "90 ± 5°" },
  { key: "showRest", group: "Soft tissue & display", label: "Incisor show at rest", value: "", unit: "mm", norm: "2–4 mm (men ≈ 2)" },
  { key: "showSmile", group: "Soft tissue & display", label: "Incisor show at smile", value: "", unit: "mm", norm: "full crown, ≤ 2 mm gum" },
  { key: "lipLen", group: "Soft tissue & display", label: "Upper lip length", value: "", unit: "mm", norm: "20–24 mm" },
  { key: "nla", group: "Soft tissue & display", label: "Nasolabial angle", value: "", unit: "°", norm: "90–110°" },
  { key: "chinNeck", group: "Soft tissue & display", label: "Chin–neck length", value: "", unit: "mm", norm: "≈ 50 mm" },
  { key: "uim", group: "Arch widths & lengths", label: "Upper intermolar width", value: "", unit: "mm", norm: "upper ≥ lower + 2–3 mm" },
  { key: "lim", group: "Arch widths & lengths", label: "Lower intermolar width", value: "", unit: "mm" },
  { key: "maxLen", group: "Arch widths & lengths", label: "Effective maxillary length Co–A", value: "", unit: "mm", norm: "McNamara" },
  { key: "mandLen", group: "Arch widths & lengths", label: "Effective mandibular length Co–Gn", value: "", unit: "mm", norm: "Co–Gn − Co–A ≈ 27–30 mm (men)" },
  { key: "bizyg", group: "Facial proportions (aesthetic)", label: "Bizygomatic width (soft tissue)", value: "", unit: "mm", norm: "Facial ratio only – not used for diagnosis" },
];

const VSP_SPEC = [
  { id: "lf", title: "Le Fort I", sub: "Maxilla", icon: Bone, fields: [
    { key: "lfAdv", label: "Advancement", type: "mm" },
    { key: "lfDown", label: "Anterior vertical", type: "mm" },
    { key: "lfPost", label: "Posterior vertical", type: "mm" },
    { key: "lfExp", label: "Transverse expansion", type: "mm" },
    { key: "lfMid", label: "Midline / yaw correction", type: "mm" },
  ] },
  { id: "bsso", title: "BSSO", sub: "Mandible", icon: Bone, fields: [
    { key: "bssoAdv", label: "Advancement", type: "mm" },
    { key: "bssoMid", label: "Midline correction", type: "mm" },
    { key: "ramusR", label: "Ramus vertical height", type: "mm" },
    { key: "angleNotes", label: "Jaw angle notes", type: "text" },
  ] },
  { id: "gen", title: "Genioplasty", sub: "Osseous chin", icon: Bone, fields: [
    { key: "genAP", label: "Advancement", type: "mm" },
    { key: "genVert", label: "Vertical lengthening", type: "mm" },
    { key: "genMid", label: "Centering", type: "mm" },
  ] },
  { id: "peek", title: "Custom PEEK Implants", sub: "Patient-specific", icon: CircleDot, fields: [
    { key: "peekProj", label: "Anterior projection", type: "mm" },
    { key: "peekNotes", label: "Notes", type: "text" },
  ] },
];
const VSP_NUMERIC = VSP_SPEC.flatMap((s) => s.fields.filter((f) => f.type === "mm").map((f) => f.key));

/* ---- Diagnosis & surgical plan chosen in the setup guide (options ordered most → least common) ---- */
const PLAN_OPTS = {
  dx: [["II", "Skeletal Class II", "Lower jaw behind the upper · large overjet · ANB > 4°"], ["III", "Skeletal Class III", "Lower jaw ahead / upper behind · underbite · ANB < 0°"], ["I", "Skeletal Class I", "Normal front–back relation · vertical, transverse or asymmetry problem"]],
  vpat: [["normal", "Normal vertical pattern"], ["long", "Long face / high angle", "Steep mandibular plane · often open bite or gummy smile"], ["short", "Short face / low angle", "Flat mandibular plane · often deep bite, little tooth show"]],
  features: [["deepbite", "Deep bite"], ["openbite", "Anterior open bite"], ["asym", "Facial asymmetry"], ["vmd", "Too little tooth show (vertical maxillary deficiency)"], ["vme", "Gummy smile (vertical maxillary excess)"], ["transverse", "Narrow upper jaw / crossbite"], ["osa", "Obstructive sleep apnea"], ["tmj", "TMJ symptoms"]],
  upper: [["lf1", "Le Fort I", "Maxilla moved in one piece"], ["seg", "Segmental Le Fort I", "Maxilla split in 2–4 pieces: arch width, levelling"], ["none", "No maxillary surgery"]],
  maxAP: [["adv", "Advancement"], ["none", "No front–back change"], ["setback", "Setback"]],
  maxVert: [["impact", "Impaction", "Moved up: shorter face, less gum show"], ["none", "No vertical change"], ["down", "Downgraft", "Moved down: longer face, more tooth show (usually grafted)"]],
  region: {
    impact: [["posterior", "Posterior", "Back moved up most: closes open bite, counter-clockwise rotation"], ["parallel", "Parallel (total)", "Whole maxilla evenly"], ["anterior", "Anterior", "Front moved up most"]],
    down: [["anterior", "Anterior", "Front moved down most: more incisor show, clockwise rotation"], ["parallel", "Parallel (total)", "Whole maxilla evenly"], ["posterior", "Posterior", "Back moved down most"]],
  },
  lower: [["adv", "BSSO advancement", "Lower jaw forward (Class II)"], ["setback", "BSSO setback", "Lower jaw back (Class III)"], ["asym", "BSSO with asymmetry correction", "Rotation / one side moved more"], ["ivro", "IVRO setback", "Vertical ramus osteotomy (Class III)"], ["none", "No mandibular surgery"]],
  chinAP: [["adv", "Advancement"], ["none", "No front–back change"], ["setback", "Setback / reduction"]],
  chinVert: [["none", "No vertical change"], ["lengthen", "Lengthening", "Interpositional graft"], ["shorten", "Shortening", "Wedge resection"]],
};
const DEFAULT_PLAN = { dx: "II", vpat: "normal", features: [], upper: "lf1", maxAP: "adv", maxVert: "none", maxRegion: "anterior", lower: "adv", chinAP: "none", chinVert: "none", chinCenter: false, chin: "none", implants: false, fixation: "" };
const optLabel = (list, k) => (list.find((o) => o[0] === k) || [])[1];
const hasChin = (pl) => (pl.chinAP && pl.chinAP !== "none") || (pl.chinVert && pl.chinVert !== "none") || !!pl.chinCenter;
const normPlan = (pl) => { const p = { ...DEFAULT_PLAN, ...(pl || {}) }; p.chin = hasChin(p) ? "yes" : "none"; if (p.upper === "none") { p.maxAP = "none"; p.maxVert = "none"; } return p; };
const planLabel = (pl0) => {
  const pl = normPlan(pl0);
  const jaws = (pl.upper !== "none" ? 1 : 0) + (pl.lower !== "none" ? 1 : 0);
  const base = jaws === 2 ? "Double jaw (bimax)" : pl.upper !== "none" ? "Upper jaw only" : pl.lower !== "none" ? "Lower jaw only" : pl.chin !== "none" ? "Chin only" : "No jaw surgery";
  const extra = [jaws && pl.chin !== "none" ? "chin" : null, pl.implants ? "implants" : null].filter(Boolean);
  return base + (extra.length ? " + " + extra.join(" + ") : "");
};
const maxMoves = (pl) => [pl.maxAP !== "none" && optLabel(PLAN_OPTS.maxAP, pl.maxAP).toLowerCase(), pl.maxVert !== "none" && `${pl.maxRegion === "parallel" ? "parallel" : pl.maxRegion} ${optLabel(PLAN_OPTS.maxVert, pl.maxVert).toLowerCase()}`].filter(Boolean).join(" + ");
const chinMoves = (pl) => [pl.chinAP !== "none" && optLabel(PLAN_OPTS.chinAP, pl.chinAP).toLowerCase(), pl.chinVert !== "none" && `vertical ${optLabel(PLAN_OPTS.chinVert, pl.chinVert).toLowerCase()}`, pl.chinCenter && "centering"].filter(Boolean).join(" + ");
const planText = (pl0) => {
  const pl = normPlan(pl0);
  return [
    pl.upper !== "none" && `${optLabel(PLAN_OPTS.upper, pl.upper)}${maxMoves(pl) ? ` (${maxMoves(pl)})` : ""}`,
    pl.lower !== "none" && `${optLabel(PLAN_OPTS.lower, pl.lower)}${pl.fixation ? ` (${pl.fixation} fixation)` : ""}`,
    pl.chin !== "none" && `genioplasty (${chinMoves(pl)})`,
    pl.implants && "custom PEEK implants",
  ].filter(Boolean).join(" + ") || "no surgery selected";
};
const dxText = (pl0) => { const pl = normPlan(pl0); return [optLabel(PLAN_OPTS.dx, pl.dx), pl.vpat !== "normal" && optLabel(PLAN_OPTS.vpat, pl.vpat).toLowerCase(), ...(pl.features || []).map((f) => optLabel(PLAN_OPTS.features, f).toLowerCase())].filter(Boolean).join(", "); };

// which VSP sections and fields apply, with labels that follow the plan
const vspFor = (pl0) => {
  const pl = normPlan(pl0);
  const vName = (v) => optLabel(PLAN_OPTS.maxVert, v);
  return VSP_SPEC.filter((sec) => (sec.id === "lf" ? pl.upper !== "none" : sec.id === "bsso" ? pl.lower !== "none" : sec.id === "gen" ? pl.chin !== "none" : pl.implants)).map((sec) => {
    if (sec.id === "lf") {
      const f = [];
      if (pl.maxAP !== "none") f.push({ key: "lfAdv", label: pl.maxAP === "setback" ? "Setback" : "Advancement", type: "mm" });
      if (pl.maxVert !== "none") {
        if (pl.maxRegion === "parallel") f.push({ key: "lfDown", label: `${vName(pl.maxVert)} (parallel)`, type: "mm" });
        else { f.push({ key: "lfDown", label: `Anterior ${vName(pl.maxVert).toLowerCase()} (incisors)`, type: "mm" }); f.push({ key: "lfPost", label: `Posterior ${vName(pl.maxVert).toLowerCase()} (molars)`, type: "mm" }); }
      }
      if (pl.upper === "seg") f.push({ key: "lfExp", label: "Transverse expansion", type: "mm" });
      if ((pl.features || []).includes("asym")) f.push({ key: "lfMid", label: "Midline / yaw correction", type: "mm" });
      return { ...sec, title: optLabel(PLAN_OPTS.upper, pl.upper), sub: maxMoves(pl) || "Maxilla", fields: f };
    }
    if (sec.id === "bsso") {
      const f = [{ key: "bssoAdv", label: pl.lower === "adv" ? "Advancement" : pl.lower === "asym" ? "Advancement (+) / setback (−)" : "Setback", type: "mm" }];
      if (pl.lower === "asym" || (pl.features || []).includes("asym")) f.push({ key: "bssoMid", label: "Midline correction", type: "mm" });
      f.push(sec.fields.find((x) => x.key === "ramusR"), sec.fields.find((x) => x.key === "angleNotes"));
      return { ...sec, title: optLabel(PLAN_OPTS.lower, pl.lower), sub: `Mandible${pl.fixation ? ` · ${pl.fixation} fixation` : ""}`, fields: f };
    }
    if (sec.id === "gen") {
      const f = [];
      if (pl.chinAP !== "none") f.push({ key: "genAP", label: pl.chinAP === "adv" ? "Advancement" : "Setback", type: "mm" });
      if (pl.chinVert !== "none") f.push({ key: "genVert", label: pl.chinVert === "lengthen" ? "Vertical lengthening" : "Vertical shortening", type: "mm" });
      if (pl.chinCenter) f.push({ key: "genMid", label: "Centering", type: "mm" });
      return { ...sec, title: "Genioplasty", sub: chinMoves(pl) || "Osseous chin", fields: f };
    }
    return sec;
  });
};

const DEFAULT_ORTHO = [];

const DEFAULT_QUESTIONS = [
  "How far will each jaw move, and what bite is the target?",
  "Is the upper jaw moved in one piece or in segments?",
  "What fixation is used, and does it stay in permanently?",
  "Do I need a genioplasty or any other additional procedure?",
  "What changes to my nose and face should I expect?",
  "How long will I wear a splint and elastics?",
  "What is the risk of nerve injury with the planned movements?",
].map((t, i) => ({ id: "q" + i, text: t, done: false }));

const DEFAULT_CHECKLIST = [
  ["Orthodontics", "Surgical archwires in place"],
  ["Orthodontics", "Wire progression reviews"],
  ["Orthodontics", "Orthodontist sign-off: arches decompensated & coordinated"],
  ["Orthodontics", "Surgical hooks placed on archwires"],
  ["Imaging & VSP", "Pre-op CBCT scan"],
  ["Imaging & VSP", "Intraoral / dental scans sent for VSP"],
  ["Imaging & VSP", "VSP session & millimetre sign-off"],
  ["Imaging & VSP", "Implant design approved (if planned)"],
  ["Imaging & VSP", "Splints & cutting guides confirmed"],
  ["Medical", "Pre-op bloodwork (CBC, coagulation, etc.)"],
  ["Medical", "Anaesthesia consult"],
  ["Medical", "Medication & supplement list reviewed with surgeon"],
  ["Travel & Logistics", "Flights booked (incl. flexible return)"],
  ["Travel & Logistics", "Accommodation near clinic for follow-ups"],
  ["Travel & Logistics", "Companion arranged for first week"],
  ["Travel & Logistics", "Travel / medical insurance confirmed"],
  ["Post-Op Supplies", "Syringe feeders (catheter-tip)"],
  ["Post-Op Supplies", "Wedge pillow for elevated sleep"],
  ["Post-Op Supplies", "Bromelain (if approved by surgeon)"],
  ["Post-Op Supplies", "Jaw bra / ice packs"],
  ["Post-Op Supplies", "Nasal decongestant spray + saline spray"],
  ["Post-Op Supplies", "Chlorhexidine rinse + soft/small toothbrush"],
  ["Post-Op Supplies", "Lip balm, blender, protein powder, straws/cups"],
].map(([cat, text], i) => ({ id: "c" + i, cat, text, done: false }));

const DEFAULT_MEDS = [
  { id: "chx", label: "Chlorhexidine rinse", hours: 12 },
  { id: "pain", label: "Pain management", hours: 6 },
  { id: "decon", label: "Decongestant", hours: 12 },
  { id: "saline", label: "Saline spray", hours: 4 },
];


const defaultState = () => ({
  surgeryDate: `${addDays(localDate(), 180)}T00:00`,
  ceph: Object.fromEntries(DEFAULT_CEPH.map((c) => [c.key, c.value])),
  vsp: { lfAdv: "", lfExp: "", lfDown: "", bssoAdv: "", ramusR: "", angleNotes: "", genVert: "", genAP: "", peekProj: "", peekNotes: "" },
  ortho: DEFAULT_ORTHO,
  questions: DEFAULT_QUESTIONS,
  weights: [],
  startWeight: 70,
  targetWeight: 72,
  liquidDrop: 4,
  macroTargets: { kcal: 2500, p: 120 },
  macroLog: {},
  checklist: DEFAULT_CHECKLIST,
  postTargets: { ml: 3000, kcal: 2500, p: 120 },
  postLog: {},
  meds: DEFAULT_MEDS,
  presets: [],
  recoveryTab: 0,
  events: [],
  savedStudies: [],
  aiChats: [],
  plan: DEFAULT_PLAN,
  setupDone: false,
  checkins: {},
  numb: {},
  photos: [],
  trip: { dest: "", depart: "", ret: "", items: [] },
  costs: [],
  insurance: {},
  layout: { tabs: ["overview", "vsp", "care", "recover", "cal", "plan", "research"], hiddenTabs: [], home: ["countdown", "today", "milestone", "macros", "weight", "vsp", "ratio"], hiddenHome: [], wide: { countdown: true } },
});

const loadState = () => {
  const base = defaultState();
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return base;
    const saved = JSON.parse(raw);
    // migration: people who already use the app skip the first-run guide; their plan is the original one
    if (saved.setupDone === undefined) { saved.setupDone = true; if (!saved.plan) saved.plan = DEFAULT_PLAN; }
    // migration: older plans only had procedure names → derive movements
    if (saved.plan && saved.plan.maxVert === undefined) {
      const o = saved.plan;
      saved.plan = { ...DEFAULT_PLAN, ...o,
        maxAP: o.upper === "none" ? "none" : "adv", maxVert: o.upper === "none" ? "none" : "down", maxRegion: "anterior",
        chinAP: o.chin === "adv" ? "adv" : o.chin === "red" ? "setback" : "none", chinVert: o.chin === "vert" ? "lengthen" : "none" };
    }
    // migration: Pre-Op + Post-Op tabs merged into one "care" tab
    if (saved.layout && saved.layout.tabs && saved.layout.tabs.some((t) => t === "preop" || t === "postop")) {
      const t = []; saved.layout.tabs.forEach((x) => { const y = x === "preop" || x === "postop" ? "care" : x; if (!t.includes(y)) t.push(y); });
      const h = saved.layout.hiddenTabs || [];
      saved.layout = { ...saved.layout, tabs: t, hiddenTabs: h.filter((x) => x !== "preop" && x !== "postop").concat(h.includes("preop") && h.includes("postop") ? ["care"] : []) };
    }
    // migration: new Recovery and Trip & costs tabs go after Pre & Post-op and Calendar
    if (saved.layout && Array.isArray(saved.layout.tabs)) {
      const t = [...saved.layout.tabs];
      if (!t.includes("recover")) t.splice(t.includes("care") ? t.indexOf("care") + 1 : t.length, 0, "recover");
      if (!t.includes("plan")) t.splice(t.includes("cal") ? t.indexOf("cal") + 1 : t.length, 0, "plan");
      saved.layout = { ...saved.layout, tabs: t };
    }
    // migration: Scans tab removed
    if (saved.layout && Array.isArray(saved.layout.tabs)) saved.layout = { ...saved.layout, tabs: saved.layout.tabs.filter((t) => t !== "scans"), hiddenTabs: (saved.layout.hiddenTabs || []).filter((t) => t !== "scans") };
    // migration: the old one-tap shake becomes the first saved meal
    if (!Array.isArray(saved.presets)) saved.presets = Object.values(saved.macroLog || {}).some((d) => (d || []).some((m) => m.label === "Daily Mass Shake")) ? [{ id: "shake", label: "Mass shake", kcal: 1220, p: 95 }] : [];
    // migration: "Today" card goes right under the countdown
    if (saved.layout && Array.isArray(saved.layout.home) && !saved.layout.home.includes("today")) {
      const h = [...saved.layout.home]; h.splice(h.indexOf("countdown") + 1, 0, "today"); saved.layout = { ...saved.layout, home: h };
    }
    // migration: new "Facial ratio" card goes right after VSP status
    if (saved.layout && Array.isArray(saved.layout.home) && !saved.layout.home.includes("ratio")) {
      const h = [...saved.layout.home]; const i = h.indexOf("vsp"); h.splice(i >= 0 ? i + 1 : h.length, 0, "ratio");
      saved.layout = { ...saved.layout, home: h };
    }
    return { ...base, ...saved, ceph: { ...base.ceph, ...saved.ceph }, vsp: { ...base.vsp, ...saved.vsp }, plan: { ...DEFAULT_PLAN, ...(saved.plan || {}) } };
  } catch {
    return base;
  }
};

/* ---------------- Recovery protocol content ---------------- */

const RECOVERY = [
  {
    tab: "Days 1–3", title: "Peak Edema",
    swelling: "Peaks at 48–72 h. Numb lips/chin and a blocked nose are normal.",
    precautions: [
      "No nose blowing — sneeze mouth open",
      "Head up 30–45°, also when sleeping",
      "Ice / jaw bra on schedule",
      "Gentle rinses, no spitting or suction",
      "Fever, one-sided swelling, heavy bleed or breathing trouble → call surgeon",
    ],
    goals: ["Hit fluid target", "Pain meds on schedule", "Short walks"],
  },
  {
    tab: "Days 4–7", title: "Discharge & Clear Liquids",
    swelling: "Plateaus, then slowly recedes. Bruising may move down the neck.",
    precautions: [
      "Still no nose blowing",
      "Saline + decongestant as prescribed",
      "Splint & elastics as instructed",
      "Clean mouth after every intake",
    ],
    goals: ["Fluid target daily", "Calories from shakes, protein first", "First follow-up"],
  },
  {
    tab: "Weeks 2–3", title: "No-Chew Soft Diet",
    swelling: "About half gone. Morning puffiness is common.",
    precautions: [
      "No chewing — blended / spoon-soft only",
      "No lifting, bending or contact",
      "Sinus precautions until cleared",
    ],
    goals: ["Back to maintenance calories", "Daily walks", "Track weight vs. buffer"],
  },
  {
    tab: "Weeks 4–6", title: "Bone Consolidation",
    swelling: "Most visible swelling gone; some firmness at jaw angles and cheeks.",
    precautions: [
      "Soft-chew only when allowed",
      "No face impact; no lifting until cleared",
      "Ortho visit to resume finishing",
    ],
    goals: ["Widen mouth opening", "Regain pre-op weight", "Light cardio if cleared"],
  },
  {
    tab: "Weeks 6–12", title: "Functional Rehab",
    swelling: "Fine swelling settles for months; final shape at ~6–12 months.",
    precautions: [
      "Step up food texture",
      "Ease back into training once cleared",
      "Report bite shifts or clicking",
    ],
    goals: ["Opening ≥ 35–40 mm", "Full training", "Imaging & bite review"],
  },
];

/* ---------------- Small UI atoms ---------------- */

const Card = ({ title, icon: Icon, right, children, className = "" }) => (
  <section className={`card min-w-0 [overflow-wrap:anywhere] bg-[rgb(var(--card))] rounded-[22px] p-5 ${className}`}>
    {(title || right) && (
      <header className="flex items-center justify-between gap-3 mb-4 min-h-[24px]">
        <h2 className="text-[16px] leading-6 font-semibold tracking-[-0.01em] text-[rgb(var(--ink))]">{title}</h2>
        {right}
      </header>
    )}
    {children}
  </section>
);

const Btn = ({ children, onClick, variant = "ghost", className = "", ...p }) => {
  const v = {
    ghost: "bg-[rgb(var(--well))] text-[rgb(var(--ink))] font-medium hover:bg-[rgb(var(--hover))]",
    primary: "bg-[rgb(var(--ink))] text-[rgb(var(--bg))] hover:opacity-85 font-semibold",
    danger: "bg-[rgb(var(--bad)/0.1)] text-[rgb(var(--bad))] font-medium hover:bg-[rgb(var(--bad)/0.16)]",
  }[variant];
  return (
    <button onClick={onClick} className={`min-h-[44px] px-4 rounded-[14px] text-[14px] inline-flex items-center justify-center gap-2 transition-[background-color,transform,opacity] duration-200 active:scale-[0.97] focus:outline-none focus-visible:ring-2 focus-visible:ring-[rgb(var(--acc))] ${v} ${className}`} {...p}>
      {children}
    </button>
  );
};

const inputCls = "min-w-0 w-full min-h-[44px] bg-[rgb(var(--well))] rounded-[14px] px-3.5 text-base text-[rgb(var(--ink))] placeholder:text-[rgb(var(--faint))] focus:outline-none focus:ring-2 focus:ring-[rgb(var(--acc)/0.55)] transition-shadow";

const Bar = ({ value, max, tone = "sky" }) => {
  const pct = Math.max(0, Math.min(100, max ? (value / max) * 100 : 0));
  const c = { sky: "bg-[rgb(var(--acc))]", emerald: "bg-[rgb(var(--good))]", amber: "bg-[rgb(var(--warn))]" }[tone];
  return (
    <div className="h-2 rounded-full bg-[rgb(var(--well))] overflow-hidden">
      <div className={`h-full rounded-full ${c} transition-[width] duration-500`} style={{ width: pct + "%" }} />
    </div>
  );
};

const Stat = ({ label, value, unit, sub }) => (
  <div className="min-w-0">
    <div className="text-[13px] text-[rgb(var(--mute))]">{label}</div>
    <div className="mt-0.5 text-[24px] leading-8 font-semibold tracking-[-0.02em] text-[rgb(var(--ink))] tabular-nums whitespace-nowrap">
      {value}
      {unit && <span className="text-[13px] font-medium tracking-normal text-[rgb(var(--mute))] ml-1">{unit}</span>}
    </div>
    {sub && <div className="text-[12px] text-[rgb(var(--mute))] mt-0.5">{sub}</div>}
  </div>
);

/* ---------------- Undo: lists where a deleted entry can be brought back ---------------- */
const NONE = [];
const listIO = (k) => [(x) => x[k] || NONE, [(x) => x[k] || NONE, (p, n) => ({ [k]: n })]];
const UNDO_LISTS = [
  ...["ortho", "questions", "weights", "checklist", "events", "costs", "packing", "presets", "aiChats"].map((k) => [k, ...listIO(k)]),
  ["trip", (x) => x.trip?.items, [(x) => x.trip?.items || [], (p, n) => ({ trip: { ...p.trip, items: n } })]],
  ["macroLog", (x) => x.macroLog?.[localDate()], [(x) => x.macroLog?.[localDate()] || [], (p, n) => ({ macroLog: { ...p.macroLog, [localDate()]: n } })]],
];
const get0 = (put, p) => put[0](p);

/* ---------------- Progress ring ---------------- */
const Ring = ({ pct, size = 92, stroke = 8, children }) => {
  const r = (size - stroke) / 2, c = 2 * Math.PI * r;
  return (
    <div className="relative shrink-0" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="-rotate-90 block" aria-hidden="true">
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="rgb(var(--well))" strokeWidth={stroke} />
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="rgb(var(--acc))" strokeWidth={stroke} strokeLinecap="round" strokeDasharray={c} strokeDashoffset={c * (1 - Math.max(0.01, Math.min(1, pct)))} style={{ transition: "stroke-dashoffset .6s cubic-bezier(.2,.8,.2,1)" }} />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">{children}</div>
    </div>
  );
};

/* ---------------- Meals: saved favourites + free entry ---------------- */
function MealPicker({ s, set, onAdd, onDone }) {
  const [f, setF] = useState({ label: "", kcal: "", p: "" });
  const [keep, setKeep] = useState(false);
  const presets = s.presets || [];
  const add = (m) => { onAdd(m); haptic(8); onDone && onDone(); };
  return (
    <div className="mt-4">
      {presets.length > 0 && (
        <div className="mb-3 flex flex-wrap gap-2">
          {presets.map((m) => (
            <span key={m.id} className="inline-flex items-center rounded-[14px] bg-[rgb(var(--well))]">
              <button type="button" onClick={() => add(m)} className="min-h-[44px] pl-3.5 pr-1 text-left active:opacity-60">
                <span className="block text-[14px] font-medium leading-5 text-[rgb(var(--ink))]">{m.label}</span>
                <span className="block text-[12px] leading-4 tabular-nums text-[rgb(var(--mute))]" data-notr>{m.kcal} kcal · {m.p} g</span>
              </button>
              <button type="button" aria-label="Remove saved meal" onClick={() => set((p) => ({ presets: (p.presets || []).filter((x) => x.id !== m.id) }))} className="w-9 h-11 flex items-center justify-center text-[rgb(var(--faint))] active:scale-90"><X size={13} /></button>
            </span>
          ))}
        </div>
      )}
      <form className="space-y-2" onSubmit={(e) => {
        e.preventDefault();
        const k = Math.round(num(f.kcal) ?? 0), pr = Math.round(num(f.p) ?? 0);
        if (!k && !pr) return;
        const m = { label: f.label.trim() || "Meal", kcal: k, p: pr };
        if (keep) set((p) => ({ presets: [...(p.presets || []), { id: uid(), ...m }] }));
        setF({ label: "", kcal: "", p: "" }); setKeep(false); add(m);
      }}>
        <input value={f.label} placeholder="What did you have?" onChange={(e) => setF({ ...f, label: e.target.value })} className={inputCls} />
        <div className="grid grid-cols-[1fr_1fr_auto] gap-2">
          <input value={f.kcal} inputMode="numeric" placeholder="kcal" aria-label="kcal" onChange={(e) => setF({ ...f, kcal: e.target.value })} className={inputCls} />
          <input value={f.p} inputMode="numeric" placeholder="protein g" aria-label="protein g" onChange={(e) => setF({ ...f, p: e.target.value })} className={inputCls} />
          <Btn variant="primary" type="submit" aria-label="Add meal"><Plus size={17} /></Btn>
        </div>
        <button type="button" role="checkbox" aria-checked={keep} onClick={() => setKeep((v) => !v)} className="min-h-[40px] inline-flex items-center gap-2 text-[13px] text-[rgb(var(--ink3))]"><Star size={15} className={keep ? "fill-current text-[rgb(var(--warn))]" : ""} /> Save as a favourite</button>
      </form>
    </div>
  );
}

/* ---------------- Quick log sheet (from the Today card) ---------------- */
const QUICK_TITLE = { checkin: "How are you today?", weight: "Log weight", meal: "Log a meal", fluid: "Log fluids", event: "Add an event" };
function QuickLog({ kind, s, set, today, onAddMeal, onDone }) {
  const last = [...(s.weights || [])].sort((a, b) => a.date.localeCompare(b.date)).pop()?.kg;
  const [kg, setKg] = useState(String(last ?? s.startWeight ?? 70));
  const [ev, setEv] = useState({ title: "", date: today });
  const c = (s.checkins || {})[today] || {};
  const putC = (k, v) => set((p) => ({ checkins: { ...(p.checkins || {}), [today]: { ...((p.checkins || {})[today] || {}), [k]: v } } }));
  const bump = (d) => { setKg((v) => ((num(v) ?? 0) + d).toFixed(1)); haptic(4); };
  const ml = s.postLog?.[today]?.ml || 0;
  const addMl = (n) => { set((p) => { const x = p.postLog[today] || { ml: 0, kcal: 0, p: 0, meds: [] }; return { postLog: { ...p.postLog, [today]: { ...x, ml: Math.max(0, x.ml + n) } } }; }); haptic(6); };
  const done = <Btn variant="primary" className="mt-6 w-full !min-h-[50px] !text-[16px]" onClick={() => { haptic(10); onDone(); }}>Done</Btn>;
  return (
    <div className="px-5 pt-1 pb-3">
      {kind === "checkin" && <>
        <div className="space-y-1.5">
          {CHECK_KEYS.map(([k, label, col, hint]) => (
            <label key={k} className="block">
              <span className="flex items-baseline justify-between"><span className="text-[15px] text-[rgb(var(--ink))]"><span>{label}</span> <span className="ml-1.5 text-[12px] text-[rgb(var(--mute))]">{hint}</span></span><span className="text-[17px] font-semibold tabular-nums text-[rgb(var(--ink))]">{c[k] ?? "–"}</span></span>
              <input type="range" min="0" max="10" step="1" value={c[k] ?? 5} onChange={(e) => putC(k, +e.target.value)} onPointerDown={() => c[k] === undefined && putC(k, 5)} aria-label={label} className={`rng block w-full ${c[k] === undefined ? "unset" : ""}`} style={{ "--c": "var(--acc)", "--v": `${(c[k] ?? 5) * 10}%` }} />
            </label>
          ))}
        </div>
        <textarea rows={2} value={c.note ?? ""} onChange={(e) => putC("note", e.target.value)} placeholder="Add a note (optional)" className={inputCls + " mt-3 py-3 resize-none"} />
        <div className="-mt-3">{done}</div>
      </>}
      {kind === "weight" && (
        <form onSubmit={(e) => { e.preventDefault(); const v = num(kg); if (!v || v <= 0) return; set((p) => ({ weights: [...p.weights.filter((w) => w.date !== today), { id: uid(), date: today, kg: v }] })); haptic(10); onDone(); }}>
          <div className="py-4 flex items-center justify-center gap-4">
            <button type="button" aria-label="Less" onClick={() => bump(-0.1)} className="w-14 h-14 rounded-full bg-[rgb(var(--well))] flex items-center justify-center text-[rgb(var(--ink))] active:scale-90 transition-transform"><Minus size={22} /></button>
            <label className="flex items-baseline gap-1"><input value={kg} onChange={(e) => setKg(e.target.value)} onFocus={(e) => e.target.select()} inputMode="decimal" aria-label="Weight in kg" className="w-[132px] bg-transparent text-right text-[52px] leading-none font-semibold tracking-[-0.03em] tabular-nums text-[rgb(var(--ink))] focus:outline-none" /><span className="text-[17px] text-[rgb(var(--mute))]">kg</span></label>
            <button type="button" aria-label="More" onClick={() => bump(0.1)} className="w-14 h-14 rounded-full bg-[rgb(var(--well))] flex items-center justify-center text-[rgb(var(--ink))] active:scale-90 transition-transform"><Plus size={22} /></button>
          </div>
          <Btn variant="primary" type="submit" className="mt-3 w-full !min-h-[50px] !text-[16px]">Save</Btn>
        </form>
      )}
      {kind === "meal" && <div className="-mt-3"><MealPicker s={s} set={set} onAdd={onAddMeal} onDone={onDone} /></div>}
      {kind === "fluid" && <>
        <div className="py-3 text-center"><span className="text-[52px] leading-none font-semibold tracking-[-0.03em] tabular-nums text-[rgb(var(--ink))]">{ml.toLocaleString()}</span><span className="ml-1.5 text-[17px] text-[rgb(var(--mute))]">/ {s.postTargets.ml.toLocaleString()} ml</span></div>
        <Bar value={ml} max={s.postTargets.ml} />
        <div className="mt-5 grid grid-cols-4 gap-2">{[50, 100, 250, 500].map((v) => <Btn key={v} className="!px-1 tabular-nums" onClick={() => addMl(v)}>+{v}</Btn>)}</div>
        <button onClick={() => addMl(-50)} disabled={!ml} className="mt-2 w-full min-h-[40px] text-[13px] text-[rgb(var(--mute))] disabled:opacity-40">Take back 50 ml</button>
        {done}
      </>}
      {kind === "event" && (
        <form className="space-y-2.5" onSubmit={(e) => { e.preventDefault(); if (!ev.title.trim() || !ev.date) return; set((p) => ({ events: [...(p.events || []), { id: uid(), date: ev.date, title: ev.title.trim(), cat: "appt", note: "" }] })); haptic(10); onDone(); }}>
          <input value={ev.title} onChange={(e) => setEv({ ...ev, title: e.target.value })} placeholder="e.g. Orthodontist visit" className={inputCls} />
          <input type="date" value={ev.date} onChange={(e) => setEv({ ...ev, date: e.target.value })} aria-label="Date" className={inputCls} />
          <Btn variant="primary" type="submit" className="w-full !min-h-[50px] !text-[16px]">Save</Btn>
        </form>
      )}
    </div>
  );
}

/* ---------------- Big day count on the Today screen ---------------- */
function HeroCount({ target }) {
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => { const t = setInterval(() => setNow(Date.now()), 1000); return () => clearInterval(t); }, []);
  const d = new Date(target).getTime() - now, ms = Math.max(0, d), days = Math.floor(ms / 864e5);
  if (d <= 0) return <div className="mt-1"><div className="text-[64px] leading-[68px] font-semibold tracking-[-0.045em] tabular-nums" data-notr>{Math.floor(-d / 864e5)}</div><div className="text-[15px] text-[rgb(var(--ink3))]"><span>{Math.floor(-d / 864e5) === 1 ? "day" : "days"}</span> <span>after surgery</span></div></div>;
  return (
    <div className="mt-1">
      <div className="flex items-baseline gap-2"><span className="text-[64px] leading-[68px] font-semibold tracking-[-0.045em] tabular-nums" data-notr>{days}</span><span className="text-[17px] text-[rgb(var(--ink3))]">{days === 1 ? "day to go" : "days to go"}</span></div>
      <div className="text-[15px] tabular-nums text-[rgb(var(--mute))]" data-notr>{pad(Math.floor((ms % 864e5) / 36e5))} h {pad(Math.floor((ms % 36e5) / 6e4))} m {pad(Math.floor((ms % 6e4) / 1e3))} s</div>
    </div>
  );
}

/* ---------------- Settings sheet rows ---------------- */

const Row = ({ icon: Icon, label, sub, onClick, danger, right }) => (
  <button onClick={onClick} className={`w-full min-h-[52px] flex items-center gap-3 px-4 text-left active:bg-[rgb(var(--hover))] hover:bg-[rgb(var(--hover))] transition-colors ${danger ? "text-[rgb(var(--bad))]" : "text-[rgb(var(--ink))]"}`}>
    <Icon size={18} className={danger ? "" : "text-[rgb(var(--ink3))]"} />
    <span className="flex-1 min-w-0">
      <span className="block text-[15px]">{label}</span>
      {sub && <span className="block text-[12px] text-[rgb(var(--mute))]">{sub}</span>}
    </span>
    {right ?? <ChevronRight size={16} className="text-[rgb(var(--faint))]" />}
  </button>
);
const Group = ({ title, children }) => (
  <div className="mt-4">
    {title && <div className="px-1 mb-1.5 text-[12px] text-[rgb(var(--mute))]">{title}</div>}
    <div className="rounded-2xl bg-[rgb(var(--well))] border border-transparent overflow-hidden divide-y divide-[rgb(var(--line))]">{children}</div>
  </div>
);


/* ---------------- Live countdown (ticks every second, isolated) ---------------- */

function Countdown({ target, compact = false, mini = false }) {
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => { const t = setInterval(() => setNow(Date.now()), 1000); return () => clearInterval(t); }, []);
  const ms = Math.max(0, new Date(target).getTime() - now);
  const parts = [
    [Math.floor(ms / 864e5), "Days"],
    [Math.floor((ms % 864e5) / 36e5), "Hours"],
    [Math.floor((ms % 36e5) / 6e4), "Minutes"],
    [Math.floor((ms % 6e4) / 1e3), "Seconds"],
  ];
  if (mini) return (
    <div className="flex shrink-0 items-baseline gap-x-2 font-mono tabular-nums whitespace-nowrap">
      {parts.slice(0, 3).map(([v, l], i) => (
        <div key={l} className="flex shrink-0 items-baseline gap-[2px]">
          <span className="text-[19px] leading-none tracking-tight text-[rgb(var(--ink))]">{i === 0 ? v : pad(v)}</span>
          <span className="text-[9px] uppercase text-[rgb(var(--mute))]">{l[0]}</span>
        </div>
      ))}
    </div>
  );
  if (compact) return (
    <div className="flex items-baseline gap-x-2.5 font-mono tabular-nums">
      {parts.map(([v, l], i) => (
        <div key={l} className="flex items-baseline gap-[3px]">
          <span className={`text-[clamp(22px,6.2vw,28px)] leading-none tracking-tight ${i === 3 ? "text-[rgb(var(--acc))]" : "text-[rgb(var(--ink))]"}`}>{i === 0 ? v : pad(v)}</span>
          <span className="text-[11px] uppercase text-[rgb(var(--mute))]">{l[0]}</span>
        </div>
      ))}
    </div>
  );
  return (
    <div className="grid grid-cols-[repeat(4,auto)] justify-start gap-x-[clamp(12px,3.5vw,36px)]">
      {parts.map(([v, l], i) => (
        <div key={l} className="min-w-0">
          <div className={`font-mono tabular-nums leading-none text-[clamp(30px,9vw,60px)] tracking-tight ${i === 3 ? "text-[rgb(var(--acc))]" : "text-[rgb(var(--ink))]"}`}>{i === 0 ? v : pad(v)}</div>
          <div className="mt-2 font-mono text-[11px] sm:text-[12px] tracking-[0.14em] uppercase text-[rgb(var(--mute))]">{l}</div>
        </div>
      ))}
    </div>
  );
}

/* ---------------- Drag-and-drop sortable (pointer events, FLIP) ---------------- */

function useSortable(ids, onReorder, { enabled = false, hold = 0, axis = "xy", scrollEl = null } = {}) {
  const refs = useRef({});
  const st = useRef(null);
  const prev = useRef(null);
  const [dragId, setDragId] = useState(null);
  const key = ids.join("|");
  useLayoutEffect(() => {
    const p = prev.current; if (!p) return; prev.current = null;
    ids.forEach((id) => {
      if (st.current && st.current.id === id) return;
      const el = refs.current[id], r0 = p[id]; if (!el || !r0) return;
      const r1 = el.getBoundingClientRect(), dx = r0.left - r1.left, dy = r0.top - r1.top;
      if (dx || dy) { try { el.animate([{ transform: `translate(${dx}px,${dy}px)` }, { transform: "translate(0,0)" }], { duration: 300, easing: "cubic-bezier(.2,.8,.2,1)" }); } catch {} }
    });
  }, [key]);
  const snapshot = () => { const m = {}; ids.forEach((id) => { const el = refs.current[id]; if (el) m[id] = el.getBoundingClientRect(); }); prev.current = m; };
  const start = () => {
    const s = st.current; if (!s || s.active) return;
    const el = refs.current[s.id]; if (!el) return;
    const r = el.getBoundingClientRect();
    s.active = true; s.gx = s.x0 - r.left; s.gy = s.y0 - r.top;
    try { el.setPointerCapture(s.pid); } catch {}
    haptic(10);
    document.body.dataset.dragging = "1";
    el.style.zIndex = "60"; el.style.position = "relative";
    el.style.transition = "box-shadow .2s"; el.style.boxShadow = "0 18px 40px rgba(0,0,0,.35)";
    el.style.transform = "scale(1.04)";
    setDragId(s.id);
  };
  const finish = () => {
    const s = st.current; st.current = null;
    if (!s) return;
    clearTimeout(s.timer);
    delete document.body.dataset.dragging;
    if (!s.active) return;
    const el = refs.current[s.id];
    if (el) {
      const cur = el.style.transform;
      el.style.transform = ""; el.style.boxShadow = ""; el.style.zIndex = ""; el.style.position = "";
      try { el.animate([{ transform: cur || "none" }, { transform: "none" }], { duration: 260, easing: "cubic-bezier(.2,.8,.2,1)" }); } catch {}
    }
    setDragId(null);
  };
  const move = (e) => {
    const s = st.current; if (!s || s.pid !== e.pointerId) return;
    if (!s.active) {
      const d = Math.hypot(e.clientX - s.x0, e.clientY - s.y0);
      if (d > 8) { if (hold) { clearTimeout(s.timer); st.current = null; return; } start(); } else return;
    }
    const el = refs.current[s.id]; if (!el) return;
    el.style.transform = "none";
    const nat = el.getBoundingClientRect();
    const dx = axis === "y" ? 0 : e.clientX - s.gx - nat.left;
    const dy = axis === "x" ? 0 : e.clientY - s.gy - nat.top;
    el.style.transform = `translate(${dx}px,${dy}px) scale(1.04)`;
    for (const id of ids) {
      if (id === s.id) continue;
      const r = refs.current[id]?.getBoundingClientRect(); if (!r) continue;
      if (e.clientX > r.left && e.clientX < r.right && e.clientY > r.top && e.clientY < r.bottom) {
        const from = ids.indexOf(s.id), to = ids.indexOf(id);
        if (from !== to && s.lastTarget !== id) { s.lastTarget = id; snapshot(); const a = [...ids]; a.splice(from, 1); a.splice(to, 0, s.id); onReorder(a); }
        break;
      }
    }
    const sc = scrollEl?.current;
    if (sc) { const r = sc.getBoundingClientRect(); if (e.clientY < r.top + 70) sc.scrollBy(0, -10); else if (e.clientY > r.bottom - 70) sc.scrollBy(0, 10); }
  };
  const bind = (id) => ({
    ref: (el) => { refs.current[id] = el; },
    onPointerDown: (e) => {
      if (!enabled || e.button > 0) return;
      st.current = { id, pid: e.pointerId, x0: e.clientX, y0: e.clientY, active: false, lastTarget: null };
      if (hold) st.current.timer = setTimeout(start, hold);
    },
    onPointerMove: move,
    onPointerUp: finish,
    onPointerCancel: finish,
    onContextMenu: enabled ? (e) => e.preventDefault() : undefined,
  });
  return { bind, dragId };
}

/* ---------------- Calculations ---------------- */

const BOOK_MS = { unfold: 1200, fold: 1000 };
// Farkas (1994) facial index n–gn / zy–zy × 100, North American Caucasian adult men: 88.5 ± 5.1
const FI_NORM = { mean: 88.5, sd: 5.1 };
const fiLabel = (v) => v < 80 ? "Very short & wide" : v < 85 ? "Short & wide" : v < 90 ? "Balanced" : v < 95 ? "Long & narrow" : "Very long & narrow";
function useProjection(ceph, vsp, keys = VSP_NUMERIC, plan0 = DEFAULT_PLAN) {
  return useMemo(() => {
    const pl = normPlan(plan0);
    const naAns = num(ceph.naAns) ?? 0;
    const ansMe = num(ceph.ansMe) ?? 0;
    const hasRatio = [ceph.naAns, ceph.ansMe, ceph.bizyg].every((v) => num(v) > 0);
    const biz = hasRatio ? num(ceph.bizyg) : NaN;
    // anterior face height follows the vertical change at the incisors (impaction −, downgraft +);
    // a posterior-only change mainly rotates the mandible and is approximated as 0 here
    const vSign = pl.maxVert === "impact" ? -1 : pl.maxVert === "down" ? 1 : 0;
    const down = pl.maxRegion === "posterior" ? 0 : vSign * Math.abs(num(vsp.lfDown) ?? 0);
    const genV = (pl.chinVert === "shorten" ? -1 : pl.chinVert === "lengthen" ? 1 : 0) * Math.abs(num(vsp.genVert) ?? 0);
    const baseNaMe = hasRatio ? naAns + ansMe : NaN;
    const postAnsMe = ansMe + down + genV;
    const postNaMe = naAns + postAnsMe;
    const lfAdv = (pl.maxAP === "setback" ? -1 : pl.maxAP === "adv" ? 1 : 0) * Math.abs(num(vsp.lfAdv) ?? 0);
    const bRaw = num(vsp.bssoAdv) ?? 0;
    const bAdv = pl.lower === "adv" ? Math.abs(bRaw) : pl.lower === "setback" || pl.lower === "ivro" ? -Math.abs(bRaw) : pl.lower === "asym" ? bRaw : 0;
    const oj = num(ceph.overjet);
    const uim = num(ceph.uim);
    const exp = num(vsp.lfExp) ?? 0;
    return {
      hasRatio, baseNaMe, postAnsMe, postNaMe,
      baseFI: (baseNaMe / biz) * 100,
      postFI: (postNaMe / biz) * 100,
      biz,
      zBase: ((baseNaMe / biz) * 100 - FI_NORM.mean) / FI_NORM.sd,
      zPost: ((postNaMe / biz) * 100 - FI_NORM.mean) / FI_NORM.sd,
      needMean: (FI_NORM.mean / 100) * biz - baseNaMe,
      needLow: ((FI_NORM.mean - FI_NORM.sd) / 100) * biz - baseNaMe,
      upLowBase: ansMe / (naAns || 1),
      upLowPost: postAnsMe / (naAns || 1),
      lowerRatioBase: (ansMe / baseNaMe) * 100,
      lowerRatioPost: (postAnsMe / postNaMe) * 100,
      ojPost: oj === null ? null : oj + lfAdv - bAdv,
      uimPost: uim === null ? null : uim + exp,
      lim: num(ceph.lim),
      filled: keys.filter((k) => num(vsp[k]) !== null).length,
    };
  }, [ceph, vsp, keys, plan0]);
}

/* ---------------- Fold / unfold (Surface Duo & foldables) ---------------- */

// Returns hinge geometry when the window spans two side-by-side screens.
// Uses the Viewport Segments API (window.viewport.segments) and the legacy
// Duo-era window.getWindowSegments(); returns null on single screens.
function readSegments() {
  try {
    const segs = (window.viewport && window.viewport.segments) || (window.getWindowSegments && window.getWindowSegments());
    if (segs && segs.length === 2) {
      const [a, b] = [...segs].sort((p, q) => p.x - q.x);
      if (Math.abs(a.y - b.y) < 2 && b.x > a.x) {
        return { seg: a.width, hinge: Math.max(0, b.x - (a.x + a.width)) };
      }
    }
  } catch { /* API unavailable */ }
  return null;
}

const UNFOLD_CSS = `
:root{color-scheme:dark;
  --bg:16 16 18;--card:27 27 30;--well:39 39 43;--hover:50 50 55;--pill:62 62 69;--seg:30 30 34;--line:46 46 51;--chat:20 20 23;
  --ink:245 245 247;--ink2:218 218 223;--ink3:174 174 182;--mute:148 148 157;--faint:116 116 125;
  --acc:106 160 255;--good:70 205 145;--warn:240 184 82;--bad:255 116 112}
${["@media (prefers-color-scheme: light){:root:not([data-theme=dark])", ":root[data-theme=light]"].map((sel) => `${sel}{color-scheme:light;
  --bg:243 243 246;--card:255 255 255;--well:241 241 245;--hover:231 231 237;--pill:255 255 255;--seg:228 228 234;--line:226 226 232;
  --ink:22 22 26;--ink2:52 52 60;--ink3:88 88 98;--mute:108 108 119;--faint:142 142 153;--chat:255 255 255;
  --acc:36 99 235;--good:14 138 92;--warn:172 112 10;--bad:212 48 48}${sel.startsWith("@media") ? "}" : ""}`).join("\n")}
*{-webkit-user-select:none;user-select:none;-webkit-touch-callout:none;-webkit-tap-highlight-color:transparent}
input,textarea,[contenteditable],.sel,.sel *{-webkit-user-select:text;user-select:text;-webkit-touch-callout:default}
img{-webkit-user-drag:none}
html,body{background:rgb(var(--bg));transition:background-color .4s ease;height:100%;overflow:hidden;overscroll-behavior:none}
body{position:fixed;inset:0;width:100%}
.app-root{border-radius:var(--app-radius,0px);overflow:hidden}
.m-folded.app-root,.m-landscape.app-root,.m-portrait.app-root,.m-phone.app-root{--app-radius:26px}
html.gapmode,html.gapmode body{position:static!important;height:auto!important;overflow:hidden}
.sheet.max-h-\\[88dvh\\]{max-height:min(88dvh,calc(100dvh - env(safe-area-inset-top) - 8px))!important}.sheet.max-h-\\[92dvh\\]{max-height:min(92dvh,calc(100dvh - env(safe-area-inset-top) - 8px))!important}.sheet.max-h-\\[94dvh\\]{max-height:min(94dvh,calc(100dvh - env(safe-area-inset-top) - 8px))!important}
.sheet.chat-sheet{height:min(94dvh,calc(100dvh - env(safe-area-inset-top) - 8px))!important}
.card{box-shadow:0 1px 2px rgb(0 0 0/.04),0 6px 20px -8px rgb(0 0 0/.08)}
.seg-pill{box-shadow:0 1px 3px rgb(0 0 0/.18)}
.hdr-fade::after{content:"";position:absolute;left:0;right:0;top:100%;height:14px;pointer-events:none;background:linear-gradient(rgb(var(--bg)),rgb(var(--bg)/0))}
.rng{-webkit-appearance:none;appearance:none;background:transparent;height:36px;touch-action:pan-y;cursor:pointer}
.rng::-webkit-slider-runnable-track{height:10px;border-radius:99px;background:linear-gradient(90deg,rgb(var(--c)) var(--v),rgb(var(--well)) var(--v))}
.rng::-moz-range-track{height:10px;border-radius:99px;background:linear-gradient(90deg,rgb(var(--c)) var(--v),rgb(var(--well)) var(--v))}
.rng::-webkit-slider-thumb{-webkit-appearance:none;width:26px;height:26px;margin-top:-8px;border-radius:50%;background:#fff;box-shadow:0 1px 4px rgb(0 0 0/.35),0 0 0 .5px rgb(0 0 0/.08);transition:scale .15s}
.rng::-moz-range-thumb{width:26px;height:26px;border:0;border-radius:50%;background:#fff;box-shadow:0 1px 4px rgb(0 0 0/.35)}
.rng:active::-webkit-slider-thumb{scale:1.12}
.rng.unset{--v:0%!important}.rng.unset::-webkit-slider-thumb{background:rgb(var(--faint))}
.acc>summary::before{display:none!important}.acc .chev{transition:transform .2s}.acc[open] .chev{transform:rotate(180deg)}
.scroller{-webkit-overflow-scrolling:touch;overscroll-behavior-y:contain;scrollbar-width:none}.scroller::-webkit-scrollbar{display:none;width:0;height:0}
.thumb{position:fixed;width:2.5px;border-radius:3px;background:rgb(var(--ink)/.38);opacity:0;transition:opacity .35s ease;pointer-events:none;z-index:70}
.vclip{margin-right:-24px;padding-right:24px;clip-path:inset(0 24px 0 0)}
.hs{padding-bottom:22px!important;margin-bottom:-20px!important;clip-path:inset(-12px 0 20px 0)}.thumb.on{opacity:1;transition-duration:.1s}
::selection{background:rgb(var(--ink));color:rgb(var(--bg))}
input[type=date],input[type=datetime-local]{color-scheme:inherit;-webkit-appearance:none;appearance:none;display:block;min-width:0;max-width:100%}
input::-webkit-date-and-time-value{text-align:left;margin:0}
input::-webkit-datetime-edit{padding:0}
details>summary{list-style:none}details>summary::-webkit-details-marker{display:none}details>summary::before{content:'›';display:inline-block;margin-right:6px;transition:transform .2s}details[open]>summary::before{transform:rotate(90deg)}

/* ---- Unfold / fold: slow spring choreography (no splash) ---- */
:root{--spring:cubic-bezier(.32,.72,0,1);--spring-soft:cubic-bezier(.32,.72,0,1);--spring-u:cubic-bezier(.25,.8,.25,1);--spring-f:cubic-bezier(.25,.8,.25,1)}
@supports (animation-timing-function:linear(0,1)){:root{--spring:linear(0,0.0178,0.0645,0.1315,0.2113,0.2982,0.3873,0.4752,0.5591,0.6371,0.7082,0.7715,0.8269,0.8744,0.9144,0.9474,0.974,0.9949,1.0108,1.0224,1.0303,1.0353,1.0378,1.0384,1.0376,1.0356,1.033,1.0299,1.0265,1.0231,1.0197,1.0165,1.0136,1.0109,1.0085,1.0064,1.0046,1.0031,1.0019,1.0009,1.0001,0.9995,0.9991,0.9988,0.9986,0.9985,0.9985,0.9986,1);--spring-soft:linear(0,0.0305,0.1048,0.2025,0.3094,0.4162,0.5168,0.6078,0.6876,0.7557,0.8126,0.8592,0.8966,0.9262,0.949,0.9664,0.9792,0.9885,0.9951,0.9995,1.0023,1.004,1.0048,1.005,1.0049,1.0045,1.004,1.0035,1.003,1.0025,1.002,1.0016,1.0013,1.001,1.0007,1.0005,1);--spring-u:linear(0,0.014,0.0509,0.1039,0.1676,0.2377,0.3105,0.3836,0.4549,0.5229,0.5866,0.6455,0.6991,0.7473,0.7902,0.828,0.8609,0.8893,0.9136,0.9341,0.9512,0.9653,0.9769,0.9861,0.9935,0.9991,1.0034,1.0065,1.0086,1.01,1.0108,1.0111,1.011,1.0107,1.0101,1.0094,1.0087,1.0079,1.007,1.0062,1.0055,1.0048,1.0041,1.0035,1.0029,1.0024,1.002,1.0016,1.0013,1.001,1.0008,1.0006,1.0004,1.0003,1.0002,1.0001,1,1,0.9999,0.9999,1);--spring-f:linear(0,0.0184,0.0653,0.1303,0.2055,0.2852,0.3653,0.4427,0.5158,0.5832,0.6443,0.6991,0.7474,0.7897,0.8262,0.8576,0.8843,0.9068,0.9256,0.9412,0.9541,0.9646,0.9731,0.9799,0.9853,0.9896,0.9929,0.9954,0.9974,0.9988,0.9998,1.0005,1.001,1.0013,1.0015,1.0015,1.0015,1.0014,1.0014,1.0012,1.0011,1.001,1.0009,1.0008,1.0007,1.0006,1.0005,1.0004,1)}}
.unfold-run main{animation:stage 3.4s var(--spring-u) both;transform-origin:50% 40%}
@keyframes stage{from{transform:scale(.965)}to{transform:none}}
.unfold-run main>.tab-in>div>*{animation:uMove 3s var(--spring-u) both,uFade 1.7s cubic-bezier(.16,1,.3,1) both;will-change:transform,opacity}
.unfold-run main>.tab-in>div>*:nth-child(odd){transform-origin:100% 50%;--tx:64px;--ry:-12deg}
.unfold-run main>.tab-in>div>*:nth-child(even){transform-origin:0% 50%;--tx:-64px;--ry:12deg}
${[1,2,3,4,5,6,7,8].map((i)=>`.unfold-run main>.tab-in>div>*:nth-child(${i}){animation-delay:${(i-1)*140}ms}.fold-run main>.tab-in>div>*:nth-child(${i}){animation-delay:${(i-1)*110}ms}`).join("")}
@keyframes uMove{from{transform:perspective(1600px) translateX(var(--tx)) rotateY(var(--ry)) scale(.88)}to{transform:none}}
@keyframes uFade{0%{opacity:0}100%{opacity:1}}
.book-fx{position:fixed;inset:0;z-index:300;pointer-events:none;perspective:2200px;perspective-origin:50% 50%;background:rgb(var(--bg));overflow:hidden;contain:strict}
.book-clone,.book-clone *{animation:none!important;transition:none!important}
.book-clone{position:absolute!important;inset:0!important}
.bk-half,.bk-cover{position:absolute;inset:0;backface-visibility:hidden;-webkit-backface-visibility:hidden;will-change:transform;overflow:hidden}
.bk-l{clip-path:inset(0 50% 0 0);transform-origin:50% 50%;animation:bkL 1.2s cubic-bezier(.33,.6,.2,1) both}
.bk-r{clip-path:inset(0 0 0 50%);transform-origin:50% 50%;animation:bkR 1.2s cubic-bezier(.33,.6,.2,1) both}
@keyframes bkL{0%{transform:rotateY(84deg)}72%{transform:rotateY(-2.5deg)}100%{transform:rotateY(0)}}
@keyframes bkR{0%{transform:rotateY(-84deg)}72%{transform:rotateY(2.5deg)}100%{transform:rotateY(0)}}
.bk-shade{position:absolute;inset:0;pointer-events:none}
.bk-shade-l{background:linear-gradient(to right,rgba(0,0,0,.15) 0%,rgba(0,0,0,.7) 50%,transparent 50%);animation:bkShade 1.2s cubic-bezier(.33,.6,.2,1) both}
.bk-shade-r{background:linear-gradient(to left,rgba(0,0,0,.15) 0%,rgba(0,0,0,.7) 50%,transparent 50%);animation:bkShade 1.2s cubic-bezier(.33,.6,.2,1) both}
@keyframes bkShade{from{opacity:1}to{opacity:0}}
.bk-spine{position:absolute;top:0;bottom:0;left:50%;width:56px;transform:translateX(-50%);background:linear-gradient(to right,transparent,rgba(0,0,0,.45),transparent);animation:bkShade 1.3s ease-out both}
.bk-under{position:absolute;inset:0;background:linear-gradient(to right,rgb(var(--bg)) 0%,rgba(0,0,0,.35) 100%);animation:bkShade .95s ease-in both}
.bk-cover{transform-origin:0% 50%;animation:bkCover 1s cubic-bezier(.55,.05,.3,1) both;box-shadow:0 0 60px rgba(0,0,0,.5)}
@keyframes bkCover{0%{transform:rotateY(-86deg)}78%{transform:rotateY(1.8deg)}90%{transform:rotateY(-.6deg)}100%{transform:rotateY(0)}}
.bk-shade-cover{background:linear-gradient(to left,rgba(0,0,0,.75),rgba(0,0,0,.25));animation:bkShade 1s cubic-bezier(.55,.05,.3,1) both}
.booting .tab-in,.booting .tab-in>div>*,.booting .pop-item,.booting .blob-x,.booting .blob-y{animation:none!important}
.relayout main,.relayout header{animation:relay .45s cubic-bezier(.2,.8,.2,1) both}
@keyframes relay{from{opacity:.0;transform:scale(.985)}to{opacity:1;transform:none}}
.unfold-run .backdrop-blur,.fold-run .backdrop-blur,.unfold-run .backdrop-blur-xl,.fold-run .backdrop-blur-xl{-webkit-backdrop-filter:none;backdrop-filter:none}
.unfold-run header,.fold-run header{animation:hdr .9s var(--spring-f) both}
@keyframes hdr{from{opacity:0;transform:translateY(-10px)}to{opacity:1;transform:none}}
.fold-run main{animation:stageF 2.6s var(--spring-f) both;transform-origin:50% 30%}
@keyframes stageF{from{transform:scale(1.04)}to{transform:none}}
.fold-run main>.tab-in>div>*{animation:fMove 2.4s var(--spring-f) both,uFade 1.4s cubic-bezier(.16,1,.3,1) both;will-change:transform,opacity}
@keyframes fMove{from{transform:scale(1.07) translateY(-10px)}to{transform:none}}
/* ---- Tabs, menu, sheet ---- */
.tab-in{animation:tabIn .34s var(--spring) both}
@keyframes tabIn{from{opacity:0;transform:translateX(calc(var(--dir,1) * 18px)) scale(.985)}to{opacity:1;transform:none}}
.tab-in>div>*{animation:tabCard .4s var(--spring) both}
${[1,2,3,4,5,6,7,8].map((i)=>`.tab-in>div>*:nth-child(${i}){animation-delay:${(i-1)*16}ms}`).join("")}
@keyframes tabCard{from{opacity:0;transform:translateY(14px) scale(.97)}to{opacity:1;transform:none}}
.ind{transition:transform .5s var(--spring-soft),opacity .3s}
.chat-sheet{--card:var(--chat)}
.ai-dock{bottom:0}.m-phone .ai-dock{bottom:calc(env(safe-area-inset-bottom) + 50px)}.m-portrait .ai-dock{bottom:calc(env(safe-area-inset-bottom) + 72px)}
.ind{transition:transform .38s var(--spring),opacity .3s}
.blob-y{animation:blobY .55s var(--spring) both}@keyframes blobY{0%{transform:scale(.86,1.28)}100%{transform:none}}
.blob-x{animation:blobX .55s var(--spring) both}@keyframes blobX{0%{transform:scale(1.5,1)}100%{transform:none}}
/* hold-and-slide on the tab bar / rail (from My Music): it grows, names appear, a liquid lens follows the finger */
.lens{position:absolute;z-index:3;top:0;left:0;pointer-events:none;opacity:0;scale:.6;border-radius:999px;transition:opacity .15s ease,scale .3s var(--spring);will-change:transform;background:radial-gradient(closest-side,rgb(var(--ink)/.03),rgb(var(--ink)/.06) 75%,rgb(255 255 255/.16));box-shadow:inset 0 0 0 1px rgb(255 255 255/.45),inset 0 1px 0 rgb(255 255 255/.55),inset 0 6px 12px rgb(255 255 255/.14),inset 0 -6px 12px rgb(0 0 0/.1),0 10px 28px rgb(0 0 0/.28);-webkit-backdrop-filter:brightness(1.1);backdrop-filter:brightness(1.1)}
.is-scrub .lens{opacity:1;scale:1}
/* Windows desktop app: the header doubles as the title bar; window buttons sit at its right end */
.desk-app header.rail-pad{-webkit-app-region:drag;app-region:drag;min-height:49px;padding-right:150px!important}
.desk-app header.rail-pad button,.desk-app header.rail-pad input,.desk-app header.rail-pad a{-webkit-app-region:no-drag;app-region:no-drag}
.desk-app aside>div:first-child,.desk-app aside>div:nth-child(2){-webkit-app-region:drag;app-region:drag}
.is-scrub .ind{opacity:0!important}
.sb{transition:color .2s,transform .3s var(--spring),width .38s var(--spring-soft),height .38s var(--spring-soft),border-radius .38s var(--spring-soft)!important}
.sb-l{animation:sbl .3s ease both}@keyframes sbl{from{opacity:0;transform:translateY(4px)}to{opacity:1;transform:none}}
.rail{transition:padding .38s var(--spring-soft),gap .38s var(--spring-soft)}
button,a{transition-timing-function:cubic-bezier(.34,1.56,.64,1)}
.done-pill{bottom:calc(env(safe-area-inset-bottom) + 16px)}.m-phone .done-pill,.m-portrait .done-pill{bottom:calc(env(safe-area-inset-bottom) + 84px)}
.undo-pill{left:16px;bottom:calc(env(safe-area-inset-bottom) + 16px)}.m-desktop .undo-pill{left:264px}.m-phone .undo-pill,.m-portrait .undo-pill{bottom:calc(env(safe-area-inset-bottom) + 84px)}
.jiggle{animation:jig .3s ease-in-out infinite alternate}@keyframes jig{from{rotate:-.35deg}to{rotate:.35deg}}
.jiggle-i{animation:jigI .26s ease-in-out infinite alternate}@keyframes jigI{from{rotate:-3deg}to{rotate:3deg}}
.editing .tab-in,.editing .tab-in>div>*{animation:none}
.scrubbing .tab-in{animation:scrubIn .32s cubic-bezier(.2,.9,.25,1) both!important}.scrubbing .tab-in>div>*{animation:scrubCard .38s cubic-bezier(.2,.9,.25,1) both!important;animation-delay:0s!important}
@keyframes scrubIn{from{opacity:.25;transform:translateX(calc(var(--dir,1) * 14px)) scale(.99);filter:blur(2px)}to{opacity:1;transform:none;filter:blur(0)}}@keyframes scrubCard{from{transform:translateY(6px)}to{transform:none}}
.scrubbing .ind{transition:transform .38s var(--spring)}
.cal-grid{animation:calIn .45s var(--spring-soft) both}@keyframes calIn{from{opacity:0;transform:translateX(calc(var(--cdir,0) * 24px))}to{opacity:1;transform:none}}
.pop{animation:popIn .5s var(--spring) both}
.pop.closing{animation:popOut .16s cubic-bezier(.4,0,1,1) both}
@keyframes popIn{from{opacity:0;transform:scale(.6);filter:blur(8px)}to{opacity:1;transform:none;filter:blur(0)}}
@keyframes popOut{to{opacity:0;transform:scale(.92)}}
.pop-item{animation:popItem .4s var(--spring-soft) both}
@keyframes popItem{from{opacity:0;transform:translateY(4px)}to{opacity:1;transform:none}}
.scrim{animation:bgIn .25s ease both}.scrim.closing{animation:bgOut .28s ease both}
@keyframes bgIn{from{opacity:0}to{opacity:1}}@keyframes bgOut{to{opacity:0}}
.sheet{animation:sheetUp .46s var(--spring) backwards}
.sheet.closing{animation:sheetDown .3s cubic-bezier(.4,0,1,1) both}
@keyframes sheetUp{from{transform:translateY(100%)}to{transform:none}}
@keyframes sheetDown{from{transform:translateY(var(--dy,0px))}to{transform:translateY(105%)}}
@media(min-width:700px){@keyframes sheetUp{from{transform:translateY(24px) scale(.96);opacity:0}to{transform:none;opacity:1}}@keyframes sheetDown{to{transform:translateY(16px) scale(.97);opacity:0}}}
.expand{display:grid;grid-template-rows:0fr;transition:grid-template-rows .45s var(--spring-soft)}.expand.open{grid-template-rows:1fr}.expand>div{overflow:hidden}
.shimmer{background:linear-gradient(90deg,rgb(var(--line)/.6) 25%,rgb(var(--line)) 50%,rgb(var(--line)/.6) 75%);background-size:200% 100%;animation:shim 1.1s linear infinite}@keyframes shim{from{background-position:200% 0}to{background-position:-200% 0}}
.chk-pop{animation:chk .35s var(--spring) both}@keyframes chk{from{transform:scale(.4)}to{transform:none}}

/* ---- Spanned across the Duo hinge: one column per screen ---- */
.spanned aside{display:none!important}
.spanned .lg\\:pl-60{padding-left:0!important}
.spanned nav.tabbar{display:grid!important;column-gap:var(--hinge)}
.spanned .rail{display:none!important}
.m-folded .scrim,.m-landscape .scrim{padding-right:max(0px, env(safe-area-inset-right))}.m-landscape .scrim{padding-right:max(12px, env(safe-area-inset-right))}
.spanned .avoid-strip{margin-right:0}
.m-folded .rail-pad,.m-landscape .rail-pad{padding-right:max(66px, env(safe-area-inset-right))!important}.m-folded .rail-mar,.m-landscape .rail-mar{margin-right:max(66px, env(safe-area-inset-right))}.m-folded .rail-mar main,.m-landscape .rail-mar main{padding-right:12px!important}.spanned .rail-pad{padding-right:12px!important}.spanned .rail-mar{margin-right:0}
.spanned main{padding:12px!important;max-width:none!important}
.spanned main>.tab-in>div{grid-template-columns:minmax(0,1fr) minmax(0,1fr)!important;column-gap:calc(var(--hinge) + 24px)!important}
.spanned main>.tab-in>div>*{grid-column:span 1!important}
@media (prefers-reduced-motion:reduce){.sheet,.scrim,.pop,.pop-item,.tab-in,.tab-in *{animation:none!important}.ind{transition:none}}
`;

/* ============================================================ */

/* ===================== First-run setup guide ===================== */
const SETUP_CEPH_MAIN = ["Skeletal – sagittal", "Skeletal – vertical", "Dental", "Soft tissue & display"];
const SetupSeg = ({ value, onPick, opts }) => (
  <div className="flex flex-wrap gap-1.5">
    {opts.map(([k, l]) => <button key={k} onClick={() => onPick(k)} className={`h-9 px-3.5 rounded-full border text-[13px] transition-colors active:scale-95 ${value === k ? "bg-[rgb(var(--ink))] text-[rgb(var(--bg))] border-transparent font-medium" : "border-transparent bg-[rgb(var(--well))] text-[rgb(var(--ink2))]"}`}>{l}</button>)}
  </div>
);
const SetupChecks = ({ values, onToggle, opts }) => (
  <div className="flex flex-wrap gap-1.5">
    {opts.map(([k, l]) => { const on = values.includes(k); return <button key={k} onClick={() => onToggle(k)} className={`min-h-[36px] px-3 py-1.5 rounded-full border text-[13px] text-left inline-flex items-center gap-1.5 transition-colors active:scale-95 ${on ? "bg-[rgb(var(--ink)/0.08)] border-[rgb(var(--ink))] text-[rgb(var(--ink))]" : "border-[rgb(var(--line))] text-[rgb(var(--ink2))]"}`}>{on && <Check size={13} />}{l}</button>; })}
  </div>
);
const SetupLabel = ({ children, sub }) => <div className="mt-4 mb-2"><div className="text-[13px] font-medium text-[rgb(var(--mute))]">{children}</div>{sub && <div className="text-[12px] text-[rgb(var(--faint))]">{sub}</div>}</div>;
const SetupChoice = ({ value, onPick, opts }) => (
  <div className="space-y-1.5">
    {opts.map(([k, l, sub]) => {
      const on = value === k;
      return (
        <button key={k} onClick={() => onPick(k)} className={`w-full text-left min-h-[48px] px-3.5 py-2.5 rounded-2xl border flex items-center gap-3 transition-colors active:scale-[0.99] ${on ? "border-[rgb(var(--ink))] bg-[rgb(var(--ink)/0.06)]" : "border-[rgb(var(--line))]"}`}>
          <span className={`w-5 h-5 rounded-full border-2 shrink-0 flex items-center justify-center ${on ? "border-[rgb(var(--ink))]" : "border-[rgb(var(--faint))]"}`}>{on && <span className="w-2.5 h-2.5 rounded-full bg-[rgb(var(--ink))]" />}</span>
          <span className="min-w-0"><span className="block text-[14px] text-[rgb(var(--ink))]">{l}</span>{sub && <span className="block text-[12px] text-[rgb(var(--mute))]">{sub}</span>}</span>
        </button>
      );
    })}
  </div>
);
const SetupNum = ({ label, value, onChange, unit = "mm", note, flag }) => (
  <label className="flex items-center gap-3 min-h-[52px] px-3.5 py-1.5 rounded-2xl bg-[rgb(var(--well))]">
    <span className="flex-1 min-w-0"><span className="block text-[14px] text-[rgb(var(--ink2))]">{label}</span>{note && <span className="block text-[12px] text-[rgb(var(--mute))]">{note}</span>}{flag && <span className="block text-[12px] text-[rgb(var(--warn))]">{flag}</span>}</span>
    <input inputMode="decimal" value={value ?? ""} onChange={(e) => onChange(e.target.value)} placeholder="—" className="w-20 h-9 px-2 rounded-xl bg-[rgb(var(--well))] border border-transparent text-right font-mono text-[15px] text-[rgb(var(--ink))] outline-none focus:border-[rgb(var(--acc))]" />
    <span className="w-7 text-[12px] text-[rgb(var(--mute))]">{unit}</span>
  </label>
);

function SetupGuide({ s, onFinish, onClose, firstRun }) {
  const [step, setStep] = useState(0);
  const [dir, setDir] = useState(1);
  const [date, setDate] = useState((s.surgeryDate || "").slice(0, 10));
  const [plan, setPlanRaw] = useState(normPlan(s.plan));
  const setPlan = (f) => setPlanRaw((p) => normPlan(typeof f === "function" ? f(p) : f));
  const up = (k) => (v) => setPlan((p) => ({ ...p, [k]: v }));
  const toggleFeat = (k) => setPlan((p) => ({ ...p, features: p.features.includes(k) ? p.features.filter((x) => x !== k) : [...p.features, k] }));
  const [ceph, setCeph] = useState({ ...s.ceph });
  const [moreCeph, setMoreCeph] = useState(false);
  const [vsp, setVsp] = useState({ ...s.vsp });
  const lastKg = [...(s.weights || [])].sort((a, b) => a.date.localeCompare(b.date)).pop()?.kg;
  const [kg, setKg] = useState(lastKg != null ? String(lastKg) : "");
  const [target, setTarget] = useState(s.targetWeight != null ? String(s.targetWeight) : "");
  const STEPS = ["Welcome", "Diagnosis", "Surgery", "Measurements", "Movements", "Weight", "Done"];
  const go = (d) => { setDir(d); setStep((x) => Math.max(0, Math.min(STEPS.length - 1, x + d))); };
  const sections = vspFor(plan);
  const finish = () => {
    // clear movement values for procedures that are no longer in the plan
    const keep = new Set(sections.flatMap((sec) => sec.fields.map((f) => f.key)));
    const vspClean = Object.fromEntries(Object.entries(vsp).map(([k, v]) => [k, keep.has(k) ? v : ""]));
    const cephOut = { ...ceph, ...(String(ceph.anb ?? "").trim() === "" && autoAnb !== null ? { anb: autoAnb.toFixed(1) } : {}) };
    onFinish({ surgeryDate: date ? `${date}T00:00` : s.surgeryDate, plan, ceph: cephOut, vsp: vspClean, kg: parseFloat(String(kg).replace(",", ".")), target: parseFloat(String(target).replace(",", ".")) });
  };
  const H = ({ title, sub }) => (<div className="mb-4"><h2 className="text-[22px] leading-7 font-semibold text-[rgb(var(--ink))]">{title}</h2>{sub && <p className="mt-1.5 text-[14px] leading-relaxed text-[rgb(var(--ink3))]">{sub}</p>}</div>);
  const autoAnb = num(ceph.sna) !== null && num(ceph.snb) !== null ? num(ceph.sna) - num(ceph.snb) : null;
  const lafh = num(ceph.naAns) !== null && num(ceph.ansMe) !== null ? (num(ceph.ansMe) / (num(ceph.naAns) + num(ceph.ansMe))) * 100 : null;
  const body = [
    <div key="w">
      <div className="flex items-center gap-3 mb-5"><img src={SKULL} alt="" className="h-12 w-auto" /><div><div className="text-[13px] text-[rgb(var(--mute))]">Welcome to</div><div className="text-[24px] font-semibold text-[rgb(var(--ink))] leading-7">My Bimax</div></div></div>
      <p className="text-[14px] leading-relaxed text-[rgb(var(--ink3))]">A few quick questions set up the app for your surgery: which jaws are operated, your measurements and your weight. Everything stays on this phone, and you can change any answer later.</p>
      <div className="mt-6"><div className="text-[13px] font-medium text-[rgb(var(--ink2))] mb-1.5">Surgery date or start of surgical window</div>
        <input type="date" value={date} onChange={(e) => setDate(e.target.value)} className="w-full h-12 px-3.5 rounded-2xl bg-[rgb(var(--card))] border border-[rgb(var(--line))] text-[15px] text-[rgb(var(--ink))] outline-none focus:border-[rgb(var(--acc))]" />
        <p className="mt-1.5 text-[12px] text-[rgb(var(--mute))]">Not booked yet? Pick your best estimate; the countdown can be edited anytime.</p></div>
    </div>,
    <div key="dx">
      <H title="Diagnosis" sub="What your orthodontist or surgeon described. It frames the plan and the AI's answers. Not sure? Pick the closest." />
      <SetupLabel>Skeletal class</SetupLabel>
      <SetupChoice value={plan.dx} onPick={up("dx")} opts={PLAN_OPTS.dx} />
      <SetupLabel>Vertical pattern</SetupLabel>
      <SetupChoice value={plan.vpat} onPick={up("vpat")} opts={PLAN_OPTS.vpat} />
      <SetupLabel sub="Select all that apply">Also present</SetupLabel>
      <SetupChecks values={plan.features} onToggle={toggleFeat} opts={PLAN_OPTS.features} />
    </div>,
    <div key="s">
      <H title="Planned surgery" sub="Options are listed from most to least common. You can change everything later." />
      <div className="mb-1 inline-flex items-center gap-2 h-8 px-3 rounded-full bg-[rgb(var(--acc)/0.12)] text-[13px] font-medium text-[rgb(var(--acc))]"><Bone size={14} />{planLabel(plan)}</div>
      <SetupLabel>Upper jaw (maxilla)</SetupLabel>
      <SetupChoice value={plan.upper} onPick={up("upper")} opts={PLAN_OPTS.upper} />
      {plan.upper !== "none" && (
        <div className="mt-2 ml-2 pl-3 border-l-2 border-[rgb(var(--line))] space-y-3">
          <div><div className="text-[12px] text-[rgb(var(--mute))] mb-1.5">Front–back</div><SetupSeg value={plan.maxAP} onPick={up("maxAP")} opts={PLAN_OPTS.maxAP} /></div>
          <div><div className="text-[12px] text-[rgb(var(--mute))] mb-1.5">Vertical</div><SetupSeg value={plan.maxVert} onPick={(v) => setPlan((p) => ({ ...p, maxVert: v, maxRegion: v === "none" ? p.maxRegion : PLAN_OPTS.region[v][0][0] }))} opts={PLAN_OPTS.maxVert} />
            {plan.maxVert !== "none" && <p className="mt-1 text-[12px] text-[rgb(var(--mute))]">{optLabel(PLAN_OPTS.maxVert, plan.maxVert) && PLAN_OPTS.maxVert.find((o) => o[0] === plan.maxVert)[2]}</p>}</div>
          {plan.maxVert !== "none" && <div><div className="text-[12px] text-[rgb(var(--mute))] mb-1.5">{optLabel(PLAN_OPTS.maxVert, plan.maxVert)} where</div><SetupChoice value={plan.maxRegion} onPick={up("maxRegion")} opts={PLAN_OPTS.region[plan.maxVert]} /></div>}
        </div>
      )}
      <SetupLabel>Lower jaw (mandible)</SetupLabel>
      <SetupChoice value={plan.lower} onPick={up("lower")} opts={PLAN_OPTS.lower} />
      {plan.lower !== "none" && <label className="mt-2 flex items-center gap-3 min-h-[44px] px-3.5 rounded-2xl bg-[rgb(var(--well))]"><span className="flex-1 text-[13px] text-[rgb(var(--ink2))]">Fixation (optional)</span><input value={plan.fixation || ""} onChange={(e) => setPlan((p) => ({ ...p, fixation: e.target.value }))} placeholder="e.g. plates and screws" className="w-40 h-9 px-2.5 rounded-xl bg-[rgb(var(--well))] border border-transparent text-[14px] text-[rgb(var(--ink))] outline-none" /></label>}
      <SetupLabel>Chin (genioplasty)</SetupLabel>
      <div className="space-y-3">
        <div><div className="text-[12px] text-[rgb(var(--mute))] mb-1.5">Front–back</div><SetupSeg value={plan.chinAP} onPick={up("chinAP")} opts={PLAN_OPTS.chinAP} /></div>
        <div><div className="text-[12px] text-[rgb(var(--mute))] mb-1.5">Vertical</div><SetupSeg value={plan.chinVert} onPick={up("chinVert")} opts={PLAN_OPTS.chinVert} /></div>
        <SetupChecks values={plan.chinCenter ? ["c"] : []} onToggle={() => setPlan((p) => ({ ...p, chinCenter: !p.chinCenter }))} opts={[["c", "Centering (asymmetry)"]]} />
      </div>
      <SetupLabel>Adjuncts</SetupLabel>
      <SetupChecks values={plan.implants ? ["imp"] : []} onToggle={() => setPlan((p) => ({ ...p, implants: !p.implants }))} opts={[["imp", "Custom implants (e.g. PEEK cheekbone / jaw angle)"]]} />
    </div>,
    <div key="m">
      <H title="Cephalometric measurements" sub="From your lateral ceph X-ray report. These are the standard values used to diagnose Class II and III. Fill in what you have; reference values are shown under each field." />
      {SETUP_CEPH_MAIN.map((g) => (
        <div key={g} className="mb-5">
          <div className="text-[13px] font-semibold text-[rgb(var(--ink))] mb-2">{g}</div>
          <div className="space-y-2">{DEFAULT_CEPH.filter((c) => c.group === g).map((d) => {
            const v = num(ceph[d.key]);
            let flag = null;
            if (v !== null) {
              if (d.key === "anb" || d.key === "_anb") flag = v > 4 ? "Class II range" : v < 0 ? "Class III range" : null;
              if (d.key === "wits") flag = v > 2 ? "Class II tendency" : v < -3 ? "Class III tendency" : null;
              if (d.key === "snmp") flag = v > 37 ? "High angle (long face)" : v < 27 ? "Low angle (short face)" : null;
              if (d.key === "fma") flag = v > 30 ? "High angle" : v < 20 ? "Low angle" : null;
              if (d.key === "overjet") flag = v > 4 ? "Increased (Class II)" : v < 0 ? "Reverse overjet (Class III)" : null;
              if (d.key === "deepbite") flag = v > 4 ? "Deep bite" : v < 0 ? "Open bite" : null;
            }
            return <SetupNum key={d.key} label={d.label} unit={d.unit} note={d.key === "anb" && autoAnb !== null && String(ceph.anb ?? "").trim() === "" ? `${d.norm} · auto: ${autoAnb.toFixed(1)}°` : d.norm} flag={flag} value={ceph[d.key]} onChange={(val) => setCeph((c) => ({ ...c, [d.key]: val }))} />;
          })}</div>
          {g === "Skeletal – vertical" && lafh !== null && <p className="mt-1.5 text-[12px] text-[rgb(var(--mute))]">Lower face = {lafh.toFixed(0)} % of total face height (typical ≈ 55 %)</p>}
        </div>
      ))}
      <button onClick={() => setMoreCeph((v) => !v)} className="h-10 px-1 inline-flex items-center gap-1.5 text-[13px] text-[rgb(var(--acc))]">{moreCeph ? "Hide arch widths & facial proportions" : "Arch widths & facial proportions"}<ChevronRight size={14} className={`transition-transform ${moreCeph ? "rotate-90" : ""}`} /></button>
      {moreCeph && ["Arch widths & lengths", "Facial proportions (aesthetic)"].map((g) => (
        <div key={g} className="mt-2 mb-4">
          <div className="text-[13px] font-semibold text-[rgb(var(--ink))] mb-2">{g}</div>
          {g === "Facial proportions (aesthetic)" && <p className="mb-2 text-[12px] text-[rgb(var(--mute))]">Only used for the facial height-to-width ratio card. Surgeons don't use it to diagnose or plan jaw movements.</p>}
          <div className="space-y-2">{DEFAULT_CEPH.filter((c) => c.group === g).map((d) => {
            const v = num(ceph[d.key]);
            let flag = null;
            if (v !== null) {
              if (d.key === "anb" || d.key === "_anb") flag = v > 4 ? "Class II range" : v < 0 ? "Class III range" : null;
              if (d.key === "wits") flag = v > 2 ? "Class II tendency" : v < -3 ? "Class III tendency" : null;
              if (d.key === "snmp") flag = v > 37 ? "High angle (long face)" : v < 27 ? "Low angle (short face)" : null;
              if (d.key === "fma") flag = v > 30 ? "High angle" : v < 20 ? "Low angle" : null;
              if (d.key === "overjet") flag = v > 4 ? "Increased (Class II)" : v < 0 ? "Reverse overjet (Class III)" : null;
              if (d.key === "deepbite") flag = v > 4 ? "Deep bite" : v < 0 ? "Open bite" : null;
            }
            return <SetupNum key={d.key} label={d.label} unit={d.unit} note={d.key === "anb" && autoAnb !== null && String(ceph.anb ?? "").trim() === "" ? `${d.norm} · auto: ${autoAnb.toFixed(1)}°` : d.norm} flag={flag} value={ceph[d.key]} onChange={(val) => setCeph((c) => ({ ...c, [d.key]: val }))} />;
          })}</div>
        </div>
      ))}
    </div>,
    <div key="v">
      <H title="Planned movements" sub="The millimetres from your virtual surgical plan (VSP). Usually you get these a few weeks before surgery, so it's fine to skip this now." />
      {sections.length === 0 ? <p className="text-[14px] text-[rgb(var(--mute))]">No procedures selected.</p> : (
        <div className="space-y-5">
          {sections.map((sec) => (
            <div key={sec.id}>
              <div className="text-[14px] font-semibold text-[rgb(var(--ink))]">{sec.title}</div>
              <div className="text-[12px] text-[rgb(var(--mute))] mb-2">{sec.sub}</div>
              <div className="space-y-2">
                {sec.fields.map((f) => f.type === "mm"
                  ? <SetupNum key={f.key} label={f.label} note={f.note} value={vsp[f.key]} onChange={(v) => setVsp((x) => ({ ...x, [f.key]: v }))} />
                  : <label key={f.key} className="block px-3.5 py-2.5 rounded-2xl bg-[rgb(var(--well))]"><span className="block text-[14px] text-[rgb(var(--ink2))] mb-1.5">{f.label}</span><input value={vsp[f.key] ?? ""} onChange={(e) => setVsp((x) => ({ ...x, [f.key]: e.target.value }))} placeholder="Notes" className="w-full h-9 px-2.5 rounded-xl bg-[rgb(var(--well))] border border-transparent text-[14px] text-[rgb(var(--ink))] outline-none" /></label>)}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>,
    <div key="k">
      <H title="Weight" sub="Most people lose a few kilos after jaw surgery, so it helps to build a small reserve beforehand. The app tracks your progress toward a pre-op target." />
      <div className="space-y-2">
        <SetupNum label="Current weight" unit="kg" value={kg} onChange={setKg} />
        <SetupNum label="Pre-op target" unit="kg" value={target} onChange={setTarget} />
      </div>
    </div>,
    <div key="d">
      <div className="w-14 h-14 rounded-full bg-[rgb(var(--good)/0.15)] flex items-center justify-center mb-4"><Check size={28} className="text-[rgb(var(--good))]" /></div>
      <H title="You're all set" sub="Here's what the app will track. Change any of it later from ··· → Setup guide, or directly on each tab." />
      <div className="rounded-2xl bg-[rgb(var(--well))] divide-y divide-[rgb(var(--line))]">
        {[["Diagnosis", dxText(plan)], ["Surgery", planLabel(plan)], ["Procedures", planText(plan)], ["Date", date || "—"], ["Face height", ceph.naAns && ceph.ansMe ? `${(parseFloat(ceph.naAns) + parseFloat(ceph.ansMe)).toFixed(0)} mm` : "—"], ["Movements", `${sections.flatMap((x) => x.fields.filter((f) => f.type === "mm")).filter((f) => String(vsp[f.key] ?? "").trim() !== "").length} entered`], ["Weight", kg ? `${kg} kg → ${target || "—"} kg` : "—"]].map(([k, v]) => (
          <div key={k} className="flex gap-3 px-3.5 py-2.5 text-[13px]"><span className="w-24 shrink-0 text-[rgb(var(--mute))]">{k}</span><span className="min-w-0 text-[rgb(var(--ink2))]">{v}</span></div>
        ))}
      </div>
    </div>,
  ];
  const last = step === STEPS.length - 1;
  return (
    <div className="fixed inset-0 z-[90] bg-[rgb(var(--bg))] flex flex-col" style={{ paddingTop: "env(safe-area-inset-top)", paddingBottom: "env(safe-area-inset-bottom)", paddingLeft: "env(safe-area-inset-left)", paddingRight: "max(0px, env(safe-area-inset-right))" }}>
      <div className="shrink-0 flex items-center gap-3 px-5 h-14 max-w-xl w-full mx-auto">
        <div className="flex-1 flex gap-1.5">{STEPS.map((x, i) => <span key={x} className={`h-1.5 flex-1 rounded-full transition-colors duration-300 ${i <= step ? "bg-[rgb(var(--ink))]" : "bg-[rgb(var(--line))]"}`} />)}</div>
        {!firstRun && <button onClick={onClose} aria-label="Close setup" className="w-9 h-9 rounded-full bg-[rgb(var(--card))] border border-[rgb(var(--line))] flex items-center justify-center"><X size={16} /></button>}
      </div>
      <div className="scroller sel flex-1 min-h-0 overflow-y-auto overscroll-contain">
        <div key={step} className="tab-in max-w-xl mx-auto px-5 pt-3 pb-8" style={{ "--dir": dir }}>{body[step]}</div>
      </div>
      <div className="shrink-0 max-w-xl w-full mx-auto px-5 pt-2 pb-3 flex items-center gap-2">
        {step > 0 && !last && <button onClick={() => go(-1)} className="h-12 px-5 rounded-full bg-[rgb(var(--well))] text-[15px] text-[rgb(var(--ink2))] active:scale-95 transition-transform">Back</button>}
        {(step === 3 || step === 4 || step === 5) && <button onClick={() => go(1)} className="h-12 px-4 text-[14px] text-[rgb(var(--mute))]">Skip</button>}
        <button onClick={() => (last ? finish() : go(1))} className="ml-auto h-12 px-6 rounded-full bg-[rgb(var(--ink))] text-[rgb(var(--bg))] text-[15px] font-semibold inline-flex items-center gap-1.5 active:scale-95 transition-transform">{step === 0 ? "Get started" : last ? "Start using My Bimax" : "Continue"}{!last && <ChevronRight size={17} />}</button>
      </div>
    </div>
  );
}

/* Two panes you can drag between with a finger (iOS-style paging): the content follows
   the finger, the segmented pill tracks the drag, and it settles with a spring. */
function SwipePanes({ index, onIndex, items, panes }) {
  const wrap = useRef(null), track = useRef(null), pill = useRef(null);
  const p0 = useRef(null), p1 = useRef(null);
  const paneRef = [p0, p1];
  const idx = useRef(index); idx.current = index;
  const [h, setH] = useState(null);
  const [live, setLive] = useState(false); // both panes visible (dragging / settling)
  const liveTimer = useRef(null);
  const dragging = useRef(false);

  const settleMs = useRef(520);
  const place = (dx, anim) => {
    const tr = track.current, pl = pill.current, W = wrap.current?.offsetWidth || 1;
    // gentle ease-out that starts at about finger speed and glides to rest
    const ease = `transform ${settleMs.current}ms cubic-bezier(.22,.8,.26,1)`;
    if (tr) { tr.style.transition = anim ? ease : "none"; tr.style.transform = `translate3d(calc(${-idx.current} * (100% + 20px) + ${dx}px),0,0)`; }
    if (pl) { const p = Math.max(0, Math.min(1, idx.current - dx / W)); pl.style.transition = anim ? ease : "none"; pl.style.transform = `translateX(${p * 100}%)`; }
  };
  const measure = (both) => {
    const a = p0.current?.offsetHeight || 0, b = p1.current?.offsetHeight || 0;
    setH(both ? Math.max(a, b) : idx.current ? b : a);
  };
  const wake = (ms = 650) => { clearTimeout(liveTimer.current); setLive(true); liveTimer.current = setTimeout(() => { if (!dragging.current) { setLive(false); measure(false); } }, ms); };

  // settle on index changes (tap on the pill or a finished swipe)
  const mounted = useRef(false);
  useLayoutEffect(() => {
    if (!mounted.current) { mounted.current = true; place(0, false); measure(false); return; }
    place(0, true); measure(true); wake(settleMs.current + 150); settleMs.current = 520;
  }, [index]); // eslint-disable-line
  // follow content height changes of the visible pane
  useLayoutEffect(() => {
    if (typeof ResizeObserver === "undefined") return;
    const ro = new ResizeObserver(() => { if (!dragging.current) measure(false); });
    [p0, p1].forEach((r) => r.current && ro.observe(r.current));
    return () => ro.disconnect();
  }, []); // eslint-disable-line

  useEffect(() => {
    const el = wrap.current; if (!el) return;
    let st = null;
    const start = (e) => {
      if (e.touches.length !== 1 || e.target.closest?.("input, textarea, select, .hs, [data-noswipe], .sel-drag")) { st = null; return; }
      const t = e.touches[0]; st = { x: t.clientX, y: t.clientY, t: performance.now(), lock: null, dx: 0, samples: [] };
    };
    const move = (e) => {
      if (!st) return;
      const t = e.touches[0], dx = t.clientX - st.x, dy = t.clientY - st.y;
      if (!st.lock) {
        if (Math.abs(dx) > 8 && Math.abs(dx) > Math.abs(dy) * 1.15) { st.lock = "x"; st.x = t.clientX; dragging.current = true; clearTimeout(liveTimer.current); setLive(true); measure(true); }
        else if (Math.abs(dy) > 8) { st = null; return; }
        else return;
      }
      e.preventDefault();
      let d = t.clientX - st.x;
      if ((idx.current === 0 && d > 0) || (idx.current === 1 && d < 0)) d = d / (1 + Math.abs(d) / 90); // rubber band at the ends
      st.dx = d;
      const now = performance.now(); st.samples.push([now, t.clientX]);
      while (st.samples.length > 2 && now - st.samples[0][0] > 90) st.samples.shift();
      if (!st.raf) st.raf = requestAnimationFrame(() => { if (st) { st.raf = 0; place(st.dx, false); } });
    };
    const end = () => {
      if (!st || st.lock !== "x") { st = null; return; }
      cancelAnimationFrame(st.raf);
      const W = el.offsetWidth || 1, d = st.dx, sa = st.samples[0], sb = st.samples[st.samples.length - 1];
      const v = sa && sb && sb[0] > sa[0] ? (sb[1] - sa[1]) / (sb[0] - sa[0]) : 0; // px/ms over the last ~90 ms
      dragging.current = false;
      const target = d < 0 || v < -0.35 ? 1 : 0;
      const go = target !== idx.current && (Math.abs(d) > W * 0.2 || Math.abs(v) > 0.35);
      // duration from the distance left and how fast the finger was moving: never abrupt
      const left = go ? W + 20 - Math.abs(d) : Math.abs(d);
      settleMs.current = Math.round(Math.max(560, Math.min(900, (left / Math.max(0.5, Math.abs(v))) * 1.8)));
      st = null;
      if (go) onIndex(target); else { place(0, true); wake(settleMs.current + 150); settleMs.current = 520; }
    };
    el.addEventListener("touchstart", start, { passive: true });
    el.addEventListener("touchmove", move, { passive: false });
    el.addEventListener("touchend", end); el.addEventListener("touchcancel", end);
    return () => { el.removeEventListener("touchstart", start); el.removeEventListener("touchmove", move); el.removeEventListener("touchend", end); el.removeEventListener("touchcancel", end); };
  }, [onIndex]); // eslint-disable-line

  return (
    <div>
      <div className="relative grid grid-cols-2 p-1 mb-4 rounded-[16px] bg-[rgb(var(--seg))] max-w-md">
        <div ref={pill} className="absolute top-1 bottom-1 left-1 w-[calc(50%-4px)] seg-pill rounded-[12px] bg-[rgb(var(--pill))]" />
        {items.map(([l, Ic], i) => (
          <button key={l} onClick={() => onIndex(i)} className={`relative h-10 rounded-[12px] text-[14px] font-medium inline-flex items-center justify-center gap-1.5 transition-colors duration-300 ${index === i ? "text-[rgb(var(--ink))]" : "text-[rgb(var(--ink3))]"}`}>{Ic ? <Ic size={15} /> : null}{l}</button>
        ))}
      </div>
      <div ref={wrap} className="relative [overflow:clip]" style={{ height: h ?? "auto" }}>
        <div ref={track} className="flex items-start gap-5 will-change-transform">
          {panes.map((node, i) => (
            <div key={i} ref={paneRef[i]} aria-hidden={i !== index} className="w-full shrink-0 min-w-0" style={{ visibility: i === index || live ? "visible" : "hidden" }}>{node}</div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ================================================================
   Recovery (check-in, numbness map, swelling photos, before/after)
   and Trip & costs (trip planner, packing, surgeon questions, costs, insurance)
   Photos live in IndexedDB on this device; everything else in app state.
   ================================================================ */

const addDays = (d, n) => { const x = new Date(d + "T12:00"); x.setDate(x.getDate() + n); return localDate(x); };
const fmtDay = (d, wd = true) => new Date(d + "T12:00").toLocaleDateString(LOC(), wd ? { weekday: "short", day: "numeric", month: "short" } : { day: "numeric", month: "short", year: "numeric" });
const dayDiff = (a, b) => Math.round((new Date(b + "T12:00") - new Date(a + "T12:00")) / 864e5);
const money = (n, cur = "SEK") => { try { return new Intl.NumberFormat(LOC(), { style: "currency", currency: cur, maximumFractionDigits: 0 }).format(n || 0); } catch { return `${Math.round(n || 0)} ${cur}`; } };
const opLabel = (d, surgeryDay) => { if (!surgeryDay) return ""; const n = dayDiff(surgeryDay, d); return n >= 0 ? `Day ${n}` : `${-n}d pre-op`; };

/* ---- photo storage ---- */
let photoDbP = null;
const photoDb = () => photoDbP || (photoDbP = new Promise((res, rej) => {
  const r = indexedDB.open("my-bimax-photos", 1);
  r.onupgradeneeded = () => r.result.createObjectStore("p");
  r.onsuccess = () => res(r.result);
  r.onerror = () => { photoDbP = null; rej(r.error); };
}));
const photoTx = (mode, fn) => photoDb().then((db) => new Promise((res, rej) => {
  const t = db.transaction("p", mode); const req = fn(t.objectStore("p"));
  t.oncomplete = () => res(req ? req.result : undefined); t.onerror = () => rej(t.error);
}));
const photoPut = (k, b) => photoTx("readwrite", (st) => st.put(b, k));
const photoGet = (k) => photoTx("readonly", (st) => st.get(k));
const photoDel = (k) => photoTx("readwrite", (st) => st.delete(k));
const PHOTO_URLS = new Map();
function usePhotoUrl(id) {
  const [u, setU] = useState(() => (id && PHOTO_URLS.get(id)) || null);
  useEffect(() => {
    if (!id) { setU(null); return; }
    if (PHOTO_URLS.has(id)) { setU(PHOTO_URLS.get(id)); return; }
    let live = true;
    photoGet(id).then((b) => { if (!b) return; const url = URL.createObjectURL(b); PHOTO_URLS.set(id, url); if (live) setU(url); }).catch(() => {});
    return () => { live = false; };
  }, [id]);
  return u;
}
const PhotoImg = ({ id, className = "", style }) => {
  const u = usePhotoUrl(id);
  return u ? <img src={u} alt="" draggable={false} className={className} style={style} /> : <div className={className + " bg-[rgb(var(--bg))]"} style={style} />;
};
// every photo is stored as a 3:4 portrait, 900×1200, so photos line up for the timelapse and the compare view
const toBlob34 = (src, sw, sh, mirror) => {
  const W = 900, H = 1200, c = document.createElement("canvas"); c.width = W; c.height = H;
  const g = c.getContext("2d"), ar = 3 / 4;
  let cw = sw, ch = sh; if (sw / sh > ar) cw = sh * ar; else ch = sw / ar;
  if (mirror) { g.translate(W, 0); g.scale(-1, 1); }
  g.drawImage(src, (sw - cw) / 2, (sh - ch) / 2, cw, ch, 0, 0, W, H);
  return new Promise((res) => c.toBlob(res, "image/jpeg", 0.85));
};
const fileToBlob34 = (file) => new Promise((res, rej) => {
  const url = URL.createObjectURL(file), im = new Image();
  im.onload = () => toBlob34(im, im.naturalWidth, im.naturalHeight, false).then((b) => { URL.revokeObjectURL(url); res(b); });
  im.onerror = () => { URL.revokeObjectURL(url); rej(new Error("Couldn't read that image")); };
  im.src = url;
});

const savePhoto = async (set, blob, date, angle) => {
  const id = uid();
  await photoPut(id, blob);
  try { navigator.storage?.persist?.(); } catch {}
  set((p) => ({ photos: [...(p.photos || []), { id, date, angle, t: Date.now() }] }));
  return id;
};
const PHOTO_ANGLES = [["front", "Front"], ["left", "Left side"], ["right", "Right side"]];

/* ---- camera with a ghost of the previous photo, so every day's photo is taken from the same angle ---- */
function PhotoCam({ ghostId, angleLabel, onShot, onClose, onImport }) {
  const vid = useRef(null);
  const [facing, setFacing] = useState("user");
  const [err, setErr] = useState("");
  const [ghost, setGhost] = useState(0.35);
  const [timer, setTimer] = useState(false);
  const [count, setCount] = useState(0);
  const [busy, setBusy] = useState(false);
  const ghostUrl = usePhotoUrl(ghostId);
  useEffect(() => {
    let stream, dead = false;
    (async () => {
      try {
        stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: facing, width: { ideal: 1440 }, height: { ideal: 1920 } }, audio: false });
        if (dead) { stream.getTracks().forEach((t) => t.stop()); return; }
        vid.current.srcObject = stream; await vid.current.play().catch(() => {}); setErr("");
      } catch (e) {
        setErr(e && e.name === "NotAllowedError" ? "Camera access is blocked. Allow it for this app in iPhone Settings, or import a photo instead." : "The camera isn't available here. Import a photo instead.");
      }
    })();
    return () => { dead = true; if (stream) stream.getTracks().forEach((t) => t.stop()); };
  }, [facing]);
  const shoot = async () => {
    const v = vid.current; if (!v || !v.videoWidth || busy) return;
    setBusy(true); haptic(10);
    const b = await toBlob34(v, v.videoWidth, v.videoHeight, facing === "user");
    setBusy(false); if (b) onShot(b);
  };
  const press = () => {
    if (!timer) return shoot();
    let n = 3; setCount(n);
    const t = setInterval(() => { n--; if (n <= 0) { clearInterval(t); setCount(0); shoot(); } else { setCount(n); haptic(4); } }, 1000);
  };
  return createPortal(
    <div className="fixed inset-0 z-[90] bg-black text-white flex flex-col items-center select-none" style={{ paddingTop: "max(10px, env(safe-area-inset-top))", paddingBottom: "max(14px, env(safe-area-inset-bottom))" }}>
      <div className="w-full flex items-center justify-between px-3 h-12 shrink-0">
        <button onClick={onClose} aria-label="Close camera" className="w-11 h-11 rounded-full bg-white/10 flex items-center justify-center active:scale-90"><X size={20} /></button>
        <div className="text-[14px] font-medium">{angleLabel}</div>
        <button onClick={() => setFacing((f) => (f === "user" ? "environment" : "user"))} aria-label="Switch camera" className="w-11 h-11 rounded-full bg-white/10 flex items-center justify-center active:scale-90"><SwitchCamera size={20} /></button>
      </div>
      <div className="relative flex-1 min-h-0 w-full flex items-center justify-center px-3">
        <div className="relative overflow-hidden rounded-[22px] bg-[#111]" style={{ aspectRatio: "3 / 4", height: "100%", maxWidth: "100%" }}>
          <video ref={vid} playsInline muted autoPlay className="absolute inset-0 w-full h-full object-cover" style={{ transform: facing === "user" ? "scaleX(-1)" : "none" }} />
          {ghostUrl && <img src={ghostUrl} alt="" className="absolute inset-0 w-full h-full object-cover pointer-events-none" style={{ opacity: ghost }} />}
          <svg viewBox="0 0 300 400" className="absolute inset-0 w-full h-full pointer-events-none" preserveAspectRatio="none">
            <ellipse cx="150" cy="190" rx="92" ry="128" fill="none" stroke="rgba(255,255,255,.55)" strokeWidth="1.5" strokeDasharray="6 6" />
            <line x1="150" y1="40" x2="150" y2="360" stroke="rgba(255,255,255,.25)" strokeWidth="1" />
            <line x1="40" y1="165" x2="260" y2="165" stroke="rgba(255,255,255,.25)" strokeWidth="1" />
          </svg>
          {count > 0 && <div className="absolute inset-0 flex items-center justify-center text-[96px] font-semibold drop-shadow-lg">{count}</div>}
          {err && <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 p-6 text-center text-[14px] text-white/80">{err}<button onClick={onImport} className="h-11 px-5 rounded-full bg-white text-black font-semibold">Import a photo</button></div>}
        </div>
      </div>
      <div className="w-full max-w-[520px] shrink-0 px-5 pt-3">
        {ghostUrl && (
          <label className="flex items-center gap-3 text-[12px] text-white/70">
            <span className="whitespace-nowrap">Last photo</span>
            <input type="range" min="0" max="0.8" step="0.05" value={ghost} onChange={(e) => setGhost(+e.target.value)} className="flex-1" style={{ accentColor: "#fff" }} />
          </label>
        )}
        <div className="mt-2 flex items-center justify-between">
          <button onClick={() => setTimer((t) => !t)} aria-label="3-second timer" className={`w-12 h-12 rounded-full flex items-center justify-center active:scale-90 ${timer ? "bg-white text-black" : "bg-white/10"}`}><Timer size={20} /></button>
          <button onClick={press} disabled={!!err || busy || count > 0} aria-label="Take photo" className="w-[74px] h-[74px] rounded-full border-[4px] border-white flex items-center justify-center active:scale-90 transition-transform disabled:opacity-40"><span className="w-[58px] h-[58px] rounded-full bg-white" /></button>
          <button onClick={onImport} aria-label="Import photo" className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center active:scale-90"><ImagePlus size={20} /></button>
        </div>
        <div className="mt-2 text-center text-[12px] text-white/50">Same light, same distance, neutral face, teeth together. Line up with the faint last photo.</div>
      </div>
    </div>,
    document.body
  );
}

/* ---- small shared bits ---- */
const DateNav = ({ date, onDate, surgeryDay }) => (
  <div className="flex items-center gap-0.5">
    <button aria-label="Previous day" onClick={() => onDate(addDays(date, -1))} className="w-9 h-9 rounded-full flex items-center justify-center text-[rgb(var(--acc))] active:scale-90"><ChevronLeft size={18} /></button>
    <span className="text-center min-w-[96px]">
      <span className="block text-[13px] font-medium text-[rgb(var(--ink))] leading-4">{date === localDate() ? "Today" : fmtDay(date)}</span>
      <span className="block font-mono text-[11px] text-[rgb(var(--mute))] leading-4">{opLabel(date, surgeryDay)}</span>
    </span>
    <button aria-label="Next day" disabled={date >= localDate()} onClick={() => onDate(addDays(date, 1))} className="w-9 h-9 rounded-full flex items-center justify-center text-[rgb(var(--acc))] disabled:opacity-25 active:scale-90"><ChevronRight size={18} /></button>
  </div>
);
const Chip = ({ on, onClick, children, className = "" }) => (
  <button onClick={onClick} className={`h-9 px-3.5 rounded-full text-[13px] font-medium inline-flex items-center gap-1.5 transition-colors active:scale-95 ${on ? "bg-[rgb(var(--ink))] text-[rgb(var(--bg))]" : "bg-[rgb(var(--well))] text-[rgb(var(--ink2))]"} ${className}`}>{children}</button>
);
const Empty = ({ children }) => <div className="rounded-xl bg-[rgb(var(--well)/0.6)] px-4 py-6 text-center text-[13px] text-[rgb(var(--mute))]">{children}</div>;

/* ---- line chart (dates on x) ---- */
function TrendChart({ rows, series, max = 10, height = 120 }) {
  if (rows.length < 2) return <Empty>Log at least two days to see the trend.</Empty>;
  const t0 = new Date(rows[0].date).getTime(), t1 = new Date(rows[rows.length - 1].date).getTime(), span = Math.max(1, t1 - t0);
  const X = (d) => 8 + ((new Date(d).getTime() - t0) / span) * 284, Y = (v) => 6 + (1 - v / max) * (height - 12);
  return (
    <div>
      <svg viewBox={`0 0 300 ${height}`} className="w-full" style={{ height }} preserveAspectRatio="none">
        {[0, 0.5, 1].map((f) => <line key={f} x1="0" x2="300" y1={Y(max * f)} y2={Y(max * f)} stroke="rgb(var(--line))" strokeWidth="1" vectorEffect="non-scaling-stroke" />)}
        {series.map(([k, , col]) => {
          const pts = rows.filter((r) => r[k] !== undefined && r[k] !== "" && r[k] !== null);
          if (!pts.length) return null;
          return <polyline key={k} fill="none" stroke={`rgb(${col})`} strokeWidth="2.2" strokeLinejoin="round" strokeLinecap="round" vectorEffect="non-scaling-stroke" points={pts.map((r) => `${X(r.date)},${Y(+r[k])}`).join(" ")} />;
        })}
      </svg>
      <div className="mt-1 flex justify-between font-mono text-[11px] text-[rgb(var(--mute))]"><span>{fmtDay(rows[0].date, false)}</span><span>{fmtDay(rows[rows.length - 1].date, false)}</span></div>
      <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1">
        {series.map(([k, label, col]) => <span key={k} className="inline-flex items-center gap-1.5 text-[12px] text-[rgb(var(--ink3))]"><span className="w-2.5 h-2.5 rounded-full" style={{ background: `rgb(${col})` }} />{label}</span>)}
      </div>
    </div>
  );
}

/* ================= Daily check-in ================= */
const CHECK_KEYS = [
  ["pain", "Pain", "var(--bad)", "0 none · 10 worst"],
  ["swell", "Swelling", "var(--warn)", "0 none · 10 worst"],
  ["sleep", "Sleep", "var(--acc)", "0 awful · 10 great"],
  ["mood", "Mood", "var(--good)", "0 low · 10 great"],
];
function CheckInCard({ s, set, surgeryDay, postDay }) {
  const [date, setDate] = useState(localDate());
  const all = s.checkins || {};
  const c = all[date] || {};
  const put = (k, v) => set((p) => { const a = { ...(p.checkins || {}) }; a[date] = { ...(a[date] || {}), [k]: v }; return { checkins: a }; });
  const rows = Object.keys(all).sort().slice(-45).map((d) => ({ date: d, ...all[d] }));
  // honest early-warning: rising swelling or pain after the first days is the pattern worth a call
  const flags = [];
  if (postDay !== null && date === localDate()) {
    const prev = rows.filter((r) => r.date < date && dayDiff(r.date, date) <= 3);
    [["swell", "Swelling", 4], ["pain", "Pain", 3]].forEach(([k, label, from]) => {
      if (postDay < from || c[k] === undefined) return;
      const vals = prev.map((r) => r[k]).filter((v) => v !== undefined);
      if (vals.length && c[k] - Math.min(...vals) >= 2) flags.push(`${label} is ${c[k] - Math.min(...vals)} points higher than a few days ago.`);
    });
  }
  const opens = rows.filter((r) => r.open);
  return (
    <Card title="Daily check-in" icon={Activity} right={<DateNav date={date} onDate={setDate} surgeryDay={surgeryDay} />}>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-3" data-noswipe>
        {CHECK_KEYS.map(([k, label, col, hint]) => (
          <label key={k} className="block">
            <span className="flex items-baseline justify-between text-[13px]">
              <span className="text-[rgb(var(--ink2))]">{label}</span>
              <span className="font-mono text-[15px] text-[rgb(var(--ink))]">{c[k] ?? "—"}<span className="text-[12px] text-[rgb(var(--mute))]">/10</span></span>
            </span>
            <input type="range" min="0" max="10" step="1" value={c[k] ?? 5} onChange={(e) => put(k, +e.target.value)} onPointerDown={() => c[k] === undefined && put(k, 5)}
              className={`rng block w-full ${c[k] === undefined ? "unset" : ""}`} style={{ "--c": "var(--acc)", "--v": `${(c[k] ?? 5) * 10}%` }} aria-label={label} />
            <span className="block text-[12px] text-[rgb(var(--faint))] -mt-0.5">{hint}</span>
          </label>
        ))}
      </div>
      <div className="mt-4 grid grid-cols-1 sm:grid-cols-[180px_1fr] gap-3">
        <label className="block">
          <span className="block text-[13px] text-[rgb(var(--ink2))] mb-1">Mouth opening</span>
          <span className="relative block"><input inputMode="decimal" value={c.open ?? ""} onChange={(e) => put("open", e.target.value.replace(",", "."))} placeholder="mm" className={inputCls + " font-mono pr-10"} /><span className="absolute right-3 top-1/2 -translate-y-1/2 text-[12px] text-[rgb(var(--mute))]">mm</span></span>
          <span className="block mt-1 text-[12px] text-[rgb(var(--faint))]">Upper to lower front teeth. Typical ≥ 40 mm.</span>
        </label>
        <label className="block">
          <span className="block text-[13px] text-[rgb(var(--ink2))] mb-1">Note</span>
          <textarea rows={2} value={c.note ?? ""} onChange={(e) => put("note", e.target.value)} placeholder="Meds, food, anything unusual" className={inputCls + " py-2.5 resize-none"} />
        </label>
      </div>
      {flags.length > 0 && (
        <div className="mt-3 rounded-xl border border-[rgb(var(--warn)/0.4)] bg-[rgb(var(--warn)/0.08)] px-3 py-2.5 text-[13px] text-[rgb(var(--ink2))]">
          <div className="flex items-center gap-2 font-medium text-[rgb(var(--warn))]"><AlertTriangle size={14} /> Worth keeping an eye on</div>
          <div className="mt-1">{flags.map((f) => <span key={f}>{f} </span>)}<span>Some ups and downs are normal. If it keeps rising, or comes with fever, redness, pus, a bad taste or a change in your bite, call your surgical team.</span></div>
        </div>
      )}
      <div className="mt-5 grid grid-cols-1 lg:grid-cols-2 gap-5">
        <div><div className="text-[12px] text-[rgb(var(--mute))] mb-2">Trend</div><TrendChart rows={rows} series={CHECK_KEYS} /></div>
        <div><div className="text-[12px] text-[rgb(var(--mute))] mb-2">Mouth opening (mm)</div><TrendChart rows={opens} series={[["open", "Opening", "var(--acc)"]]} max={Math.max(50, ...opens.map((r) => +r.open || 0))} /></div>
      </div>
    </Card>
  );
}

/* ================= Numbness map ================= */
const NM_CHEEK = "M40 116 Q58 110 82 120 L84 148 Q70 166 48 166 Q38 142 40 116 Z";
const NM_ULIP = "M100 162 Q90 160 82 166 Q74 174 68 182 L100 182 Z";
const NM_LLIP = "M68 182 L100 182 L100 198 Q84 198 74 190 Z";
const NM_CHIN = "M74 192 Q86 202 100 202 L100 240 Q78 234 62 214 Q66 200 74 192 Z";
const NM_NOSE = "M93 108 L107 108 L116 150 Q100 158 84 150 Z";
const NUMB_REGIONS = [
  ["cheekR", "Right cheek", NM_CHEEK, 0], ["cheekL", "Left cheek", NM_CHEEK, 1], ["nose", "Nose", NM_NOSE, 0],
  ["ulipR", "Upper lip, right", NM_ULIP, 0], ["ulipL", "Upper lip, left", NM_ULIP, 1],
  ["llipR", "Lower lip, right", NM_LLIP, 0], ["llipL", "Lower lip, left", NM_LLIP, 1],
  ["chinR", "Chin, right", NM_CHIN, 0], ["chinL", "Chin, left", NM_CHIN, 1],
];
const NUMB_INNER = [["palate", "Palate"], ["gumsU", "Upper gums"], ["gumsL", "Lower gums"], ["tongue", "Tongue"]];
const NUMB_ALL = [...NUMB_REGIONS.map((r) => [r[0], r[1]]), ...NUMB_INNER];
const NUMB_LV = [["Normal", "transparent"], ["Tingling", "rgb(var(--warn) / 0.35)"], ["Reduced", "rgb(var(--warn) / 0.75)"], ["Numb", "rgb(var(--bad) / 0.75)"]];
function NumbnessCard({ s, set, surgeryDay }) {
  const [date, setDate] = useState(localDate());
  const [brush, setBrush] = useState(3);
  const all = s.numb || {};
  const dates = Object.keys(all).sort();
  const own = all[date];
  const from = own ? null : [...dates].reverse().find((d) => d < date);
  const map = own || (from ? all[from] : {});
  const paint = (id) => { haptic(5); set((p) => { const a = { ...(p.numb || {}) }; a[date] = { ...map, ...(a[date] || {}), [id]: brush }; return { numb: a }; }); };
  const lv = (id) => map[id] || 0;
  const first = dates[0] && dates[0] < date ? all[dates[0]] : null;
  let better = 0, worse = 0;
  if (first) NUMB_ALL.forEach(([id]) => { const a = first[id] || 0, b = lv(id); if (b < a) better++; if (b > a) worse++; });
  const affected = NUMB_ALL.filter(([id]) => lv(id) > 0);
  const hist = dates.slice(-12);
  return (
    <Card title="Numbness map" icon={ScanLine} right={<DateNav date={date} onDate={setDate} surgeryDay={surgeryDay} />}>
      <div className="flex flex-wrap gap-1.5" data-noswipe>
        {NUMB_LV.map(([l, c], i) => (
          <Chip key={l} on={brush === i} onClick={() => setBrush(i)}><span className="w-3 h-3 rounded-full border border-[rgb(var(--ink)/0.25)]" style={{ background: c }} />{l}</Chip>
        ))}
      </div>
      <div className="mt-3 flex gap-4 items-start">
        <svg viewBox="0 0 200 256" className="w-[min(220px,52%)] shrink-0" data-noswipe>
          <path d="M100 12 C150 12 176 50 176 110 C176 170 150 230 100 246 C50 230 24 170 24 110 C24 50 50 12 100 12 Z" fill="rgb(var(--bg))" stroke="rgb(var(--ink3))" strokeWidth="1.5" />
          <path d="M56 100 Q70 92 84 100 M116 100 Q130 92 144 100" fill="none" stroke="rgb(var(--ink3))" strokeWidth="1.5" strokeLinecap="round" />
          <path d="M70 182 Q100 188 130 182" fill="none" stroke="rgb(var(--ink3))" strokeWidth="1.2" />
          {NUMB_REGIONS.map(([id, label, d, mir]) => (
            <path key={id} d={d} transform={mir ? "matrix(-1 0 0 1 200 0)" : undefined} onClick={() => paint(id)} role="button" aria-label={label}
              fill={NUMB_LV[lv(id)][1] === "transparent" ? "rgb(var(--ink) / 0.03)" : NUMB_LV[lv(id)][1]} stroke="rgb(var(--ink) / 0.3)" strokeWidth="1" strokeDasharray={lv(id) ? undefined : "3 3"} className="cursor-pointer transition-[fill] duration-200" />
          ))}
          <text x="14" y="28" className="fill-[rgb(var(--mute))]" fontSize="11" fontFamily="Inter, system-ui, sans-serif">R</text>
          <text x="180" y="28" className="fill-[rgb(var(--mute))]" fontSize="11" fontFamily="Inter, system-ui, sans-serif">L</text>
        </svg>
        <div className="flex-1 min-w-0">
          <div className="text-[12px] text-[rgb(var(--mute))] mb-1.5">Inside the mouth</div>
          <div className="flex flex-col gap-1.5" data-noswipe>
            {NUMB_INNER.map(([id, l]) => (
              <button key={id} onClick={() => paint(id)} className="min-h-10 py-1.5 px-3 rounded-xl bg-[rgb(var(--well))] flex items-center gap-2 text-[13px] text-left active:scale-[0.98] transition-transform" style={{ background: lv(id) ? NUMB_LV[lv(id)][1] : undefined }}>
                <span className="flex-1 min-w-0 leading-tight text-[rgb(var(--ink))]">{l}{lv(id) > 0 && <span className="block text-[12px] text-[rgb(var(--ink2))]">{NUMB_LV[lv(id)][0]}</span>}</span>
              </button>
            ))}
          </div>
        </div>
      </div>
      <div className="mt-3 text-[13px] text-[rgb(var(--ink2))]">
        {from && <div className="text-[12px] text-[rgb(var(--mute))] mb-1">Nothing logged for this day yet. Showing {fmtDay(from)}; tap an area to start today's map.</div>}
        {affected.length === 0 ? "Normal feeling everywhere." : <>Affected: {affected.map(([id, l]) => `${l} (${NUMB_LV[lv(id)][0].toLowerCase()})`).join(", ")}.</>}
        {first && <span className="text-[rgb(var(--ink3))]"> Since {fmtDay(dates[0], false)}: {better} better, {worse} worse.</span>}
      </div>
      {hist.length >= 2 && (
        <div className="mt-4 overflow-x-auto hs" data-noswipe>
          <table className="text-[12px] border-separate border-spacing-[3px]">
            <thead><tr><th />{hist.map((d) => <th key={d} className="font-mono font-normal text-[rgb(var(--mute))] px-0.5 whitespace-nowrap">{new Date(d + "T12:00").getDate()}/{new Date(d + "T12:00").getMonth() + 1}</th>)}</tr></thead>
            <tbody>
              {NUMB_ALL.filter(([id]) => hist.some((d) => all[d][id])).map(([id, l]) => (
                <tr key={id}><td className="pr-2 text-[rgb(var(--ink3))] whitespace-nowrap">{l}</td>
                  {hist.map((d) => <td key={d}><div className="w-5 h-5 rounded-[5px] bg-[rgb(var(--well))] mx-auto" style={{ background: NUMB_LV[all[d][id] || 0][1] }} /></td>)}</tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      <div className="mt-3 text-[12px] text-[rgb(var(--faint))]">Numb lips and chin after lower-jaw surgery, and cheeks or palate after upper-jaw surgery, are common and usually improve over months. Your surgical team tests this at check-ups.</div>
    </Card>
  );
}

/* ================= Swelling photo diary ================= */
function SwellingCard({ s, set, surgeryDay }) {
  const [angle, setAngle] = useState("front");
  const [cam, setCam] = useState(false);
  const [err, setErr] = useState("");
  const [play, setPlay] = useState(false);
  const [shotDate, setShotDate] = useState(localDate());
  const fileRef = useRef(null);
  const list = (s.photos || []).filter((p) => p.angle === angle).sort((a, b) => a.date.localeCompare(b.date) || (a.t || 0) - (b.t || 0));
  const [i, setI] = useState(list.length - 1);
  const n = list.length;
  useEffect(() => { setI(n - 1); }, [n, angle]);
  useEffect(() => { const k = list.findIndex((p) => p.date === shotDate); if (k >= 0) { setPlay(false); setI(k); } }, [shotDate, n]);
  useEffect(() => {
    if (!play) return;
    const t = setInterval(() => setI((x) => { if (x >= n - 1) { setPlay(false); return x; } return x + 1; }), 380);
    return () => clearInterval(t);
  }, [play, n]);
  const cur = list[Math.max(0, Math.min(n - 1, i))];
  useEffect(() => { if (i >= n && n) setI(n - 1); }, [i, n]);
  const add = async (blob, date) => {
    try { await savePhoto(set, blob, date, angle); } catch { setErr("Couldn't save the photo on this device."); }
  };
  // photos get the chosen date, so you can fill in days you missed or add old photos
  const onFiles = async (files) => {
    setErr("");
    for (const f of files) { try { await add(await fileToBlob34(f), shotDate); } catch (e) { setErr(e.message); } }
    setI(10 ** 6);
  };
  const del = (id) => {
    photoDel(id).catch(() => {}); const u = PHOTO_URLS.get(id); if (u) { URL.revokeObjectURL(u); PHOTO_URLS.delete(id); }
    set((p) => ({ photos: (p.photos || []).filter((x) => x.id !== id) }));
  };
  const setDate = (id, d) => set((p) => ({ photos: (p.photos || []).map((x) => (x.id === id ? { ...x, date: d } : x)) }));
  const isToday = shotDate === localDate();
  const hasShot = list.some((p) => p.date === shotDate);
  const dLabel = new Date(shotDate + "T12:00").toLocaleDateString(LOC(), { day: "numeric", month: "short" });
  return (
    <Card title="Swelling diary" icon={Camera} className="md:col-span-2 lg:col-span-1" right={<span className="font-mono text-[12px] text-[rgb(var(--mute))]">{n} photo{n === 1 ? "" : "s"}</span>}>
      <div className="flex flex-wrap gap-1.5" data-noswipe>{PHOTO_ANGLES.map(([k, l]) => <Chip key={k} on={angle === k} onClick={() => { setAngle(k); setPlay(false); }}>{l}</Chip>)}</div>
      <div className="mt-3 flex items-center gap-2">
        <span className="text-[13px] text-[rgb(var(--ink3))] shrink-0">Photo date</span>
        <input type="date" value={shotDate} max={localDate()} onChange={(e) => e.target.value && setShotDate(e.target.value)} className={inputCls + " font-mono !w-auto flex-1 min-w-0"} aria-label="Photo date" />
        {!isToday && <Btn onClick={() => setShotDate(localDate())} className="!rounded-full shrink-0">Today</Btn>}
      </div>
      {surgeryDay && <div className="mt-1 text-right font-mono text-[12px] text-[rgb(var(--mute))]">{opLabel(shotDate, surgeryDay)}</div>}
      <div className="mt-2 flex gap-2">
        <Btn variant="primary" className="flex-1" onClick={() => setCam(true)}><Camera size={16} />{isToday ? (hasShot ? "Retake today" : "Take today's photo") : hasShot ? `Retake for ${dLabel}` : `Take photo for ${dLabel}`}</Btn>
        <Btn onClick={() => fileRef.current?.click()} aria-label="Import photos"><ImagePlus size={16} /><span className="hidden xs:inline">Import</span></Btn>
        <input ref={fileRef} type="file" accept="image/*" multiple className="hidden" onChange={(e) => { onFiles([...e.target.files]); e.target.value = ""; }} />
      </div>
      {err && <div className="mt-2 text-[12px] text-[rgb(var(--bad))]">{err}</div>}
      {n === 0 ? (
        <div className="mt-3"><Empty>Take a photo from the same angle each day. Played back as a timelapse, slow changes in swelling become easy to see.</Empty></div>
      ) : (
        <>
          <div className="mt-3 relative mx-auto w-full max-w-[340px] rounded-2xl overflow-hidden bg-[rgb(var(--well))]" style={{ aspectRatio: "3 / 4" }}>
            {cur && <PhotoImg id={cur.id} className="absolute inset-0 w-full h-full object-cover" />}
            {cur && (
              <div className="absolute left-2 top-2 px-2.5 py-1 rounded-full bg-black/55 backdrop-blur text-white text-[12px] font-mono">{fmtDay(cur.date, false)}{surgeryDay ? " · " + opLabel(cur.date, surgeryDay) : ""}</div>
            )}
          </div>
          <div className="mt-3 flex items-center gap-2" data-noswipe>
            <button onClick={() => { if (i >= n - 1) setI(0); setPlay((p) => !p); }} disabled={n < 2} aria-label={play ? "Pause" : "Play timelapse"} className="w-11 h-11 shrink-0 rounded-full bg-[rgb(var(--ink))] text-[rgb(var(--bg))] flex items-center justify-center disabled:opacity-30 active:scale-90">{play ? <Pause size={18} /> : <Play size={18} className="ml-0.5" />}</button>
            <input type="range" min="0" max={Math.max(0, n - 1)} value={Math.max(0, Math.min(n - 1, i))} onChange={(e) => { setPlay(false); setI(+e.target.value); }} disabled={n < 2} className="rng flex-1" style={{ "--c": "var(--ink3)", "--v": `${n > 1 ? (Math.max(0, Math.min(n - 1, i)) / (n - 1)) * 100 : 0}%` }} aria-label="Scrub through photos" />
          </div>
          {cur && (
            <div className="mt-2 flex items-center gap-2">
              <input type="date" value={cur.date} max={localDate()} onChange={(e) => e.target.value && setDate(cur.id, e.target.value)} className={inputCls + " font-mono !w-auto flex-1"} aria-label="Photo date" />
              <Btn variant="danger" onClick={() => del(cur.id)} aria-label="Delete photo"><Trash2 size={15} /></Btn>
            </div>
          )}
          <div className="mt-3 flex gap-1.5 overflow-x-auto pb-1 hs" data-noswipe>
            {list.map((p, k) => (
              <button key={p.id} onClick={() => { setPlay(false); setI(k); }} className={`shrink-0 w-12 rounded-lg overflow-hidden border-2 transition-colors ${k === i ? "border-[rgb(var(--acc))]" : "border-transparent"}`} style={{ aspectRatio: "3 / 4" }}><PhotoImg id={p.id} className="w-full h-full object-cover" /></button>
            ))}
          </div>
        </>
      )}
      <div className="mt-2 text-[12px] text-[rgb(var(--faint))]">Photos stay on this phone only and aren't included in backups.</div>
      {cam && <PhotoCam ghostId={list[n - 1]?.id} angleLabel={PHOTO_ANGLES.find((a) => a[0] === angle)[1]} onClose={() => setCam(false)} onImport={() => { setCam(false); fileRef.current?.click(); }}
        onShot={async (b) => { setCam(false); const old = list.find((p) => p.date === shotDate); await add(b, shotDate); if (old) del(old.id); setI(10 ** 6); }} />}
    </Card>
  );
}

/* ================= Before & after ================= */
function AddOldPhoto({ set }) {
  const [open, setOpen] = useState(false);
  const [date, setDate] = useState(() => addDays(localDate(), -30));
  const [angle, setAngle] = useState("front");
  const [msg, setMsg] = useState("");
  const ref = useRef(null);
  const go = async (files) => {
    setMsg("");
    let ok = 0;
    for (const f of files) { try { await savePhoto(set, await fileToBlob34(f), date, angle); ok++; } catch (e) { setMsg(e.message || "Couldn't add that photo."); } }
    if (ok) { setMsg(`Added ${ok} photo${ok === 1 ? "" : "s"} for ${fmtDay(date, false)}.`); haptic(8); }
  };
  if (!open) return <button onClick={() => setOpen(true)} className="mt-3 inline-flex items-center gap-1.5 text-[13px] text-[rgb(var(--acc))]"><ImagePlus size={14} />Add a photo for an earlier date</button>;
  return (
    <div className="mt-3 rounded-xl border border-[rgb(var(--line))] bg-[rgb(var(--bg))] p-3 space-y-2">
      <div className="flex items-center justify-between"><span className="text-[13px] font-medium text-[rgb(var(--ink2))]">Add a photo for an earlier date</span><button onClick={() => setOpen(false)} aria-label="Close" className="w-8 h-8 flex items-center justify-center text-[rgb(var(--mute))]"><X size={16} /></button></div>
      <input type="date" value={date} max={localDate()} onChange={(e) => e.target.value && setDate(e.target.value)} className={inputCls + " font-mono"} aria-label="Photo date" />
      <div className="flex flex-wrap gap-1.5" data-noswipe>{PHOTO_ANGLES.map(([k, l]) => <Chip key={k} on={angle === k} onClick={() => setAngle(k)}>{l}</Chip>)}</div>
      <Btn variant="primary" className="w-full" onClick={() => ref.current?.click()}><ImagePlus size={16} />Choose photo</Btn>
      <input ref={ref} type="file" accept="image/*" multiple className="hidden" onChange={(e) => { go([...e.target.files]); e.target.value = ""; }} />
      {msg && <div className="text-[12px] text-[rgb(var(--ink3))]">{msg}</div>}
    </div>
  );
}

function CompareCard({ s, set, surgeryDay }) {
  const all = [...(s.photos || [])].sort((a, b) => a.date.localeCompare(b.date) || (a.t || 0) - (b.t || 0));
  const last = all[all.length - 1];
  const firstSame = last && all.find((p) => p.angle === last.angle);
  const [a, setA] = useState(null), [b, setB] = useState(null);
  const A = all.find((p) => p.id === a) || firstSame, B = all.find((p) => p.id === b) || last;
  const [mode, setMode] = useState("slide");
  const [pos, setPos] = useState(50);
  const box = useRef(null), drag = useRef(false);
  const move = (e) => { const r = box.current.getBoundingClientRect(); setPos(Math.max(0, Math.min(100, ((e.clientX - r.left) / r.width) * 100))); };
  const label = (p) => `${new Date(p.date + "T12:00").toLocaleDateString(LOC(), { day: "numeric", month: "short", year: "2-digit" })} · ${({ front: "Front", left: "Left", right: "Right" })[p.angle] || ""}${surgeryDay ? " · " + opLabel(p.date, surgeryDay) : ""}`;
  return (
    <Card title="Before & after" icon={Columns2} className="md:col-span-2 lg:col-span-1" right={all.length >= 2 && (
      <div className="flex gap-1" data-noswipe><Chip on={mode === "slide"} onClick={() => setMode("slide")}>Slider</Chip><Chip on={mode === "side"} onClick={() => setMode("side")}>Side by side</Chip></div>
    )}>
      {all.length < 2 ? (
        <><Empty>Add at least two photos to compare. Add an old photo from before treatment to see the whole journey.</Empty><AddOldPhoto set={set} /></>
      ) : (
        <>
          <div className="grid grid-cols-2 gap-2">
            {[["Before", A, setA], ["After", B, setB]].map(([l, p, setP]) => (
              <label key={l} className="block min-w-0"><span className="block text-[12px] text-[rgb(var(--mute))] mb-1">{l}</span>
                <select value={p?.id} onChange={(e) => setP(e.target.value)} className={inputCls + " text-[13px] !px-2"}>{all.map((x) => <option key={x.id} value={x.id}>{label(x)}</option>)}</select>
              </label>
            ))}
          </div>
          {mode === "slide" ? (
            <div ref={box} data-noswipe className="mt-3 relative mx-auto w-full max-w-[380px] rounded-2xl overflow-hidden bg-[rgb(var(--well))] touch-none cursor-ew-resize" style={{ aspectRatio: "3 / 4" }}
              onPointerDown={(e) => { drag.current = true; try { e.currentTarget.setPointerCapture(e.pointerId); } catch {} move(e); }}
              onPointerMove={(e) => drag.current && move(e)} onPointerUp={() => (drag.current = false)} onPointerCancel={() => (drag.current = false)}>
              <PhotoImg id={B?.id} className="absolute inset-0 w-full h-full object-cover" />
              <PhotoImg id={A?.id} className="absolute inset-0 w-full h-full object-cover" style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }} />
              <div className="absolute top-0 bottom-0 w-[2px] bg-white shadow-[0_0_8px_rgba(0,0,0,.5)] pointer-events-none" style={{ left: `calc(${pos}% - 1px)` }}>
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-white text-black flex items-center justify-center shadow-lg"><ChevronLeft size={14} /><ChevronRight size={14} /></div>
              </div>
              <span className="absolute left-2 top-2 px-2 py-0.5 rounded-full bg-black/55 text-white text-[12px]">Before</span>
              <span className="absolute right-2 top-2 px-2 py-0.5 rounded-full bg-black/55 text-white text-[12px]">After</span>
            </div>
          ) : (
            <div className="mt-3 grid grid-cols-2 gap-2">
              {[["Before", A], ["After", B]].map(([l, p]) => (
                <div key={l} className="relative rounded-xl overflow-hidden bg-[rgb(var(--well))]" style={{ aspectRatio: "3 / 4" }}>
                  <PhotoImg id={p?.id} className="absolute inset-0 w-full h-full object-cover" />
                  <span className="absolute left-1.5 top-1.5 px-2 py-0.5 rounded-full bg-black/55 text-white text-[12px]">{l}</span>
                </div>
              ))}
            </div>
          )}
          {A && B && <div className="mt-2 text-center font-mono text-[12px] text-[rgb(var(--mute))]">{Math.abs(dayDiff(A.date, B.date))} days apart</div>}
          <AddOldPhoto set={set} />
        </>
      )}
    </Card>
  );
}

function RecoveryTab({ s, set, postDay }) {
  const [idx, setIdx] = useState(0);
  const surgeryDay = (s.surgeryDate || "").slice(0, 10);
  const Daily = (
    <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)] gap-4 items-start">
      <CheckInCard s={s} set={set} surgeryDay={surgeryDay} postDay={postDay} />
      <NumbnessCard s={s} set={set} surgeryDay={surgeryDay} />
    </div>
  );
  const Photos = (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      <SwellingCard s={s} set={set} surgeryDay={surgeryDay} />
      <CompareCard s={s} set={set} surgeryDay={surgeryDay} />
    </div>
  );
  return <SwipePanes index={idx} onIndex={setIdx} items={[["Daily", Activity], ["Photos", Camera]]} panes={[Daily, Photos]} />;
}

/* ================= Trip planner ================= */
const TRIP_KINDS = { flight: ["Flight", Plane], stay: ["Stay", BedDouble], hospital: ["Hospital", Hospital], appt: ["Appointment", Stethoscope], transport: ["Transport", Car], other: ["Other", MapPin] };
const DEFAULT_PACKING = [
  "Passport or national ID", "European health insurance card (EHIC)", "Insurance documents and policy number",
  "Surgeon's letters, VSP and scans (paper + phone)", "List of medications and allergies", "Prescription medication for the trip",
  "Lip balm (plenty)", "Catheter-tip syringes and a squeeze bottle", "Protein shakes or meal replacement",
  "Cold packs or a cold face wrap", "Wedge or neck pillow to sleep upright", "Button-up or zip tops (nothing over the head)",
  "Small scissors for elastics, if your surgeon uses them", "Phone charger and power bank", "Card and some cash (EUR)",
].map((text, i) => ({ id: "pk" + i, text, done: false }));
const emptyTripItem = () => ({ kind: "flight", title: "", date: localDate(), time: "", ref: "", note: "" });

function TripCard({ s, set }) {
  const trip = { dest: "", depart: "", ret: "", items: [], ...(s.trip || {}) };
  const putTrip = (patch) => set((p) => ({ trip: { dest: "", depart: "", ret: "", items: [], ...(p.trip || {}), ...patch } }));
  const [form, setForm] = useState(null); // null | { ...item, id? }
  const items = [...trip.items].sort((a, b) => (a.date + (a.time || "")).localeCompare(b.date + (b.time || "")));
  const surgeryDay = (s.surgeryDate || "").slice(0, 10);
  const nights = trip.depart && trip.ret ? dayDiff(trip.depart, trip.ret) : null;
  const inTrip = trip.depart && trip.ret && surgeryDay >= trip.depart && surgeryDay <= trip.ret;
  const toGo = trip.depart ? dayDiff(localDate(), trip.depart) : null;
  const save = () => {
    if (!form.title.trim()) return;
    const it = { ...form, title: form.title.trim(), id: form.id || uid() };
    putTrip({ items: form.id ? trip.items.map((x) => (x.id === form.id ? it : x)) : [...trip.items, it] });
    setForm(null);
  };
  return (
    <Card title="Trip" icon={Plane} className="md:col-span-2" right={toGo !== null && toGo >= 0 && <span className="font-mono text-[12px] text-[rgb(var(--acc))]">{toGo === 0 ? "Leaving today" : `Leaving in ${toGo}d`}</span>}>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
        <label className="block"><span className="block text-[12px] text-[rgb(var(--mute))] mb-1">Destination</span><input value={trip.dest} onChange={(e) => putTrip({ dest: e.target.value })} placeholder="City" className={inputCls} /></label>
        <label className="block"><span className="block text-[12px] text-[rgb(var(--mute))] mb-1">Depart</span><input type="date" value={trip.depart} onChange={(e) => putTrip({ depart: e.target.value })} className={inputCls + " font-mono"} /></label>
        <label className="block"><span className="block text-[12px] text-[rgb(var(--mute))] mb-1">Return</span><input type="date" value={trip.ret} min={trip.depart || undefined} onChange={(e) => putTrip({ ret: e.target.value })} className={inputCls + " font-mono"} /></label>
      </div>
      {nights !== null && nights >= 0 && (
        <div className="mt-2 text-[13px] text-[rgb(var(--ink3))]">
          {nights} night{nights === 1 ? "" : "s"}{trip.dest ? " in " + trip.dest : ""}.
          {inTrip ? ` Surgery on day ${dayDiff(trip.depart, surgeryDay) + 1}, then ${dayDiff(surgeryDay, trip.ret)} days before flying home.` : surgeryDay ? " Your surgery date isn't inside these dates." : ""}
        </div>
      )}
      <div className="mt-4 flex items-center justify-between">
        <div className="text-[12px] text-[rgb(var(--mute))]">Itinerary</div>
        {!form && <Btn onClick={() => setForm(emptyTripItem())} className="!min-h-[36px] !rounded-full !px-3"><Plus size={15} />Add</Btn>}
      </div>
      {form && (
        <div className="mt-2 rounded-xl border border-[rgb(var(--line))] bg-[rgb(var(--bg))] p-3 space-y-2">
          <div className="flex flex-wrap gap-1.5" data-noswipe>{Object.entries(TRIP_KINDS).map(([k, [l, Ic]]) => <Chip key={k} on={form.kind === k} onClick={() => setForm({ ...form, kind: k })}><Ic size={14} />{l}</Chip>)}</div>
          <input value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} placeholder={form.kind === "flight" ? "e.g. ARN → FCO, SK 2905" : form.kind === "stay" ? "e.g. Hotel near the clinic" : "What"} className={inputCls} />
          <div className="grid grid-cols-2 gap-2">
            <input type="date" value={form.date} onChange={(e) => setForm({ ...form, date: e.target.value })} className={inputCls + " font-mono"} aria-label="Date" />
            <input type="time" value={form.time} onChange={(e) => setForm({ ...form, time: e.target.value })} className={inputCls + " font-mono"} aria-label="Time" />
          </div>
          <input value={form.ref} onChange={(e) => setForm({ ...form, ref: e.target.value })} placeholder="Booking reference (optional)" className={inputCls + " font-mono"} />
          <input value={form.note} onChange={(e) => setForm({ ...form, note: e.target.value })} placeholder="Address or note (optional)" className={inputCls} />
          <div className="flex gap-2 justify-end">
            {form.id && <Btn variant="danger" className="mr-auto" onClick={() => { putTrip({ items: trip.items.filter((x) => x.id !== form.id) }); setForm(null); }}><Trash2 size={15} />Delete</Btn>}
            <Btn onClick={() => setForm(null)}>Cancel</Btn>
            <Btn variant="primary" onClick={save}>{form.id ? "Save" : "Add"}</Btn>
          </div>
        </div>
      )}
      {items.length === 0 && !form ? (
        <div className="mt-2"><Empty>Add flights, the hotel, the hospital admission and follow-ups. Dated items also show in the calendar.</Empty></div>
      ) : (
        <ol className="mt-2 relative">
          {items.map((it, k) => {
            const [kl, Ic] = TRIP_KINDS[it.kind] || TRIP_KINDS.other;
            const newDay = k === 0 || items[k - 1].date !== it.date;
            return (
              <li key={it.id}>
                {newDay && <div className="mt-3 mb-1 text-[12px] font-mono uppercase tracking-[0.15em] text-[rgb(var(--mute))]">{fmtDay(it.date)}{surgeryDay ? " · " + opLabel(it.date, surgeryDay) : ""}</div>}
                <button onClick={() => setForm({ ...emptyTripItem(), ...it })} className="w-full flex items-start gap-3 py-2 text-left rounded-xl active:bg-[rgb(var(--hover))]">
                  <span className="w-9 h-9 shrink-0 rounded-full bg-[rgb(var(--well))] border border-transparent flex items-center justify-center text-[rgb(var(--ink2))]"><Ic size={16} /></span>
                  <span className="flex-1 min-w-0">
                    <span className="block text-[14px] text-[rgb(var(--ink))] truncate">{it.title}</span>
                    <span className="block text-[12px] text-[rgb(var(--mute))] truncate">{[it.time, kl, it.ref && "Ref " + it.ref, it.note].filter(Boolean).join(" · ")}</span>
                  </span>
                  <Pencil size={13} className="mt-3 text-[rgb(var(--faint))] shrink-0" />
                </button>
              </li>
            );
          })}
        </ol>
      )}
    </Card>
  );
}

function PackingCard({ s, set }) {
  const list = s.packing || DEFAULT_PACKING;
  const [t, setT] = useState("");
  const put = (l) => set({ packing: l });
  const done = list.filter((x) => x.done).length;
  return (
    <Card title="Packing list" icon={Luggage} right={<span className="font-mono text-[12px] text-[rgb(var(--mute))]">{done}/{list.length}</span>}>
      <Bar value={done} max={list.length} tone="emerald" />
      <ul className="mt-2">
        {list.map((x) => (
          <li key={x.id} className="flex items-center gap-1">
            <button onClick={() => { haptic(4); put(list.map((y) => (y.id === x.id ? { ...y, done: !y.done } : y))); }} className="flex-1 min-h-[42px] flex items-center gap-3 text-left">
              <span className={`w-5 h-5 shrink-0 rounded-md border flex items-center justify-center transition-colors ${x.done ? "bg-[rgb(var(--good))] border-[rgb(var(--good))] text-white" : "border-[rgb(var(--faint))]"}`}>{x.done && <Check size={13} strokeWidth={3} />}</span>
              <span className={`text-[13px] ${x.done ? "text-[rgb(var(--faint))] line-through" : "text-[rgb(var(--ink2))]"}`}>{x.text}</span>
            </button>
            <button aria-label="Remove item" onClick={() => put(list.filter((y) => y.id !== x.id))} className="w-9 h-9 flex items-center justify-center text-[rgb(var(--faint))] hover:text-[rgb(var(--bad))]"><X size={14} /></button>
          </li>
        ))}
      </ul>
      <form className="mt-2 flex gap-2" onSubmit={(e) => { e.preventDefault(); if (!t.trim()) return; put([...list, { id: uid(), text: t.trim(), done: false }]); setT(""); }}>
        <input value={t} onChange={(e) => setT(e.target.value)} placeholder="Add an item" className={inputCls} />
        <Btn variant="primary" type="submit" aria-label="Add item"><Plus size={16} /></Btn>
      </form>
      {done > 0 && <button onClick={() => put(list.map((y) => ({ ...y, done: false })))} className="mt-2 text-[12px] text-[rgb(var(--acc))]">Untick all</button>}
    </Card>
  );
}

function QuestionsCard({ s, set }) {
  const [t, setT] = useState("");
  const [open, setOpen] = useState(null);
  const [copied, setCopied] = useState(false);
  const qs = s.questions || [];
  const put = (fn) => set((p) => ({ questions: fn(p.questions || []) }));
  const copyOpen = () => {
    const txt = qs.filter((q) => !q.done).map((q, i) => `${i + 1}. ${q.text}`).join("\n");
    try { navigator.clipboard.writeText(txt).then(() => { setCopied(true); setTimeout(() => setCopied(false), 1600); }); } catch {}
  };
  return (
    <Card title="Questions for your surgeon" icon={ClipboardCheck} right={<span className="font-mono text-[12px] text-[rgb(var(--mute))]">{qs.filter((q) => q.done).length}/{qs.length}</span>}>
      <ul className="divide-y divide-[rgb(var(--line))]">
        {qs.map((q) => (
          <li key={q.id} className="py-1">
            <div className="flex items-start gap-1">
              <button onClick={() => { haptic(4); put((l) => l.map((x) => (x.id === q.id ? { ...x, done: !x.done } : x))); }} aria-label="Toggle answered" className="w-10 min-h-[44px] flex items-center justify-center shrink-0">
                <span className={`w-5 h-5 rounded-md border flex items-center justify-center ${q.done ? "bg-[rgb(var(--good))] border-[rgb(var(--good))] text-white" : "border-[rgb(var(--faint))]"}`}>{q.done && <Check size={13} strokeWidth={3} />}</span>
              </button>
              <button onClick={() => setOpen(open === q.id ? null : q.id)} className="flex-1 min-w-0 text-left py-3">
                <span className={`block text-[13px] ${q.done ? "text-[rgb(var(--ink3))]" : "text-[rgb(var(--ink))]"}`}>{q.text}</span>
                {q.answer && open !== q.id && <span className="block mt-0.5 text-[12px] text-[rgb(var(--mute))] line-clamp-2">↳ {q.answer}</span>}
              </button>
              <button aria-label="Delete question" onClick={() => put((l) => l.filter((x) => x.id !== q.id))} className="w-9 min-h-[44px] flex items-center justify-center text-[rgb(var(--faint))] hover:text-[rgb(var(--bad))]"><Trash2 size={14} /></button>
            </div>
            {open === q.id && (
              <textarea autoFocus rows={3} value={q.answer || ""} onChange={(e) => { const v = e.target.value; put((l) => l.map((x) => (x.id === q.id ? { ...x, answer: v } : x))); }}
                placeholder="What did the surgeon say?" className={inputCls + " py-2.5 mb-2 ml-10 !w-[calc(100%-2.5rem)] resize-none text-[14px]"} />
            )}
          </li>
        ))}
      </ul>
      <form className="mt-2 flex gap-2" onSubmit={(e) => { e.preventDefault(); if (!t.trim()) return; put((l) => [...l, { id: uid(), text: t.trim(), done: false }]); setT(""); }}>
        <input value={t} onChange={(e) => setT(e.target.value)} placeholder="Add a question" className={inputCls} />
        <Btn variant="primary" type="submit" aria-label="Add question"><Plus size={16} /></Btn>
      </form>
      {qs.some((q) => !q.done) && <button onClick={copyOpen} className="mt-2 inline-flex items-center gap-1.5 text-[12px] text-[rgb(var(--acc))]"><Copy size={12} />{copied ? "Copied" : "Copy open questions for the consult"}</button>}
    </Card>
  );
}

/* ================= Costs & insurance ================= */
const COST_CATS = { surgery: "Surgery & hospital", ortho: "Orthodontics", travel: "Travel", stay: "Accommodation", meds: "Medication & supplies", other: "Other" };
const CLAIM = { none: ["Not claimed", "var(--mute)"], todo: ["To claim", "var(--warn)"], sent: ["Submitted", "var(--acc)"], paid: ["Reimbursed", "var(--good)"], denied: ["Denied", "var(--bad)"] };
const emptyCost = () => ({ title: "", amount: "", cur: "EUR", cat: "surgery", date: localDate(), paid: true, claim: "none", back: "" });
const DEFAULT_INS = { provider: "", policy: "", phone: "", ded: "", dedCur: "SEK", notes: "", rate: 11 };

function CostsCard({ s, set }) {
  const costs = s.costs || [];
  const ins = { ...DEFAULT_INS, ...(s.insurance || {}) };
  const rate = +ins.rate || 11;
  const sek = (n, cur) => (+n || 0) * (cur === "EUR" ? rate : 1);
  const [form, setForm] = useState(null);
  const total = costs.reduce((a, c) => a + sek(c.amount, c.cur), 0);
  const paid = costs.filter((c) => c.paid).reduce((a, c) => a + sek(c.amount, c.cur), 0);
  const back = costs.filter((c) => c.claim === "paid").reduce((a, c) => a + sek(c.back === "" || c.back == null ? c.amount : c.back, c.cur), 0);
  const waiting = costs.filter((c) => c.claim === "todo" || c.claim === "sent").reduce((a, c) => a + sek(c.amount, c.cur), 0);
  const save = () => {
    const amt = parseFloat(String(form.amount).replace(",", "."));
    if (!form.title.trim() || !Number.isFinite(amt)) return;
    const it = { ...form, title: form.title.trim(), amount: amt, back: form.back === "" ? "" : parseFloat(String(form.back).replace(",", ".")) || 0, id: form.id || uid() };
    set((p) => ({ costs: form.id ? (p.costs || []).map((x) => (x.id === form.id ? it : x)) : [...(p.costs || []), it] }));
    setForm(null);
  };
  const groups = Object.keys(COST_CATS).map((k) => [k, costs.filter((c) => c.cat === k).sort((a, b) => b.date.localeCompare(a.date))]).filter(([, l]) => l.length);
  return (
    <Card title="Costs" icon={Receipt} className="md:col-span-2" right={!form && <Btn onClick={() => setForm(emptyCost())} className="!min-h-[36px] !rounded-full !px-3"><Plus size={15} />Add</Btn>}>
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {[["Total", total], ["Paid so far", paid], ["Reimbursed", back, waiting ? `${money(waiting)} waiting` : ""], ["Out of pocket", paid - back]].map(([l, v, sub]) => (
          <div key={l} className="min-w-0"><div className="text-[12px] text-[rgb(var(--mute))]">{l}</div><div className="font-mono text-[19px] tabular-nums text-[rgb(var(--ink))] truncate">{money(v)}</div>{sub && <div className="text-[12px] text-[rgb(var(--mute))]">{sub}</div>}</div>
        ))}
      </div>
      {costs.some((c) => c.cur === "EUR") && <div className="mt-1 text-[12px] text-[rgb(var(--faint))]">EUR converted at {rate} SEK. Change the rate under Insurance.</div>}
      {form && (
        <div className="mt-4 rounded-xl border border-[rgb(var(--line))] bg-[rgb(var(--bg))] p-3 space-y-2">
          <input value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} placeholder="e.g. Surgery deposit" className={inputCls} />
          <div className="grid grid-cols-[1fr_auto] gap-2">
            <input inputMode="decimal" value={form.amount} onChange={(e) => setForm({ ...form, amount: e.target.value })} placeholder="Amount" className={inputCls + " font-mono"} />
            <div className="flex gap-1" data-noswipe>{["EUR", "SEK"].map((c) => <Chip key={c} on={form.cur === c} onClick={() => setForm({ ...form, cur: c })} className="!h-11">{c}</Chip>)}</div>
          </div>
          <div className="grid grid-cols-2 gap-2">
            <select value={form.cat} onChange={(e) => setForm({ ...form, cat: e.target.value })} className={inputCls + " text-[14px]"}>{Object.entries(COST_CATS).map(([k, l]) => <option key={k} value={k}>{l}</option>)}</select>
            <input type="date" value={form.date} onChange={(e) => setForm({ ...form, date: e.target.value })} className={inputCls + " font-mono"} aria-label="Date" />
          </div>
          <label className="flex items-center gap-2 min-h-[40px] text-[14px] text-[rgb(var(--ink2))]"><input type="checkbox" checked={form.paid} onChange={(e) => setForm({ ...form, paid: e.target.checked })} className="w-5 h-5" style={{ accentColor: "rgb(var(--good))" }} />Paid</label>
          <div>
            <div className="text-[12px] text-[rgb(var(--mute))] mb-1">Insurance claim</div>
            <div className="flex flex-wrap gap-1.5" data-noswipe>{Object.entries(CLAIM).map(([k, [l]]) => <Chip key={k} on={form.claim === k} onClick={() => setForm({ ...form, claim: k })}>{l}</Chip>)}</div>
          </div>
          {form.claim === "paid" && <input inputMode="decimal" value={form.back} onChange={(e) => setForm({ ...form, back: e.target.value })} placeholder={`Amount reimbursed (${form.cur}), blank = all`} className={inputCls + " font-mono"} />}
          <div className="flex gap-2 justify-end">
            {form.id && <Btn variant="danger" className="mr-auto" onClick={() => { set((p) => ({ costs: (p.costs || []).filter((x) => x.id !== form.id) })); setForm(null); }}><Trash2 size={15} />Delete</Btn>}
            <Btn onClick={() => setForm(null)}>Cancel</Btn>
            <Btn variant="primary" onClick={save}>{form.id ? "Save" : "Add"}</Btn>
          </div>
        </div>
      )}
      {costs.length === 0 && !form ? (
        <div className="mt-4"><Empty>Log the surgery, orthodontics, flights and hotel, and track what insurance pays back.</Empty></div>
      ) : (
        groups.map(([k, l]) => (
          <div key={k} className="mt-4">
            <div className="flex items-baseline justify-between text-[12px] text-[rgb(var(--mute))] mb-1"><span>{COST_CATS[k]}</span><span className="font-mono">{money(l.reduce((a, c) => a + sek(c.amount, c.cur), 0))}</span></div>
            <ul className="rounded-xl bg-[rgb(var(--well))] divide-y divide-[rgb(var(--line))] overflow-hidden">
              {l.map((c) => (
                <li key={c.id}>
                  <button onClick={() => setForm({ ...emptyCost(), ...c, amount: String(c.amount), back: c.back === "" || c.back == null ? "" : String(c.back) })} className="w-full flex items-center gap-3 px-3 py-2.5 text-left active:bg-[rgb(var(--hover))]">
                    <span className="flex-1 min-w-0">
                      <span className="block text-[14px] text-[rgb(var(--ink))] truncate">{c.title}</span>
                      <span className="block text-[12px] text-[rgb(var(--mute))]">{fmtDay(c.date, false)}{c.paid ? "" : " · unpaid"}{c.claim !== "none" && <> · <span style={{ color: `rgb(${CLAIM[c.claim][1]})` }}>{CLAIM[c.claim][0]}</span></>}</span>
                    </span>
                    <span className="text-right">
                      <span className="block font-mono text-[14px] text-[rgb(var(--ink))]">{money(c.amount, c.cur)}</span>
                      {c.cur === "EUR" && <span className="block font-mono text-[12px] text-[rgb(var(--mute))]">≈ {money(sek(c.amount, c.cur))}</span>}
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          </div>
        ))
      )}
    </Card>
  );
}

function InsuranceCard({ s, set }) {
  const ins = { ...DEFAULT_INS, ...(s.insurance || {}) };
  const put = (k, v) => set((p) => ({ insurance: { ...DEFAULT_INS, ...(p.insurance || {}), [k]: v } }));
  const F = ({ k, label, ph, mono, mode }) => (
    <label className="block"><span className="block text-[12px] text-[rgb(var(--mute))] mb-1">{label}</span>
      <input value={ins[k]} inputMode={mode} onChange={(e) => put(k, e.target.value)} placeholder={ph} className={inputCls + (mono ? " font-mono" : "")} /></label>
  );
  return (
    <Card title="Insurance" icon={ShieldCheck}>
      <div className="space-y-2">
        {F({ k: "provider", label: "Insurer", ph: "Company" })}
        {F({ k: "policy", label: "Policy / claim number", ph: "Number", mono: true })}
        <div className="grid grid-cols-[1fr_auto] gap-2 items-end">
          {F({ k: "phone", label: "Claims phone", ph: "+46 …", mono: true, mode: "tel" })}
          {ins.phone && <a href={"tel:" + ins.phone.replace(/[^\d+]/g, "")} className="min-h-[44px] px-4 rounded-lg bg-[rgb(var(--well))] text-[14px] text-[rgb(var(--acc))] inline-flex items-center">Call</a>}
        </div>
        <div className="grid grid-cols-2 gap-2">
          {F({ k: "ded", label: "Deductible", ph: "Amount", mono: true, mode: "decimal" })}
          {F({ k: "rate", label: "EUR → SEK rate", ph: "11", mono: true, mode: "decimal" })}
        </div>
        <label className="block"><span className="block text-[12px] text-[rgb(var(--mute))] mb-1">What's covered, deadlines, contacts</span>
          <textarea rows={4} value={ins.notes} onChange={(e) => put("notes", e.target.value)} placeholder="e.g. Pre-approval needed for treatment abroad; send receipts within 6 months" className={inputCls + " py-2.5 resize-none"} /></label>
      </div>
      <div className="mt-2 text-[12px] text-[rgb(var(--faint))]">Stored on this phone only. Planned care in another EU country may be partly reimbursed by Försäkringskassan, sometimes only with prior approval. Check before you book.</div>
    </Card>
  );
}

function PlanTab({ s, set }) {
  const [idx, setIdx] = useState(0);
  const Trip = (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      <TripCard s={s} set={set} />
      <PackingCard s={s} set={set} />
      <QuestionsCard s={s} set={set} />
    </div>
  );
  const Costs = (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      <div className="md:col-span-2"><CostsCard s={s} set={set} /></div>
      <InsuranceCard s={s} set={set} />
    </div>
  );
  return <SwipePanes index={idx} onIndex={setIdx} items={[["Trip", Plane], ["Costs", Wallet]]} panes={[Trip, Costs]} />;
}

export default function MyBimax() {
  const [s, setS] = useState(loadState);
  const [tab, setTab] = useState(() => { try { const r = JSON.parse(sessionStorage.getItem("my-bimax-resume") || "null"); if (r && Date.now() - r.t < 15000) return r.tab; } catch {} return "overview"; });
  useEffect(() => { if (tabRef.current !== undefined) tabRef.current = tab; }, [tab]);
  const [tabDir, setTabDir] = useState(1);
  const [editing, setEditing] = useState(false);
  const calcMode = () => {
    if (typeof window === "undefined") return "phone";
    const w = window.innerWidth, h = window.innerHeight;
    if (w >= 1025) return "desktop";
    if (w < 450) return "phone";
    if (w >= 500 && h > w) return "portrait";   // Duo unfolded, portrait (~538×765)
    if (w >= 700) return "landscape";           // Duo unfolded, landscape
    return "folded";                            // Duo folded
  };
  const [mode, setMode] = useState(calcMode);
  const [navKey, setNavKey] = useState(0);
  const tabRef = useRef(null);
  const [boot, setBoot] = useState(true);
  useEffect(() => { const t = setTimeout(() => setBoot(false), 900); return () => clearTimeout(t); }, []);
  const [relayout, setRelayout] = useState(0);
  const prevMode = useRef(null);
  useEffect(() => { prevMode.current = mode; }, [mode]); // rotating swaps layouts instantly, no animation
  useEffect(() => { if (!relayout) return; const t = setTimeout(() => setRelayout(0), 500); return () => clearTimeout(t); }, [relayout]);
  useEffect(() => {
    const unshift = () => { try { if (document.documentElement.classList.contains("gapmode")) return; if (window.scrollY || document.documentElement.scrollTop || document.body.scrollTop || (window.visualViewport && window.visualViewport.offsetTop)) { window.scrollTo(0, 0); document.documentElement.scrollTop = 0; document.body.scrollTop = 0; } } catch {} };
    const evs = ["resize", "orientationchange", "scroll"];
    const h = () => { unshift(); requestAnimationFrame(unshift); setTimeout(unshift, 400); setTimeout(unshift, 1000); };
    evs.forEach((e) => window.addEventListener(e, h, { passive: true }));
    window.visualViewport?.addEventListener?.("resize", h); window.visualViewport?.addEventListener?.("scroll", h);
    return () => { evs.forEach((e) => window.removeEventListener(e, h)); window.visualViewport?.removeEventListener?.("resize", h); window.visualViewport?.removeEventListener?.("scroll", h); };
  }, []);
  useEffect(() => {
    const nudge = () => {
      try {
        const vp = document.querySelector('meta[name="viewport"]');
        if (vp) { const c = vp.getAttribute("content"); vp.setAttribute("content", c + ", minimal-ui"); requestAnimationFrame(() => vp.setAttribute("content", c)); }
        const sb = document.querySelector('meta[name="apple-mobile-web-app-status-bar-style"]');
        if (sb) { const c = sb.getAttribute("content"); sb.setAttribute("content", c === "default" ? "black-translucent" : "default"); requestAnimationFrame(() => sb.setAttribute("content", c)); }
        let tc = document.querySelector('meta[name="theme-color"]');
        if (!tc) { tc = document.createElement("meta"); tc.name = "theme-color"; document.head.appendChild(tc); }
        const bg = getComputedStyle(document.body).backgroundColor; tc.setAttribute("content", "#000000"); requestAnimationFrame(() => tc.setAttribute("content", bg));
        document.documentElement.style.height = "100.1%"; requestAnimationFrame(() => { document.documentElement.style.height = ""; });
      } catch {}
    };
    const h = () => { nudge(); [350, 900, 1600, 2500, 4000].forEach((d) => setTimeout(nudge, d)); };
    window.addEventListener("orientationchange", h);
    try { screen.orientation?.addEventListener?.("change", h); } catch {}
    return () => { window.removeEventListener("orientationchange", h); try { screen.orientation?.removeEventListener?.("change", h); } catch {} };
  }, []);
  /* iOS foldable bug: after rotating, a Home Screen web app can get a window that stops ~80 px below the
     top (fine when launched in that orientation). We remember the full height per orientation, and if a
     rotation leaves us shorter, reload once so iOS rebuilds the window, then restore tab + scroll. */
  useEffect(() => {
    try { if (localStorage.getItem("my-bimax-gapfix-v") !== "2") { ["my-bimax-fullh", "my-bimax-reload-useless", "my-bimax-rotlog"].forEach((k) => localStorage.removeItem(k)); localStorage.setItem("my-bimax-gapfix-v", "2"); } } catch {}
    const FK = "my-bimax-fullh", key = () => (window.innerWidth > window.innerHeight ? "L" : "P") + Math.round(window.innerWidth / 40);
    const read = () => { try { return JSON.parse(localStorage.getItem(FK) || "{}"); } catch { return {}; } };
    const note = () => { const f = read(), k = key(); if (!f[k] || window.innerHeight > f[k]) { f[k] = window.innerHeight; try { localStorage.setItem(FK, JSON.stringify(f)); } catch {} } };
    const gapped = () => { const f = read()[key()]; return f && window.innerHeight < f - 40; };
    const log = (m) => { try { const l = JSON.parse(localStorage.getItem("my-bimax-rotlog") || "[]"); l.push(`${new Date().toTimeString().slice(0, 8)} ${m}`); localStorage.setItem("my-bimax-rotlog", JSON.stringify(l.slice(-6))); } catch {} };
    // restore after a repair reload
    let resumed = null; try { resumed = JSON.parse(sessionStorage.getItem("my-bimax-resume") || "null"); sessionStorage.removeItem("my-bimax-resume"); } catch {}
    if (resumed && Date.now() - resumed.t < 15000) {
      setTimeout(() => { const sc = document.querySelector(".scroller"); if (sc) sc.scrollTop = resumed.scroll || 0; }, 80);
      setTimeout(() => { const g = gapped(); log(`after reload ${window.innerWidth}x${window.innerHeight} ${g ? "STILL GAP" : "ok"}`); if (g) { try { localStorage.setItem("my-bimax-reload-useless", "1"); } catch {} } }, 900); // reload didn't help → stop trying
    }
    const t0 = setTimeout(note, 900);
    let t, lastW = window.innerWidth, lastA = screen.orientation?.angle ?? window.orientation;
    const onRot = () => {
      clearTimeout(t);
      t = setTimeout(() => {
        const a = screen.orientation?.angle ?? window.orientation;
        if (window.innerWidth === lastW && a === lastA) return; // only real rotations / folds, never the keyboard
        lastW = window.innerWidth; lastA = a;
        if (document.activeElement?.matches?.("input, textarea, [contenteditable]")) { log("rotated while typing, skipped"); return; }
        const g = gapped();
        log(`rotated → ${window.innerWidth}x${window.innerHeight} ${g ? "GAP" : "ok"}`);
        if (!g) { note(); return; }
        try { if (localStorage.getItem("my-bimax-reload-useless")) { log("reload is switched off"); return; } } catch {}
        log("reloading");
        try { sessionStorage.setItem("my-bimax-resume", JSON.stringify({ t: Date.now(), tab: tabRef.current, scroll: document.querySelector(".scroller")?.scrollTop || 0 })); } catch {}
        location.reload();
      }, 1100);
    };
    window.addEventListener("orientationchange", onRot); window.addEventListener("resize", onRot);
    try { screen.orientation?.addEventListener?.("change", onRot); } catch {}
    window.visualViewport?.addEventListener?.("resize", onRot);
    return () => { clearTimeout(t0); clearTimeout(t); window.removeEventListener("orientationchange", onRot); window.removeEventListener("resize", onRot); try { screen.orientation?.removeEventListener?.("change", onRot); } catch {} window.visualViewport?.removeEventListener?.("resize", onRot); };
  }, []);
  useEffect(() => { let t, lastW = window.innerWidth; const g = () => { clearTimeout(t); t = setTimeout(() => { if (window.innerWidth === lastW) { setMode(calcMode()); return; } lastW = window.innerWidth; try { window.scrollTo(0, 0); document.documentElement.scrollTop = 0; document.body.scrollTop = 0; } catch {} setMode(calcMode()); setNavKey((k) => k + 1); }, 260); }; window.addEventListener("resize", g); window.addEventListener("orientationchange", g); window.visualViewport?.addEventListener?.("resize", g); return () => { clearTimeout(t); window.removeEventListener("resize", g); window.removeEventListener("orientationchange", g); window.visualViewport?.removeEventListener?.("resize", g); }; }, []);
  useEffect(() => { const f = () => setMode(calcMode()); window.addEventListener("resize", f); window.addEventListener("orientationchange", f); return () => { window.removeEventListener("resize", f); window.removeEventListener("orientationchange", f); }; }, []);
  const hasSidebar = mode === "desktop";
  const [lang, setLangState] = useState(() => { try { return localStorage.getItem("my-bimax-lang") || "en"; } catch { return "en"; } });
  const setLang = (v) => { setLangState(v); try { localStorage.setItem("my-bimax-lang", v); } catch {} };
  CUR_LANG = lang;
  const trState = useRef({ orig: new Map(), attrs: new Map(), last: new WeakMap() });
  useLayoutEffect(() => {
    const T = trState.current;
    document.documentElement.lang = lang === "sv" ? "sv" : "en";
    const ATTRS = ["placeholder", "aria-label", "title"];
    const restore = () => {
      T.orig.forEach((v, n) => { if (n.isConnected && T.last.get(n) === n.nodeValue) n.nodeValue = v; });
      T.attrs.forEach((m, el) => { m.forEach((v, a) => { if (el.getAttribute(a) === T.last.get(el)?.[a]) el.setAttribute(a, v); }); });
      T.orig.clear(); T.attrs.clear();
    };
    if (lang !== "sv") { restore(); return; }
    const skip = (el) => !el || el.closest("script,style,textarea,.sel,[data-notr]");
    const doText = (n) => {
      if (skip(n.parentElement)) return;
      const cur = n.nodeValue; if (T.last.get(n) === cur) return;
      const tr = trSV(cur);
      if (tr != null && tr !== cur) { T.orig.set(n, cur); T.last.set(n, tr); n.nodeValue = tr; }
    };
    const doAttrs = (el) => {
      if (skip(el)) return;
      ATTRS.forEach((a) => {
        const cur = el.getAttribute(a); if (!cur) return;
        const prev = T.last.get(el) || {}; if (prev[a] === cur) return;
        const tr = trSV(cur);
        if (tr != null && tr !== cur) { if (!T.attrs.has(el)) T.attrs.set(el, new Map()); T.attrs.get(el).set(a, cur); T.last.set(el, { ...prev, [a]: tr }); el.setAttribute(a, tr); }
      });
    };
    const walk = (root) => {
      if (root.nodeType === 3) return doText(root);
      if (root.nodeType !== 1) return;
      doAttrs(root);
      const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT | NodeFilter.SHOW_ELEMENT);
      let n; while ((n = w.nextNode())) n.nodeType === 3 ? doText(n) : doAttrs(n);
    };
    walk(document.body);
    const mo = new MutationObserver((muts) => {
      for (const m of muts) {
        if (m.type === "characterData") doText(m.target);
        else if (m.type === "attributes") doAttrs(m.target);
        else m.addedNodes.forEach(walk);
      }
    });
    mo.observe(document.body, { subtree: true, childList: true, characterData: true, attributes: true, attributeFilter: ATTRS });
    return () => mo.disconnect();
  }, [lang]);
  const [careSeg, setCareSeg] = useState(() => (s.surgeryDate && new Date(s.surgeryDate) <= new Date() ? "post" : "pre"));
  const [careSegDir, setCareSegDir] = useState(1);
  const scrollerRef = useRef(null);
  const thumbRef = useRef(null);
  const clipRef = useRef(null);
  const thumbTimer = useRef(null);
  const onScrollThumb = (e) => {
    const sc = e?.currentTarget || scrollerRef.current, th = thumbRef.current; if (!sc || !th) return;
    const { scrollTop, scrollHeight, clientHeight } = sc;
    if (scrollHeight <= clientHeight + 2) { th.classList.remove("on"); return; }
    const r = (sc.parentElement || sc).getBoundingClientRect();
    const h = 36; // short, fixed pill — just shows where you are
    const p = Math.min(1, Math.max(0, scrollTop / (scrollHeight - clientHeight)));
    const top = r.top + 6 + p * (clientHeight - h - 12);
    th.style.height = h + "px"; th.style.top = top + "px"; th.style.left = r.right - 5 + "px";
    th.classList.add("on");
    clearTimeout(thumbTimer.current); thumbTimer.current = setTimeout(() => th.classList.remove("on"), 700);
  };
  useEffect(() => {
    // Only the content area scrolls: block drags that start on the header, tab bar, rail or side strip
    const block = (e) => { if (document.body.dataset.dragging || !e.target.closest?.(".scroller, .sheet, .pop, textarea")) e.preventDefault(); };
    document.addEventListener("touchmove", block, { passive: false });
    return () => document.removeEventListener("touchmove", block);
  }, []);
  const ALL_TABS = ["overview", "vsp", "care", "recover", "cal", "plan", "research"];
  const LAY = { ...defaultState().layout, ...(s.layout || {}) };
  const TAB_ORDER = (() => {
    const order = [...LAY.tabs.filter((id) => ALL_TABS.includes(id)), ...ALL_TABS.filter((id) => !LAY.tabs.includes(id))];
    return order.filter((id) => id === "overview" || !LAY.hiddenTabs.includes(id));
  })();
  useEffect(() => { if (!TAB_ORDER.includes(tab)) setTab("overview"); });
  const setLayout = (fn) => setS((p) => ({ ...p, layout: fn({ ...defaultState().layout, ...(p.layout || {}) }) }));
  const moveIn = (arr, id, dir) => { const a = [...arr]; const i = a.indexOf(id), j = i + dir; if (i < 0 || j < 0 || j >= a.length) return a; [a[i], a[j]] = [a[j], a[i]]; return a; };
  const go = (id) => {
    if (id === tab) return;
    setTabDir(TAB_ORDER.indexOf(id) > TAB_ORDER.indexOf(tab) ? 1 : -1);
    setTab(id);
    try { scrollerRef.current?.scrollTo({ top: 0 }); } catch {}
  };
  const [now, setNow] = useState(() => new Date());
  const [sheet, setSheet] = useState(false); // false | "open" | "closing"
  const [sheetKind, setSheetKind] = useState("backup");
  useEffect(() => { try { indexedDB.deleteDatabase("my-bimax-dicom"); } catch {} }, []);
  const [menu, setMenu] = useState(null); // { rect, closing }
  const [editDate, setEditDate] = useState(false);
  const fsEnabled = typeof document !== "undefined" && !!(document.fullscreenEnabled || document.webkitFullscreenEnabled);
  const [isFs, setIsFs] = useState(false);
  useEffect(() => {
    const on = () => setIsFs(!!(document.fullscreenElement || document.webkitFullscreenElement));
    document.addEventListener("fullscreenchange", on);
    document.addEventListener("webkitfullscreenchange", on);
    return () => { document.removeEventListener("fullscreenchange", on); document.removeEventListener("webkitfullscreenchange", on); };
  }, []);
  const toggleFs = async () => {
    try {
      if (document.fullscreenElement || document.webkitFullscreenElement) {
        await (document.exitFullscreen || document.webkitExitFullscreen).call(document);
      } else {
        const el = document.documentElement;
        await (el.requestFullscreen || el.webkitRequestFullscreen).call(el);
      }
    } catch { /* refused by browser */ }
  };
  const [chartW, setChartW] = useState(320);
  const chartRef = useRef(null);
  useEffect(() => {
    const el = chartRef.current;
    if (!el || typeof ResizeObserver === "undefined") return;
    const ro = new ResizeObserver(([e]) => setChartW(Math.round(e.contentRect.width)));
    ro.observe(el);
    return () => ro.disconnect();
  }, [tab]);
  const [span, setSpan] = useState(() => (typeof window !== "undefined" ? readSegments() : null));
  const [anim, setAnim] = useState(null); // { type: "unfold" | "fold", key }
  const modeRef = useRef(null);
  const appRef = useRef(null);
  /* ---- Windows desktop app: update notices, title bar colours ---- */
  // right rail + AI/··· pill: shrink the buttons (44 → min 36 px) only when they wouldn't fit below STATUS_SAFE
  const railNavRef = useRef(null);
  const [railPitch, setRailPitch] = useState(46);
  const [deskUpd, setDeskUpd] = useState(null); // {kind:"content"|"app"|"checking"|"latest"|"offline", ready?, version?}
  useEffect(() => { if (DESK && DESK.onUpdate) return DESK.onUpdate((u) => setDeskUpd({ ...u, ready: true })); }, []);
  useEffect(() => { if (deskUpd && !deskUpd.ready && deskUpd.kind !== "checking") { const t = setTimeout(() => setDeskUpd(null), 2600); return () => clearTimeout(t); } }, [deskUpd]);
  useLayoutEffect(() => {
    const fit = () => {
      const nav = railNavRef.current; if (!nav) return;
      const bottom = nav.getBoundingClientRect().bottom, n = NAVV.length;
      const avail = bottom - STATUS_SAFE, need = (n + 2) * 46 + 18; // tabs + AI + ··· + paddings + 10 px gap
      const p = need <= avail ? 46 : Math.max(38, Math.floor((avail - 18) / (n + 2)));
      setRailPitch((o) => (o === p ? o : p));
    };
    fit();
    window.addEventListener("resize", fit);
    return () => window.removeEventListener("resize", fit);
  });
  const tbLast = useRef("");
  useEffect(() => {
    if (!DESK || !DESK.setTitleBar || !appRef.current) return;
    const cs = getComputedStyle(appRef.current), bg = cs.backgroundColor, fg = cs.color, key = bg + fg;
    if (key !== tbLast.current) { tbLast.current = key; DESK.setTitleBar(bg, fg); }
  });
  const [setupOpen, setSetupOpen] = useState(false);
  const [diag, setDiag] = useState(false);
  // Experimental: if WebKit only *reserves* the strip after rotating, stretch the app up into it
  const [extendOn, setExtendOn] = useState(() => { try { return localStorage.getItem("my-bimax-extend") === "1"; } catch { return false; } });
  const [extendGap, setExtendGap] = useState(0);
  useEffect(() => {
    if (!extendOn) { setExtendGap(0); return; }
    const f = () => { try { const full = JSON.parse(localStorage.getItem("my-bimax-fullh") || "{}")[(window.innerWidth > window.innerHeight ? "L" : "P") + Math.round(window.innerWidth / 40)]; const g = full ? full - window.innerHeight : 0; setExtendGap(g > 40 && g < 200 && !document.activeElement?.matches?.("input, textarea") ? g : 0); } catch { setExtendGap(0); } };
    f(); const ts = [300, 900].map((d) => setTimeout(f, d));
    window.addEventListener("resize", f); window.addEventListener("orientationchange", f);
    return () => { ts.forEach(clearTimeout); window.removeEventListener("resize", f); window.removeEventListener("orientationchange", f); };
  }, [extendOn]);
  // "draw under the status bar": make the page exactly one gap taller and scroll it by the gap, so the app's
  // top lands in the strip iOS reserved (the same way Safari shows pages under its toolbars)
  useLayoutEffect(() => {
    const html = document.documentElement;
    if (!extendGap) { html.classList.remove("gapmode"); window.scrollTo(0, 0); return; }
    html.classList.add("gapmode");
    const go = () => window.scrollTo(0, extendGap);
    go(); const r = requestAnimationFrame(go); const t = setTimeout(go, 250);
    return () => { cancelAnimationFrame(r); clearTimeout(t); };
  }, [extendGap]);
  const [diagTick, setDiagTick] = useState(0);
  useEffect(() => { if (!diag) return; const f = () => setDiagTick((t) => t + 1); const id = setInterval(f, 500); window.addEventListener("resize", f); return () => { clearInterval(id); window.removeEventListener("resize", f); }; }, [diag]);
  const diagInfo = () => {
    const inset = (side) => { try { const d = document.createElement("div"); d.style.cssText = `position:fixed;visibility:hidden;top:0;left:0;width:env(safe-area-inset-${side});height:1px`; document.body.appendChild(d); const v = d.offsetWidth; d.remove(); return v; } catch { return "?"; } };
    const vv = window.visualViewport, hd = document.querySelector("header.rail-pad")?.getBoundingClientRect(), rt = appRef.current?.getBoundingClientRect();
    return [
      ["mode", mode], ["inner", `${window.innerWidth}×${window.innerHeight}`], ["screen", `${screen.width}×${screen.height} @${window.devicePixelRatio}`],
      ["orientation", `${screen.orientation?.angle ?? window.orientation ?? "?"}`], ["vv", vv ? `${Math.round(vv.width)}×${Math.round(vv.height)} top ${Math.round(vv.offsetTop)} page ${Math.round(vv.pageTop)}` : "—"],
      ["doc", `${document.documentElement.clientWidth}×${document.documentElement.clientHeight} scroll ${window.scrollY}/${document.documentElement.scrollTop}/${document.body.scrollTop}`],
      ["safe T/R/B/L", `${inset("top")}/${inset("right")}/${inset("bottom")}/${inset("left")}`], ["root", rt ? `top ${Math.round(rt.top)} h ${Math.round(rt.height)}` : "—"],
      ["header", hd ? `top ${Math.round(hd.top)} h ${Math.round(hd.height)} pt ${getComputedStyle(document.querySelector("header.rail-pad")).paddingTop}` : "—"],
      ["gap", (() => { try { const f = JSON.parse(localStorage.getItem("my-bimax-fullh") || "{}")[(window.innerWidth > window.innerHeight ? "L" : "P") + Math.round(window.innerWidth / 40)]; return f ? `${f - window.innerHeight}px` : "unknown"; } catch { return "?"; } })()],
      ["full h", (() => { try { return localStorage.getItem("my-bimax-fullh") + (localStorage.getItem("my-bimax-reload-useless") ? " (reload off)" : ""); } catch { return "?"; } })()],
      ["fix D", `${extendOn ? "on" : "off"} (${extendGap}px, scrollY ${window.scrollY})`],
      ["log", (() => { try { return JSON.parse(localStorage.getItem("my-bimax-rotlog") || "[]").join(" | ") || "—"; } catch { return "?"; } })()],
      ["standalone", String(!!(navigator.standalone || window.matchMedia?.("(display-mode: standalone)").matches))],
    ];
  };
  const finishSetup = (r) => {
    setS((p) => {
      const weights = [...(p.weights || [])];
      const today = new Date().toISOString().slice(0, 10);
      if (Number.isFinite(r.kg)) { const i = weights.findIndex((w) => w.date === today); if (i >= 0) weights[i] = { ...weights[i], kg: r.kg }; else weights.push({ id: "w" + Date.now(), date: today, kg: r.kg }); }
      return { ...p, surgeryDate: r.surgeryDate, plan: r.plan, ceph: r.ceph, vsp: r.vsp, weights, ...(Number.isFinite(r.kg) && !p.setupDone ? { startWeight: r.kg } : {}), ...(Number.isFinite(r.target) ? { targetWeight: r.target } : {}), setupDone: true };
    });
    setSetupOpen(false);
  };
  const playAnim = (type) => {
    setAnim({ type, key: Date.now() });
  };
  useEffect(() => {
    if (!anim) return;
    const t = setTimeout(() => setAnim(null), BOOK_MS[anim.type] + 120);
    return () => clearTimeout(t);
  }, [anim]);
  // Book effect: a snapshot of the app (DOM clone) opens like a book on unfold, and its cover swings shut on fold
  useLayoutEffect(() => {
    if (!anim) return;
    const root = appRef.current; if (!root) return;
    let ov = null;
    {
      const snap = () => {
        const c = root.cloneNode(true);
        c.classList.add("book-clone"); c.removeAttribute("aria-hidden");
        return c;
      };
      ov = document.createElement("div");
      ov.className = `book-fx book-${anim.type}`;
      ov.setAttribute("aria-hidden", "true");
      if (anim.type === "unfold") {
        ["l", "r"].forEach((side) => {
          const h = document.createElement("div"); h.className = `bk-half bk-${side}`;
          h.appendChild(snap());
          const sh = document.createElement("div"); sh.className = `bk-shade bk-shade-${side}`; h.appendChild(sh);
          ov.appendChild(h);
        });
        const sp = document.createElement("div"); sp.className = "bk-spine"; ov.appendChild(sp);
      } else {
        const under = document.createElement("div"); under.className = "bk-under"; ov.appendChild(under);
        const cv = document.createElement("div"); cv.className = "bk-cover"; cv.appendChild(snap());
        const sh = document.createElement("div"); sh.className = "bk-shade bk-shade-cover"; cv.appendChild(sh);
        ov.appendChild(cv);
      }
      document.body.appendChild(ov);
      // keep the scroll position in the snapshot
      const st = root.querySelector(".scroller")?.scrollTop || 0;
      ov.querySelectorAll(".scroller").forEach((el) => { el.scrollTop = st; });
    }
    const t = setTimeout(() => ov?.remove(), BOOK_MS[anim.type] + 60);
    return () => { clearTimeout(t); ov?.remove(); };
  }, [anim]);
  useEffect(() => {
    // "open" = spanning two screens, or the viewport jumped to tablet width (unfolded)
    const openNow = () => { const m = calcMode(); return readSegments() || m === "landscape" || m === "portrait" || m === "desktop" ? "open" : "closed"; };
    // Detect the fold state robustly: iOS can report the new size late, may hide/show the page
    // while the screens switch, or even reload the web app. Every real fold/unfold animates.
    const KEY = "my-bimax-fold";
    const remember = (m) => { try { localStorage.setItem(KEY, JSON.stringify({ m, t: Date.now() })); } catch {} };
    let timers = [];
    const clearTimers = () => { timers.forEach(clearTimeout); timers = []; };
    let lastRead = null;
    const settleTo = () => {
      const m = openNow();
      setSpan(readSegments());
      const stable = m === lastRead; lastRead = m;
      if (!stable) return; // wait until two readings in a row agree
      if (modeRef.current && modeRef.current !== m) playAnim(m === "open" ? "unfold" : "fold");
      modeRef.current = m; remember(m);
    };
    // Unambiguous sizes act at once: folded is ~466 px wide, unfolded ≥ 669 px. Anything in between
    // (iOS can report half-way sizes) waits for two readings in a row to agree.
    const clearCut = () => { const w = window.innerWidth; return w >= 450 && w < 500 ? "closed" : w >= 640 ? "open" : null; };
    const now = () => {
      const m = clearCut(); if (!m || m !== openNow()) return;
      lastRead = m; setSpan(readSegments());
      if (modeRef.current && modeRef.current !== m) { playAnim(m === "open" ? "unfold" : "fold"); modeRef.current = m; remember(m); }
    };
    // and keep reading as the viewport settles (sizes can arrive several hundred ms late)
    const burst = () => { clearTimers(); lastRead = null; now(); [70, 180, 340, 600, 950, 1400].forEach((d) => timers.push(setTimeout(settleTo, d))); };
    // first run: if the app was reloaded by a fold within the last minute, still play it
    try {
      const last = JSON.parse(localStorage.getItem(KEY) || "null");
      const m0 = openNow();
      if (last && last.m !== m0 && Date.now() - last.t < 60000) { modeRef.current = last.m; setTimeout(settleTo, 250); }
      else { modeRef.current = m0; remember(m0); }
    } catch { modeRef.current = openNow(); }
    setSpan(readSegments());
    const onVis = () => { if (!document.hidden) burst(); else remember(modeRef.current); };
    document.addEventListener("visibilitychange", onVis);
    window.addEventListener("pageshow", onVis);
    const onResize = () => burst();
    window.addEventListener("resize", onResize);
    window.addEventListener("orientationchange", onResize);
    window.visualViewport?.addEventListener?.("resize", onResize);
    window.viewport?.addEventListener?.("segmentchange", onResize);
    let mq; try { mq = window.matchMedia("(min-width: 500px)"); mq.addEventListener?.("change", onResize); } catch {}
    return () => {
      window.removeEventListener("resize", onResize);
      window.removeEventListener("orientationchange", onResize);
      window.visualViewport?.removeEventListener?.("resize", onResize);
      window.viewport?.removeEventListener?.("segmentchange", onResize);
      mq?.removeEventListener?.("change", onResize);
      document.removeEventListener("visibilitychange", onVis);
      window.removeEventListener("pageshow", onVis);
      clearTimers();
    };
  }, []);

  const saveRef = useRef(s); saveRef.current = s;
  const saveNow = useCallback(() => { try { localStorage.setItem(STORAGE_KEY, JSON.stringify(saveRef.current)); } catch { /* storage unavailable */ } }, []);
  useEffect(() => {
    // write shortly after the last change (typing and sliders stay smooth); never later than leaving the app
    saveRef.current = s;
    const t = setTimeout(saveNow, 350);
    return () => clearTimeout(t);
  }, [s]);
  useEffect(() => {
    const vis = () => { if (document.hidden) saveNow(); };
    window.addEventListener("pagehide", saveNow); window.addEventListener("beforeunload", saveNow); document.addEventListener("visibilitychange", vis);
    return () => { saveNow(); window.removeEventListener("pagehide", saveNow); window.removeEventListener("beforeunload", saveNow); document.removeEventListener("visibilitychange", vis); };
  }, []);
  /* ---- undo: whenever exactly one entry disappears from one list, offer to bring it back ---- */
  const [undo, setUndo] = useState(null); // { patch }
  const undoPrev = useRef(s);
  useEffect(() => {
    const a = undoPrev.current, b = s; undoPrev.current = b;
    if (a === b) return;
    const gone = UNDO_LISTS.map(([k, get, put]) => [k, get(a), get(b), put]).filter(([, x, y]) => x !== y && Array.isArray(x) && Array.isArray(y));
    if (gone.length !== 1) return;
    const [, x, y, put] = gone[0];
    if (y.length !== x.length - 1) return;
    const left = new Set(y.map((e) => e.id)), miss = x.filter((e) => !left.has(e.id));
    if (miss.length !== 1) return;
    setUndo({ at: Date.now(), run: () => set((p) => { const cur = get0(put, p); if (cur.some((e) => e.id === miss[0].id)) return {}; const n = [...cur]; n.splice(Math.min(x.indexOf(miss[0]), n.length), 0, miss[0]); return put[1](p, n); }) });
  }, [s]);
  useEffect(() => { if (!undo) return; const t = setTimeout(() => setUndo(null), 5000); return () => clearTimeout(t); }, [undo]);
  useEffect(() => {
    const t = setInterval(() => setNow(new Date()), 30000);
    return () => clearInterval(t);
  }, []);

  const set = (patch) => setS((prev) => ({ ...prev, ...(typeof patch === "function" ? patch(prev) : patch) }));
  const planKeys = useMemo(() => vspFor(s.plan).flatMap((sec) => sec.fields.filter((f) => f.type === "mm").map((f) => f.key)), [s.plan]);
  const proj = useProjection(s.ceph, s.vsp, planKeys, s.plan);
  const today = localDate(now);

  /* ---- derived ---- */
  const surgery = new Date(s.surgeryDate);
  const msLeft = surgery - now;
  const daysLeft = Math.floor(msLeft / 864e5);
  const hoursLeft = Math.floor((msLeft % 864e5) / 36e5);
  const phase = msLeft <= 0 ? 3 : daysLeft <= 90 ? 2 : 1;
  const PHASES = {
    1: "Phase 1 · Ortho & VSP",
    2: "Phase 2 · Build-up",
    3: "Phase 3 · Recovery",
  };
  const PHASE_SHORT = { 1: "Ortho & VSP", 2: "Build-up", 3: "Recovery" };
  const sortedWeights = [...s.weights].sort((a, b) => a.date.localeCompare(b.date));
  const currentKg = sortedWeights.length ? sortedWeights[sortedWeights.length - 1].kg : s.startWeight;
  const todayMacros = s.macroLog[today] || [];
  const kcalToday = todayMacros.reduce((a, e) => a + e.kcal, 0);
  const pToday = todayMacros.reduce((a, e) => a + e.p, 0);
  const vspStatus =
    proj.filled === 0 ? { t: "Waiting for measurements", c: "text-[rgb(var(--warn))] border-[rgb(var(--warn)/0.4)] bg-[rgb(var(--warn)/0.1)]" }
    : proj.filled < planKeys.length ? { t: `${proj.filled}/${planKeys.length} values entered`, c: "text-[rgb(var(--acc))] border-[rgb(var(--acc)/0.4)] bg-[rgb(var(--acc)/0.1)]" }
    : { t: "VSP complete", c: "text-[rgb(var(--good))] border-[rgb(var(--good)/0.4)] bg-[rgb(var(--good)/0.1)]" };

  const NAV = [
    { id: "overview", label: "Today", icon: LayoutDashboard },
    { id: "vsp", label: "Surgical plan", short: "Plan", icon: Ruler },
    { id: "care", label: "Pre & Post-op", short: "Surgery", icon: HeartPulse },
    { id: "recover", label: "Recovery", icon: Smile },
    { id: "cal", label: "Calendar", icon: CalendarDays },
    { id: "plan", label: "Trip & costs", short: "Trip", icon: Plane },
    { id: "research", label: "Research", icon: BookOpen },
  ];
  const NAVV = TAB_ORDER.map((id) => NAV.find((n) => n.id === id)).filter(Boolean);
  const reorderTabs = (a) => setLayout((l) => ({ ...l, tabs: [...a, ...ALL_TABS.filter((id) => !a.includes(id))] }));
  const tabSortBar = useSortable(TAB_ORDER, reorderTabs, { enabled: editing, axis: "x" });
  const tabSortRail = useSortable(TAB_ORDER, reorderTabs, { enabled: editing, axis: "y" });
  const hideTab = (id) => setLayout((l) => ({ ...l, hiddenTabs: [...l.hiddenTabs.filter((x) => x !== id), id] }));

  /* ================= MODULE A: OVERVIEW ================= */
  const L = { ...defaultState().layout, ...(s.layout || {}) };
  const wideCls = (id) => (L.wide?.[id] ? "md:col-span-2 lg:col-span-2" : "");
  const nextEv = useMemo(() => {
    const t = localDate();
    const list = [...(s.ortho || []).map((o) => ({ date: o.date, title: o.text })), ...(s.events || []).filter((e) => e.cat !== "weight").map((e) => ({ date: e.date, title: e.title })), ...((s.trip && s.trip.items) || []).map((t) => ({ date: t.date, title: t.title }))];
    return list.filter((e) => e.date && e.date >= t).sort((a, b) => a.date.localeCompare(b.date))[0] || null;
  }, [s.ortho, s.events, s.trip]);
  const postDayH = msLeft <= 0 ? Math.floor(-msLeft / 864e5) : null;
  const tMinus = postDayH !== null ? `Day ${postDayH} after surgery` : `${Math.max(0, daysLeft)} ${daysLeft === 1 ? "day" : "days"} to surgery`;
  const [quick, setQuick] = useState("checkin");
  const openQuick = (k) => { setQuick(k); setDragY(0); setSheetKind("quick"); setSheet("open"); haptic(5); };
  // how far along the treatment is, from the first logged ortho entry (or weight) to the surgery date
  const journeyStart = [...s.ortho.map((o) => o.date), ...s.weights.map((w) => w.date)].filter((d) => d && d < today).sort()[0];
  const journeyPct = journeyStart ? Math.max(0, Math.min(1, (now - parseLocal(journeyStart)) / Math.max(1, surgery - parseLocal(journeyStart)))) : null;
  /* What's worth doing today, worked out from what has been logged */
  const todayList = (() => {
    const out = [], ck = (s.checkins || {})[today] || {}, after = postDayH !== null;
    const ago = sortedWeights.length ? dayDiff(sortedWeights[sortedWeights.length - 1].date, today) : null;
    const checked = CHECK_KEYS.filter(([k]) => ck[k] !== undefined).length;
    [...(s.events || []).filter((e) => e.date === today).map((e) => e.title), ...s.ortho.filter((o) => o.date === today).map((o) => o.text), ...((s.trip && s.trip.items) || []).filter((t) => t.date === today).map((t) => (t.time ? `${t.time} ${t.title}` : t.title))]
      .forEach((t, i) => out.push({ id: "ev" + i, icon: CalendarDays, title: t, sub: "Today", run: () => { setCalSel(today); go("cal"); } }));
    out.push({ id: "ck", icon: Smile, title: "Daily check-in", sub: checked ? `Pain ${ck.pain ?? "–"} · Swelling ${ck.swell ?? "–"}` : "Pain, swelling, sleep and mood", done: checked > 0, run: () => openQuick("checkin") });
    if (after) {
      const x = s.postLog[today] || { ml: 0, meds: [] };
      out.push({ id: "ml", icon: Droplet, title: "Drink enough", sub: `${x.ml.toLocaleString()} / ${s.postTargets.ml.toLocaleString()} ml`, done: x.ml >= s.postTargets.ml, run: () => openQuick("fluid") });
      const y = s.postLog[addDays(today, -1)] || { meds: [] };
      s.meds.forEach((m) => { const l = [...(y.meds || []), ...(x.meds || [])].filter((t) => t.med === m.id).map((t) => t.t).sort().pop(); if (!l) return; const due = new Date(new Date(l).getTime() + m.hours * 36e5); if (due < now) out.push({ id: "m" + m.id, icon: Pill, title: m.label, sub: "Due now", hot: true, run: () => { setCareSeg("post"); go("care"); } }); });
    } else out.push({ id: "food", icon: Utensils, title: "Eat towards your target", sub: `${kcalToday.toLocaleString()} / ${s.macroTargets.kcal.toLocaleString()} kcal`, done: s.macroTargets.kcal > 0 && kcalToday >= s.macroTargets.kcal, run: () => openQuick("meal") });
    if (ago === null || ago >= 7 || ago === 0) out.push({ id: "kg", icon: Scale, title: "Weigh in", sub: ago === null ? "No weight logged yet" : ago === 0 ? `${fmt(currentKg)} kg` : `${ago} days ago`, done: ago === 0, run: () => openQuick("weight") });
    const openQ = (s.questions || []).filter((q) => !q.done).length;
    if (!after && openQ && nextEv && dayDiff(today, nextEv.date) <= 3 && dayDiff(today, nextEv.date) >= 0) out.push({ id: "q", icon: Stethoscope, title: "Go through your questions", sub: `${openQ} open`, run: () => go("plan") });
    return out;
  })();

  const HOME_CARDS = {
    countdown: { label: "Countdown", node: (
      <Card className={wideCls("countdown")}>
        <div className="flex flex-wrap items-stretch gap-x-10 gap-y-5">
          <div className="flex-1 min-w-[240px] flex items-center justify-between gap-4">
            <div className="min-w-0">
              {editDate ? (
                <div className="flex gap-2 items-center">
                  <input type="date" autoFocus value={s.surgeryDate.slice(0, 10)} onChange={(e) => e.target.value && set({ surgeryDate: e.target.value + "T00:00" })} className={inputCls + " !min-h-[40px] !w-auto"} />
                  <Btn variant="primary" className="!min-h-[40px] !px-3" onClick={() => setEditDate(false)} aria-label="Done"><Check size={16} /></Btn>
                </div>
              ) : (
                <button onClick={() => setEditDate(true)} aria-label="Change surgery date" className="inline-flex items-center gap-1.5 min-h-[28px] text-[14px] text-[rgb(var(--ink3))] active:opacity-60">
                  <span>Surgery</span><span className="font-medium text-[rgb(var(--ink))]">{surgery.toLocaleDateString(LOC(), { day: "numeric", month: "long", year: "numeric" })}</span><Pencil size={12} className="text-[rgb(var(--mute))]" />
                </button>
              )}
              <HeroCount target={s.surgeryDate} />
            </div>
            {journeyPct !== null && postDayH === null && (
              <Ring pct={journeyPct}><span className="text-[19px] leading-6 font-semibold tabular-nums tracking-[-0.02em]">{Math.round(journeyPct * 100)}%</span><span className="text-[11px] leading-3 text-[rgb(var(--mute))]">of the way</span></Ring>
            )}
          </div>
          {nextEv && (
            <button onClick={() => { setCalSel(nextEv.date); go("cal"); }} className="basis-full sm:basis-[260px] min-w-0 text-left rounded-2xl bg-[rgb(var(--well)/0.7)] px-4 py-3 flex sm:flex-col sm:items-start items-center justify-center gap-x-4 gap-y-2 active:opacity-60 transition-opacity">
              <div className="min-w-0 flex-1 sm:flex-none sm:w-full">
                <div className="text-[13px] text-[rgb(var(--mute))]"><span>Next up</span> · {new Date(nextEv.date + "T00:00").toLocaleDateString(LOC(), { day: "numeric", month: "short" })}</div>
                <div className="text-[15px] font-medium text-[rgb(var(--ink))] truncate">{nextEv.title}</div>
              </div>
              {nextEv.date === today ? <span className="shrink-0 text-[15px] font-semibold text-[rgb(var(--acc))]">Today</span> : <Countdown target={nextEv.date + "T00:00"} mini />}
            </button>
          )}
        </div>
        <div className="mt-5 grid grid-cols-3 gap-1.5">
          {[1, 2, 3].map((p) => (
            <div key={p} className="min-w-0">
              <div className={`h-1 rounded-full ${p < phase ? "bg-[rgb(var(--acc)/0.45)]" : p === phase ? "bg-[rgb(var(--acc))]" : "bg-[rgb(var(--well))]"}`} />
              <div className={`mt-1.5 text-[12px] truncate ${p === phase ? "font-medium text-[rgb(var(--ink))]" : "text-[rgb(var(--mute))]"}`}>{PHASE_SHORT[p]}</div>
            </div>
          ))}
        </div>
      </Card>
    ) },
    today: { label: "Today", node: (
      <Card title="To do today" className={wideCls("today")} right={<span className="text-[13px] tabular-nums text-[rgb(var(--mute))]">{todayList.filter((t) => t.done).length}/{todayList.length}</span>}>
        <ul className="-mx-2 -mt-1">
          {todayList.map((t) => (
            <li key={t.id}>
              <button onClick={t.run} className="w-full min-h-[58px] px-2 flex items-center gap-3.5 rounded-2xl text-left hover:bg-[rgb(var(--well)/0.6)] active:bg-[rgb(var(--well))] transition-colors">
                <span className={`w-10 h-10 shrink-0 rounded-[13px] flex items-center justify-center ${t.done ? "bg-[rgb(var(--good)/0.16)] text-[rgb(var(--good))]" : t.hot ? "bg-[rgb(var(--bad)/0.14)] text-[rgb(var(--bad))]" : "bg-[rgb(var(--well))] text-[rgb(var(--ink2))]"}`}>{t.done ? <Check size={19} className="chk-pop" /> : <t.icon size={19} />}</span>
                <span className="flex-1 min-w-0">
                  <span className={`block text-[15px] leading-5 ${t.done ? "text-[rgb(var(--ink3))]" : "font-medium text-[rgb(var(--ink))]"}`}>{t.title}</span>
                  <span className={`block text-[13px] leading-5 tabular-nums ${t.hot ? "text-[rgb(var(--bad))]" : "text-[rgb(var(--mute))]"}`}>{t.sub}</span>
                </span>
                <ChevronRight size={16} className="shrink-0 text-[rgb(var(--faint))]" />
              </button>
            </li>
          ))}
        </ul>
        <div className="mt-3 grid grid-cols-3 gap-2">
          {[[Scale, "Weight", "weight"], postDayH !== null ? [Droplet, "Fluids", "fluid"] : [Utensils, "Meal", "meal"], [CalendarDays, "Event", "event"]].map(([I, l, k]) => (
            <button key={k} onClick={() => openQuick(k)} className="min-h-[44px] rounded-[14px] bg-[rgb(var(--well))] inline-flex items-center justify-center gap-1.5 text-[13px] font-medium text-[rgb(var(--ink))] active:scale-[0.97] transition-transform"><Plus size={15} className="text-[rgb(var(--acc))]" />{l}</button>
          ))}
        </div>
      </Card>
    ) },
    vsp: { label: "Surgical plan", node: (
      <Card title="Surgical plan" icon={Ruler} className={wideCls("vsp")}>
        <span className={`inline-flex px-3 py-1 rounded-full text-[13px] font-medium ${vspStatus.c.replace(/border-\S+/g, "")}`}>{vspStatus.t}</span>
        <div className="mt-4 grid grid-cols-2 gap-4">
          <Stat label="Facial index (now)" value={fmt(proj.baseFI)} unit="%" />
          <Stat label="Projected" value={proj.filled ? fmt(proj.postFI) : "—"} unit="%" />
        </div>
        <div className="mt-4 grid grid-cols-2 gap-2">
          <Btn className="whitespace-nowrap" onClick={() => go("vsp")}>Open plan</Btn>
          <Btn onClick={() => openAI(null)}><Sparkles size={15} className="text-[rgb(var(--acc))]" /> Ask AI</Btn>
        </div>
      </Card>
    ) },
    ratio: { label: "Facial ratio", node: (
      <Card title="Facial ratio" icon={Activity} className={wideCls("ratio")}>
        {!proj.hasRatio ? <p className="text-[13px] leading-relaxed text-[rgb(var(--mute))]">Add your upper and lower face height and cheekbone width in the setup guide to see your facial ratio.</p> : <>
        <div className="text-[12px] text-[rgb(var(--mute))]">Height : width</div>
        <div className="mt-1 flex items-baseline gap-2.5 flex-wrap">
          <span className="font-mono text-[28px] leading-none text-[rgb(var(--ink))] whitespace-nowrap">1 : {fmt(proj.biz / (proj.baseNaMe || 1), 2)}</span>
          <span className="text-[12px] text-[rgb(var(--mute))] whitespace-nowrap">{fmt(proj.baseNaMe, 0)} × {fmt(proj.biz, 0)} mm</span>
        </div>
        <div className="mt-2.5 flex items-center gap-2">
          <span className="inline-flex items-center gap-1.5 h-6 px-2.5 rounded-full text-[12px] font-medium whitespace-nowrap text-[rgb(var(--ink2))] bg-[rgb(var(--well))]">{fiLabel(proj.baseFI)}</span>
          <span className="text-[12px] text-[rgb(var(--ink3))] whitespace-nowrap">{proj.zBase >= 0 ? "+" : "−"}{fmt(Math.abs(proj.zBase), 1)} SD from average</span>
        </div>
        <div className="mt-4">
          <div className="relative h-3 rounded-full bg-[rgb(var(--well))] border border-transparent">
            <div className="absolute inset-y-0 rounded-full bg-[rgb(var(--good)/0.22)]" style={{ left: `${((FI_NORM.mean - FI_NORM.sd - 70) / 30) * 100}%`, width: `${((2 * FI_NORM.sd) / 30) * 100}%` }} />
            <div className="absolute inset-y-[-3px] w-px bg-[rgb(var(--good))]" style={{ left: `${((FI_NORM.mean - 70) / 30) * 100}%` }} />
            {[[proj.baseFI, "bg-[rgb(var(--ink))]", "now"], ...(proj.filled ? [[proj.postFI, "bg-[rgb(var(--acc))]", "plan"]] : [])].map(([v, c]) => (
              <div key={c} className={`absolute top-1/2 -translate-y-1/2 w-3.5 h-3.5 rounded-full ring-2 ring-[rgb(var(--card))] ${c}`} style={{ left: `calc(${Math.max(0, Math.min(100, ((v - 70) / 30) * 100))}% - 7px)` }} />
            ))}
          </div>
          <div className="flex justify-between text-[12px] text-[rgb(var(--faint))] font-mono mt-1"><span>70</span><span className="text-[rgb(var(--good))]">typical {fmt(FI_NORM.mean - FI_NORM.sd, 0)}–{fmt(FI_NORM.mean + FI_NORM.sd, 0)}</span><span>100</span></div>
        </div>
        <div className="mt-4 grid grid-cols-2 gap-4">
          <Stat label="Facial index" value={fmt(proj.baseFI)} unit="%" sub={proj.filled ? `plan ${fmt(proj.postFI)}` : `avg ${FI_NORM.mean}`} />
          <Stat label="Upper : lower face" value={`1 : ${fmt(proj.upLowBase, 2)}`} sub="typical ≈ 1 : 1.2" />
        </div>
        <details className="mt-2 text-[12px] text-[rgb(var(--mute))]">
          <summary className="cursor-pointer min-h-[36px] flex items-center">About these numbers</summary>
          <p className="mb-2 leading-relaxed">At {fmt(proj.biz, 0)} mm width, reaching the low end of typical needs <span className="font-semibold text-[rgb(var(--ink))] whitespace-nowrap">+{fmt(Math.max(0, proj.needLow), 0)} mm</span> of face height; the average needs <span className="font-semibold text-[rgb(var(--ink))] whitespace-nowrap">+{fmt(Math.max(0, proj.needMean), 0)} mm</span>.{proj.filled ? <> Your plan adds <span className="font-semibold text-[rgb(var(--acc))] whitespace-nowrap">+{fmt(proj.postNaMe - proj.baseNaMe, 0)} mm</span>.</> : null}</p>
          <p className="leading-relaxed">Facial index = face height (Na–Me, {fmt(num(s.ceph.naAns), 0)} + {fmt(num(s.ceph.ansMe), 0)} mm) ÷ cheekbone width ({fmt(proj.biz, 0)} mm, soft tissue) × 100. “Typical” is Farkas’ North American Caucasian adult male norm, 88.5 ± 5.1. Your height is a bony X-ray value and the norm uses skin landmarks, which usually reads a few mm taller, so treat the gap as approximate. The PEEK cheek implants may add width, which lowers the index.</p>
        </details>
        </>}
      </Card>
    ) },
    weight: { label: "Weight vs. target", node: (
      <Card title="Weight" icon={Scale} className={wideCls("weight")}>
        <div className="flex items-end justify-between gap-3">
          <Stat label="Current" value={fmt(currentKg)} unit="kg" />
          <Stat label="Target" value={fmt(s.targetWeight)} unit="kg" />
        </div>
        <div className="mt-3"><Bar value={currentKg - s.startWeight} max={s.targetWeight - s.startWeight} tone="emerald" /></div>
        <div className="mt-2.5 text-[13px] text-[rgb(var(--mute))]">
          {fmt(Math.max(0, s.targetWeight - currentKg))} kg to go · start {fmt(s.startWeight)} kg
        </div>
      </Card>
    ) },
    macros: { label: "Today's macros", node: (
      <Card title="Food today" icon={Utensils} className={wideCls("macros")}>
        <div className="space-y-3">
          <div>
            <div className="flex justify-between text-[13px]"><span className="text-[rgb(var(--ink3))]">Energy</span><span className="font-mono text-[rgb(var(--ink))]">{kcalToday.toLocaleString()} / {s.macroTargets.kcal.toLocaleString()} kcal</span></div>
            <div className="mt-1"><Bar value={kcalToday} max={s.macroTargets.kcal} /></div>
          </div>
          <div>
            <div className="flex justify-between text-[13px]"><span className="text-[rgb(var(--ink3))]">Protein</span><span className="font-mono text-[rgb(var(--ink))]">{pToday} / {s.macroTargets.p} g</span></div>
            <div className="mt-1"><Bar value={pToday} max={s.macroTargets.p} tone="emerald" /></div>
          </div>
        </div>
        <Btn className="mt-4 w-full" onClick={() => openQuick("meal")}><Plus size={16} /> Log a meal</Btn>
      </Card>
    ) },
    milestone: { label: "Checklist", node: (
      <Card title="Checklist" className={wideCls("milestone")} right={<span className="text-[13px] tabular-nums text-[rgb(var(--mute))]">{s.checklist.filter((c) => c.done).length}/{s.checklist.length}</span>}>
        <Bar value={s.checklist.filter((c) => c.done).length} max={s.checklist.length} tone="emerald" />
        <ul className="mt-2">
          {s.checklist.filter((c) => !c.done).slice(0, 3).map((c) => (
            <li key={c.id}>
              <button onClick={() => { haptic(8); set((p) => ({ checklist: p.checklist.map((x) => x.id === c.id ? { ...x, done: true } : x) })); setUndo({ at: Date.now(), label: "Checked off", run: () => set((p) => ({ checklist: p.checklist.map((x) => x.id === c.id ? { ...x, done: false } : x) })) }); }} className="w-full min-h-[48px] flex items-center gap-3 text-left active:opacity-60">
                <span className="w-[22px] h-[22px] shrink-0 rounded-full border-[1.5px] border-[rgb(var(--faint))]" />
                <span className="text-[14px] leading-5 text-[rgb(var(--ink2))]">{c.text}</span>
              </button>
            </li>
          ))}
          {s.checklist.length > 0 && s.checklist.every((c) => c.done) && <li className="py-3 text-[14px] text-[rgb(var(--ink3))]">Everything is done.</li>}
        </ul>
        <Btn className="mt-2 w-full" onClick={() => { setCareSeg("pre"); go("care"); }}>See all</Btn>
      </Card>
    ) }
,
  };
  const homeOrder = [...L.home.filter((id) => HOME_CARDS[id]), ...Object.keys(HOME_CARDS).filter((id) => !L.home.includes(id))];
  const homeVisible = homeOrder.filter((id) => !L.hiddenHome.includes(id));
  const cardSort = useSortable(homeVisible, (a) => setLayout((l) => ({ ...l, home: [...a, ...homeOrder.filter((id) => !a.includes(id))] })), { enabled: editing, hold: 220, scrollEl: scrollerRef });
  const hiddenTabIds = ALL_TABS.filter((id) => id !== "overview" && LAY.hiddenTabs.includes(id));
  const editTray = editing && (
    <div className="md:col-span-2 lg:col-span-3 rounded-2xl border border-[rgb(var(--acc)/0.35)] bg-[rgb(var(--acc)/0.07)] p-4">
      <div className="flex items-center gap-3">
        <SlidersHorizontal size={18} className="text-[rgb(var(--acc))]" />
        <div className="flex-1 min-w-0">
          <div className="text-[15px] font-semibold text-[rgb(var(--ink))]">Customize</div>
          <div className="text-[12px] text-[rgb(var(--ink3))]">Drag tabs in the bar. Hold a card, then drag. Tap − to hide.</div>
        </div>
        <Btn variant="primary" className="rounded-full px-4" onClick={() => setEditing(false)}>Done</Btn>
      </div>
      {(hiddenTabIds.length > 0 || L.hiddenHome.length > 0) && (
        <div className="mt-3 flex flex-wrap gap-1.5">
          <span className="text-[12px] text-[rgb(var(--mute))] self-center mr-1">Hidden:</span>
          {hiddenTabIds.map((id) => { const n = NAV.find((x) => x.id === id); return <button key={id} onClick={() => setLayout((l) => ({ ...l, hiddenTabs: l.hiddenTabs.filter((x) => x !== id) }))} className="pop-item h-8 pl-2 pr-3 rounded-full border border-[rgb(var(--line))] bg-[rgb(var(--card))] text-[12px] text-[rgb(var(--ink2))] inline-flex items-center gap-1.5 active:scale-95"><Plus size={13} /><n.icon size={13} />{n.label}</button>; })}
          {L.hiddenHome.filter((id) => HOME_CARDS[id]).map((id) => <button key={id} onClick={() => setLayout((l) => ({ ...l, hiddenHome: l.hiddenHome.filter((x) => x !== id) }))} className="pop-item h-8 pl-2 pr-3 rounded-full border border-[rgb(var(--line))] bg-[rgb(var(--card))] text-[12px] text-[rgb(var(--ink2))] inline-flex items-center gap-1.5 active:scale-95"><Plus size={13} />{HOME_CARDS[id].label}</button>)}
        </div>
      )}
      <button onClick={() => setLayout(() => defaultState().layout)} className="mt-3 text-[12px] text-[rgb(var(--ink3))] underline underline-offset-2">Reset layout</button>
    </div>
  );
  // Masonry on wide screens: cards keep their natural height, so no empty space under short cards
  const ovCols = editing ? 0 : mode === "desktop" ? 3 : mode === "landscape" || (mode === "portrait" && !span) ? 2 : 0;
  const cardEls = useRef({});
  const cardH = useRef({});
  const [masonV, setMasonV] = useState(0);
  useLayoutEffect(() => {
    if (!ovCols) return;
    let changed = false;
    homeVisible.forEach((id) => { const el = cardEls.current[id]; if (!el) return; const h = Math.round(el.getBoundingClientRect().height); if (Math.abs((cardH.current[id] || 0) - h) > 6) { cardH.current[id] = h; changed = true; } });
    if (changed) setMasonV((v) => v + 1);
  });
  const masonry = () => {
    const rows = []; let seg = [];
    const flush = () => { if (!seg.length) return; const cols = Array.from({ length: ovCols }, () => ({ h: 0, ids: [] })); seg.forEach((id) => { const c = cols.reduce((m, x) => (x.h < m.h ? x : m), cols[0]); c.ids.push(id); c.h += (cardH.current[id] || 220) + 16; }); rows.push({ cols }); seg = []; };
    homeVisible.forEach((id) => { if (L.wide?.[id]) { flush(); rows.push({ wide: id }); } else seg.push(id); });
    flush();
    const cell = (id) => <div key={id} ref={(el) => { cardEls.current[id] = el; }}>{HOME_CARDS[id].node}</div>;
    return (
      <div className="flex flex-col gap-4" data-mason={masonV}>
        {rows.map((r, k) => r.wide ? cell(r.wide) : (
          <div key={"r" + k} className="grid gap-4 items-start" style={{ gridTemplateColumns: `repeat(${ovCols}, minmax(0,1fr))` }}>
            {r.cols.map((c, j) => <div key={j} className="flex flex-col gap-4 min-w-0">{c.ids.map(cell)}</div>)}
          </div>
        ))}
        <button onClick={() => openLayout()} className="min-h-[44px] inline-flex items-center justify-center gap-2 text-[13px] text-[rgb(var(--mute))] hover:text-[rgb(var(--ink))] active:scale-[0.98] transition-transform"><SlidersHorizontal size={14} /> Customize layout</button>
      </div>
    );
  };
  const Overview = ovCols ? masonry() : (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      {editTray}
      {homeVisible.map((id, i) => (
        <div key={id} {...cardSort.bind(id)} className={`relative ${wideCls(id)} [&>section]:h-full ${editing ? "select-none [-webkit-touch-callout:none]" : ""} ${editing && cardSort.dragId !== id ? "jiggle" : ""}`} style={{ animationDelay: editing ? `${(i % 3) * -0.11}s` : undefined }}>
          {HOME_CARDS[id].node}
          {editing && (
            <div className="absolute inset-0 z-10 rounded-2xl ring-1 ring-[rgb(var(--ink)/0.18)] bg-[rgb(var(--bg)/0.04)]" style={{ touchAction: "pan-y" }}>
              <button onPointerDown={(e) => e.stopPropagation()} onClick={() => setLayout((l) => ({ ...l, hiddenHome: [...l.hiddenHome, id] }))} aria-label={`Hide ${HOME_CARDS[id].label}`} className="absolute -top-2 -left-2 w-7 h-7 rounded-full bg-[rgb(var(--ink3))] text-[rgb(var(--bg))] flex items-center justify-center shadow-md active:scale-90 transition-transform"><Minus size={16} strokeWidth={3} /></button>
              <button onPointerDown={(e) => e.stopPropagation()} onClick={() => setLayout((l) => ({ ...l, wide: { ...l.wide, [id]: !l.wide?.[id] } }))} className={`hidden md:inline-flex absolute top-3 right-3 h-8 px-3 rounded-full text-[12px] items-center border transition-colors ${L.wide?.[id] ? "bg-[rgb(var(--ink))] text-[rgb(var(--bg))] border-transparent" : "bg-[rgb(var(--card))] border-[rgb(var(--line))] text-[rgb(var(--ink3))]"}`}>Wide</button>
              <div className="absolute bottom-3 right-3 w-8 h-8 rounded-full bg-[rgb(var(--card))] border border-[rgb(var(--line))] flex items-center justify-center text-[rgb(var(--ink3))]"><GripVertical size={15} /></div>
            </div>
          )}
        </div>
      ))}
      {!editing && <button onClick={() => openLayout()} className="md:col-span-2 lg:col-span-3 min-h-[44px] inline-flex items-center justify-center gap-2 text-[13px] text-[rgb(var(--mute))] hover:text-[rgb(var(--ink))] active:scale-[0.98] transition-transform"><SlidersHorizontal size={14} /> Customize layout</button>}
    </div>
  );

  /* ================= MODULE B: VSP & ORTHO ================= */
  const [orthoForm, setOrthoForm] = useState({ date: localDate(), text: "" });
  const [qText, setQText] = useState("");
  const upcomingId = [...s.ortho].sort((a, b) => a.date.localeCompare(b.date)).find((e) => e.date >= today)?.id;

  const VSP = (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      <Card title="Planned movements" icon={Bone} right={<span className={`px-2.5 py-1 rounded-full text-[12px] font-medium ${vspStatus.c.replace(/border-\S+/g, "")}`}>{proj.filled}/{planKeys.length}</span>}>
        <div className="space-y-5">
          {vspFor(s.plan).map((sec, i) => (
            <div key={sec.id}>
              <div className="flex items-baseline gap-2">
                <span className="text-[15px] font-semibold text-[rgb(var(--ink))]">{sec.title}</span>
              </div>
              <div className="text-[12px] text-[rgb(var(--mute))] mb-2 first-letter:uppercase">{sec.sub}</div>
              <div className="space-y-2">
                {sec.fields.map((f) => (
                  <label key={f.key} className="flex items-center gap-2">
                    <span className="flex-1 min-w-0 text-[13px] text-[rgb(var(--ink2))]">
                      {f.label}
                      {f.note && <span className="block text-[12px] text-[rgb(var(--warn)/0.8)]">{f.note}</span>}
                    </span>
                    {f.type === "mm" ? (
                      <>
                        <input
                          value={s.vsp[f.key]}
                          placeholder="TBD"
                          inputMode="decimal"
                          onChange={(e) => set((p) => ({ vsp: { ...p.vsp, [f.key]: e.target.value } }))}
                          className="w-20 min-h-[44px] bg-[rgb(var(--well))] border border-transparent rounded-xl px-3 text-right font-mono text-base text-[rgb(var(--ink))] placeholder:text-[rgb(var(--faint))] focus:outline-none focus:border-[rgb(var(--acc))]"
                        />
                        <span className="text-[12px] text-[rgb(var(--mute))] w-6">mm</span>
                      </>
                    ) : (
                      <input
                        value={s.vsp[f.key]}
                        placeholder="TBD"
                        onChange={(e) => set((p) => ({ vsp: { ...p.vsp, [f.key]: e.target.value } }))}
                        className="w-40 min-h-[44px] bg-[rgb(var(--well))] border border-transparent rounded-xl px-3 text-base text-[rgb(var(--ink))] placeholder:text-[rgb(var(--faint))] focus:outline-none focus:border-[rgb(var(--acc))]"
                      />
                    )}
                  </label>
                ))}
              </div>
            </div>
          ))}
        </div>
        <Btn variant="ghost" className="mt-4 w-full" onClick={() => { const old = s.vsp; set({ vsp: defaultState().vsp }); setUndo({ at: Date.now(), label: "Cleared", run: () => set({ vsp: old }) }); }}><RotateCcw size={14} /> Clear</Btn>
      </Card>

      <Card title="Expected result" icon={Activity}>
        <div className="grid grid-cols-2 gap-4">
          <Stat label="Lower face" value={fmt(proj.postAnsMe)} unit="mm" sub={`now ${fmt(num(s.ceph.ansMe))}`} />
          <Stat label="Total face" value={fmt(proj.postNaMe)} unit="mm" sub={`now ${fmt(proj.baseNaMe)}`} />
          <Stat label="Facial index" value={fmt(proj.postFI)} unit="%" sub={`now ${fmt(proj.baseFI)}`} />
          <Stat label="Lower / total" value={fmt(proj.lowerRatioPost)} unit="%" sub="ideal ≈ 55" />
          <Stat label="Height : width" value={`1 : ${fmt(proj.biz / (proj.postNaMe || 1), 2)}`} sub={`now 1 : ${fmt(proj.biz / (proj.baseNaMe || 1), 2)}`} />
          <Stat label="vs. typical" value={`${proj.zPost >= 0 ? "+" : "−"}${fmt(Math.abs(proj.zPost), 1)}`} unit="SD" sub={`now ${proj.zBase >= 0 ? "+" : "−"}${fmt(Math.abs(proj.zBase), 1)} SD`} />
          <Stat label="Overjet" value={fmt(proj.ojPost)} unit="mm" sub={`now ${fmt(num(s.ceph.overjet))}`} />
          <Stat label="Upper molars" value={fmt(proj.uimPost)} unit="mm" sub={`lower ${fmt(proj.lim)}`} />
        </div>
        <div className="mt-4">
          <div className="flex justify-between text-[12px] text-[rgb(var(--mute))] mb-1"><span>Facial index</span><span className="font-mono">{fmt(proj.baseFI)} → {fmt(proj.postFI)}%</span></div>
          <div className="relative h-3 rounded-full bg-[rgb(var(--well))] border border-transparent">
            {[[proj.baseFI, "bg-[rgb(var(--mute))]"], [proj.postFI, "bg-[rgb(var(--acc))]"]].map(([v, c], i) => (
              <div key={i} className={`absolute top-1/2 -translate-y-1/2 w-3 h-3 rounded-full ${c}`} style={{ left: `calc(${Math.max(0, Math.min(100, ((v - 70) / 25) * 100))}% - 6px)` }} />
            ))}
          </div>
          <div className="flex justify-between text-[12px] text-[rgb(var(--faint))] font-mono mt-1"><span>70</span><span>82.5</span><span>95</span></div>
        </div>
        <details className="mt-3 text-[12px] text-[rgb(var(--mute))]">
          <summary className="cursor-pointer min-h-[36px] flex items-center">How it's calculated</summary>
          <p className="leading-relaxed">Linear approximation: ANS–Me grows by anterior downgraft + genioplasty lengthening; Na–ANS held constant; index = Na–Me ÷ {fmt(num(s.ceph.bizyg), 0)} mm × 100. Ignores autorotation, soft-tissue ratios and any width change from the PEEK implants — your VSP values override this.</p>
        </details>
      </Card>

      <Card title="Measurements" className="md:col-span-2 lg:col-span-1">
        <div className="-mt-2 divide-y divide-[rgb(var(--line))]">
          {CEPH_GROUPS.map((g, gi) => {
            const rows = DEFAULT_CEPH.filter((c) => c.group === g), n = rows.filter((c) => String(s.ceph[c.key] ?? "").trim() !== "").length;
            return (
              <details key={g} open={gi === 0 || undefined} className="acc">
                <summary className="cursor-pointer min-h-[52px] flex items-center gap-2">
                  <span className="flex-1 text-[15px] text-[rgb(var(--ink))]">{g}</span>
                  <span className={`text-[13px] tabular-nums ${n ? "text-[rgb(var(--ink3))]" : "text-[rgb(var(--faint))]"}`}>{n}/{rows.length}</span>
                  <ChevronDown size={16} className="chev text-[rgb(var(--mute))]" />
                </summary>
                <div className="pb-3 space-y-2.5">
                  {rows.map((c) => (
                    <label key={c.key} className="flex items-center gap-3">
                      <span className="flex-1 min-w-0">
                        <span className="block text-[14px] leading-5 text-[rgb(var(--ink2))]">{c.label}</span>
                        {c.norm && <span className="block text-[12px] leading-4 text-[rgb(var(--mute))]">{c.norm}</span>}
                      </span>
                      <span className="relative shrink-0">
                        <input value={s.ceph[c.key] ?? ""} placeholder="–" inputMode="decimal" onChange={(e) => set((p) => ({ ceph: { ...p.ceph, [c.key]: e.target.value } }))} className={inputCls + " !w-[104px] !pl-3 !pr-10 text-right tabular-nums"} aria-label={c.label} />
                        <span className="absolute right-3 top-1/2 -translate-y-1/2 text-[12px] text-[rgb(var(--mute))] pointer-events-none">{c.unit}</span>
                      </span>
                    </label>
                  ))}
                </div>
              </details>
            );
          })}
        </div>
      </Card>

      <Card title="Braces log" icon={Calendar} className="md:col-span-1 lg:col-span-2">
        <ol className="relative border-l border-[rgb(var(--line))] ml-2">
          {[...s.ortho].sort((a, b) => a.date.localeCompare(b.date)).map((e) => {
            const up = e.id === upcomingId;
            const past = e.date < today;
            return (
              <li key={e.id} className="ml-4 py-2 group">
                <span className={`absolute -left-[5px] mt-1.5 w-2.5 h-2.5 rounded-full ${up ? "bg-[rgb(var(--acc))] ring-4 ring-[rgb(var(--acc)/0.2)]" : past ? "bg-[rgb(var(--ink3))]" : "bg-[rgb(var(--faint))]"}`} />
                <div className={`flex items-start gap-3 rounded-xl ${up ? "bg-[rgb(var(--acc)/0.1)] px-3 py-2 -ml-1" : ""}`}>
                  <span className={`font-mono text-[13px] w-14 shrink-0 ${up ? "text-[rgb(var(--acc))]" : "text-[rgb(var(--mute))]"}`}>{shortDate(e.date)}</span>
                  <span className="flex-1 text-sm text-[rgb(var(--ink))]">{e.text}{up && <span className="ml-2 text-[12px] font-medium text-[rgb(var(--acc))]">Next</span>}</span>
                  <button aria-label="Delete entry" onClick={() => set((p) => ({ ortho: p.ortho.filter((x) => x.id !== e.id) }))} className="opacity-60 hover:opacity-100 text-[rgb(var(--mute))] hover:text-[rgb(var(--bad))] min-w-[32px] min-h-[32px] flex items-center justify-center"><Trash2 size={14} /></button>
                </div>
              </li>
            );
          })}
        </ol>
        <form
          className="mt-3 flex flex-wrap gap-2"
          onSubmit={(e) => {
            e.preventDefault();
            if (!orthoForm.text.trim()) return;
            set((p) => ({ ortho: [...p.ortho, { id: uid(), date: orthoForm.date, text: orthoForm.text.trim() }] }));
            setOrthoForm({ date: orthoForm.date, text: "" });
          }}
        >
          <input type="date" value={orthoForm.date} onChange={(e) => setOrthoForm({ ...orthoForm, date: e.target.value })} className={inputCls + " font-mono basis-full sm:basis-44"} />
          <input value={orthoForm.text} placeholder="e.g. Gaps 1.0 mm, new wire" onChange={(e) => setOrthoForm({ ...orthoForm, text: e.target.value })} className={inputCls + " flex-1 !w-auto"} />
          <Btn variant="primary" type="submit" aria-label="Add entry"><Plus size={16} /><span className="hidden sm:inline">Add</span></Btn>
        </form>
      </Card>

    </div>
  );

  /* ================= MODULE C: PRE-OP ================= */
  const [wForm, setWForm] = useState({ date: localDate(), kg: "" });
  const [ckText, setCkText] = useState({ cat: "Post-Op Supplies", text: "" });
  function addMacro(entry) {
    set((p) => {
      const d = localDate();
      return { macroLog: { ...p.macroLog, [d]: [...(p.macroLog[d] || []), { id: uid(), label: entry.label, kcal: entry.kcal, p: entry.p }] } };
    });
  }
  const entryKg = Math.max(currentKg, s.targetWeight);
  const postDropKg = s.targetWeight - s.liquidDrop;

  const WeightChart = () => {
    const W = Math.max(280, chartW), H = chartW < 480 ? 190 : 230, P = { l: 40, r: 16, t: 16, b: 28 };
    const pts = sortedWeights;
    const startD = pts.length ? parseLocal(pts[0].date) : new Date();
    const endD = new Date(Math.max(surgery.getTime(), startD.getTime() + 864e5 * 7));
    const span = endD - startD || 1;
    const minKg = Math.min(s.startWeight, ...pts.map((p) => p.kg), postDropKg) - 1;
    const maxKg = Math.max(s.targetWeight, ...pts.map((p) => p.kg)) + 1;
    const x = (d) => P.l + ((d - startD) / span) * (W - P.l - P.r);
    const y = (kg) => P.t + (1 - (kg - minKg) / (maxKg - minKg)) * (H - P.t - P.b);
    const line = pts.map((p, i) => `${i ? "L" : "M"}${x(parseLocal(p.date)).toFixed(1)},${y(p.kg).toFixed(1)}`).join(" ");
    const step = [0.5, 1, 2, 5, 10, 20].find((q) => (maxKg - minKg) / q <= 4.5) || 50;
    const ticks = [];
    for (let k = Math.ceil(minKg / step) * step; k <= maxKg; k += step) ticks.push(k);
    return (
      <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} className="block" role="img" aria-label="Weight trend toward target">
        {ticks.map((k) => (
          <g key={k}>
            <line x1={P.l} x2={W - P.r} y1={y(k)} y2={y(k)} className="stroke-[rgb(var(--line))]" strokeWidth="1" />
            <text x={P.l - 6} y={y(k) + 4} textAnchor="end" fontSize="11" className="fill-[rgb(var(--mute))]" fontFamily="Inter, system-ui, sans-serif">{k}</text>
          </g>
        ))}
        <line x1={P.l} x2={W - P.r} y1={y(s.targetWeight)} y2={y(s.targetWeight)} className="stroke-[rgb(var(--good))]" strokeDasharray="4 4" />
        <text x={W - P.r} y={y(s.targetWeight) - 6} textAnchor="end" fontSize="11" className="fill-[rgb(var(--good))]" fontFamily="Inter, system-ui, sans-serif">target {s.targetWeight}</text>
        <line x1={P.l} x2={W - P.r} y1={y(postDropKg)} y2={y(postDropKg)} className="stroke-[rgb(var(--warn))]" strokeDasharray="2 4" opacity="0.7" />
        <text x={W - P.r} y={y(postDropKg) + 14} textAnchor="end" fontSize="11" className="fill-[rgb(var(--warn))]" fontFamily="Inter, system-ui, sans-serif">lowest {fmt(postDropKg)}</text>
        <line x1={x(startD)} y1={y(currentKg)} x2={x(surgery)} y2={y(s.targetWeight)} className="stroke-[rgb(var(--acc))]" strokeOpacity="0.3" strokeDasharray="3 3" />
        <line x1={x(surgery)} x2={x(surgery)} y1={P.t} y2={H - P.b} className="stroke-[rgb(var(--acc))]" strokeOpacity="0.35" />
        <text x={x(surgery) - 4} y={H - 10} textAnchor="end" fontSize="11" className="fill-[rgb(var(--acc))]" fontFamily="Inter, system-ui, sans-serif">surgery</text>
        <defs><linearGradient id="wg" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="rgb(var(--acc))" stopOpacity=".28" /><stop offset="1" stopColor="rgb(var(--acc))" stopOpacity="0" /></linearGradient></defs>
        {pts.length > 1 && <path d={`${line} L${x(parseLocal(pts[pts.length - 1].date)).toFixed(1)},${H - P.b} L${x(startD).toFixed(1)},${H - P.b} Z`} fill="url(#wg)" />}
        <path d={line} fill="none" className="stroke-[rgb(var(--acc))]" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
        {pts.slice(-1).map((p) => <circle key={p.id} cx={x(parseLocal(p.date))} cy={y(p.kg)} r="5" className="fill-[rgb(var(--acc))] stroke-[rgb(var(--card))]" strokeWidth="2.5" />)}
      </svg>
    );
  };

  const daysToSurgery = Math.max(1, daysLeft);
  const weeklyNeeded = ((s.targetWeight - currentKg) / daysToSurgery) * 7;
  const cats = [...new Set(s.checklist.map((c) => c.cat))];

  const PreOp = (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      <Card title="Weight" icon={Scale} className="md:col-span-2 lg:col-span-2">
        <div ref={chartRef} className="w-full overflow-hidden">{WeightChart()}</div>
        <div className="mt-3 grid grid-cols-2 sm:grid-cols-4 gap-4">
          <Stat label="Current" value={fmt(currentKg)} unit="kg" />
          <Stat label="To target" value={fmt(Math.max(0, s.targetWeight - currentKg))} unit="kg" />
          <Stat label="Pace needed" value={fmt(Math.max(0, weeklyNeeded), 2)} unit="kg/wk" sub={`${daysToSurgery} days left`} />
          <Stat label="Extra food" value={fmt(Math.max(0, (weeklyNeeded * 7700) / 7), 0)} unit="kcal/d" sub="at ~7,700 kcal/kg" />
        </div>
        <form className="mt-4 flex gap-2" onSubmit={(e) => {
          e.preventDefault();
          const kg = num(wForm.kg);
          if (kg === null) return;
          set((p) => ({ weights: [...p.weights.filter((w) => w.date !== wForm.date), { id: uid(), date: wForm.date, kg }] }));
          setWForm({ ...wForm, kg: "" });
        }}>
          <input type="date" value={wForm.date} onChange={(e) => setWForm({ ...wForm, date: e.target.value })} className={inputCls + " font-mono !w-auto flex-1 basis-36"} />
          <input value={wForm.kg} inputMode="decimal" placeholder="kg" onChange={(e) => setWForm({ ...wForm, kg: e.target.value })} className={inputCls + " font-mono !w-24 flex-none"} />
          <Btn variant="primary" type="submit" aria-label="Log weight"><Plus size={16} /><span className="hidden sm:inline">Log</span></Btn>
        </form>
        {sortedWeights.length > 1 && (
          <div className="mt-3 flex flex-wrap gap-2">
            {sortedWeights.slice(-8).reverse().map((w) => (
              <span key={w.id} className="inline-flex items-center gap-1 bg-[rgb(var(--well))] rounded-full pl-3 text-[13px] tabular-nums text-[rgb(var(--ink2))]">
                {shortDate(w.date)} · {fmt(w.kg)}
                <button aria-label="Remove" onClick={() => set((p) => ({ weights: p.weights.filter((x) => x.id !== w.id) }))} className="min-w-[32px] min-h-[32px] flex items-center justify-center hover:text-[rgb(var(--bad))]"><X size={12} /></button>
              </span>
            ))}
          </div>
        )}
      </Card>

      <div className="md:col-span-2 lg:col-span-1 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-1 gap-4 content-start">
      <Card title="Weight buffer" icon={AlertTriangle}>
        <div className="space-y-2.5 text-[14px] tabular-nums">
          <div className="flex justify-between"><span className="text-[rgb(var(--mute))]">Weight at surgery</span><span className="text-[rgb(var(--ink))]">{fmt(s.targetWeight)} kg</span></div>
          <div className="flex justify-between"><span className="text-[rgb(var(--mute))]">Loss on liquid diet</span><span className="text-[rgb(var(--warn))]">−{fmt(s.liquidDrop)} kg</span></div>
          <div className="flex justify-between border-t border-[rgb(var(--line))] pt-2"><span className="text-[rgb(var(--mute))]">Lowest after surgery</span><span className="text-[rgb(var(--ink))]">{fmt(postDropKg)} kg</span></div>
          <div className="flex justify-between"><span className="text-[rgb(var(--mute))]">Compared with start</span><span className={postDropKg >= s.startWeight ? "text-[rgb(var(--good))]" : "text-[rgb(var(--bad))]"}>{postDropKg >= s.startWeight ? "+" : ""}{fmt(postDropKg - s.startWeight)} kg</span></div>
        </div>
        <div className="mt-4 h-2.5 rounded-full overflow-hidden flex gap-[2px]">
          <div className="bg-[rgb(var(--faint))]" style={{ width: `${(s.startWeight / s.targetWeight) * 100}%` }} title="Baseline" />
          <div className="bg-[rgb(var(--warn)/0.7)]" style={{ width: `${(s.liquidDrop / s.targetWeight) * 100}%` }} title="Buffer consumed" />
          <div className="bg-[rgb(var(--good)/0.7)] flex-1" title="Spare" />
        </div>
        {currentKg < s.targetWeight && (
          <div className="mt-3 flex justify-between font-mono text-[13px]"><span className="text-[rgb(var(--mute))]">If surgery were today</span><span className="text-[rgb(var(--bad))]">{fmt(currentKg - s.liquidDrop)} kg</span></div>
        )}
        <details className="mt-3">
          <summary className="cursor-pointer min-h-[36px] flex items-center text-[12px] text-[rgb(var(--mute))]">Adjust numbers</summary>
        <div className="mt-1 grid grid-cols-3 gap-2">
          {[["Start", "startWeight"], ["Target", "targetWeight"], ["Drop", "liquidDrop"]].map(([l, k]) => (
            <label key={k} className="text-[12px] text-[rgb(var(--mute))]">{l}
              <input value={s[k]} inputMode="decimal" onChange={(e) => set({ [k]: num(e.target.value) ?? 0 })} className={inputCls + " font-mono mt-1 px-2"} />
            </label>
          ))}
        </div>
        </details>
      </Card>

      <Card title="Food today" icon={Utensils}>
        <div className="grid grid-cols-2 gap-4">
          <Stat label="Energy" value={kcalToday.toLocaleString()} unit={`/ ${s.macroTargets.kcal.toLocaleString()}`} sub={`${Math.max(0, s.macroTargets.kcal - kcalToday).toLocaleString()} kcal left`} />
          <Stat label="Protein" value={pToday} unit={`/ ${s.macroTargets.p} g`} sub={`${Math.max(0, s.macroTargets.p - pToday)} g left`} />
        </div>
        <div className="mt-3 space-y-2"><Bar value={kcalToday} max={s.macroTargets.kcal} /><Bar value={pToday} max={s.macroTargets.p} tone="emerald" /></div>
        <MealPicker s={s} set={set} onAdd={addMacro} />
        <ul className="mt-3 divide-y divide-[rgb(var(--line))]">
          {todayMacros.map((m) => (
            <li key={m.id} className="flex items-center gap-2 py-1.5 text-[13px]">
              <span className="flex-1 text-[rgb(var(--ink2))] truncate">{m.label}</span>
              <span className="font-mono text-[rgb(var(--ink3))] whitespace-nowrap">{m.kcal} kcal · {m.p} g</span>
              <button aria-label="Remove" onClick={() => set((p) => ({ macroLog: { ...p.macroLog, [today]: (p.macroLog[today] || []).filter((x) => x.id !== m.id) } }))} className="min-w-[36px] min-h-[36px] flex items-center justify-center text-[rgb(var(--faint))] hover:text-[rgb(var(--bad))]"><Trash2 size={14} /></button>
            </li>
          ))}
          {!todayMacros.length && <li className="text-[13px] text-[rgb(var(--faint))] py-2">Nothing logged today</li>}
        </ul>
        <details className="mt-2"><summary className="cursor-pointer min-h-[36px] flex items-center text-[13px] text-[rgb(var(--mute))]">Daily targets</summary>
        <div className="mt-3 grid grid-cols-2 gap-2">
          <label className="text-[12px] text-[rgb(var(--mute))]">kcal target<input value={s.macroTargets.kcal} inputMode="numeric" onChange={(e) => set((p) => ({ macroTargets: { ...p.macroTargets, kcal: num(e.target.value) ?? 0 } }))} className={inputCls + " font-mono mt-1"} /></label>
          <label className="text-[12px] text-[rgb(var(--mute))]">protein target (g)<input value={s.macroTargets.p} inputMode="numeric" onChange={(e) => set((p) => ({ macroTargets: { ...p.macroTargets, p: num(e.target.value) ?? 0 } }))} className={inputCls + " font-mono mt-1"} /></label>
        </div>
        </details>
      </Card>
      </div>

      <Card title="Checklist" icon={ClipboardCheck} className="md:col-span-2 lg:col-span-3" right={<span className="font-mono text-[12px] text-[rgb(var(--mute))]">{s.checklist.filter((c) => c.done).length}/{s.checklist.length}</span>}>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-6">
          {cats.map((cat) => {
            const items = s.checklist.filter((c) => c.cat === cat);
            return (
              <div key={cat} className="mb-3">
                <div className="flex justify-between text-[12px] text-[rgb(var(--mute))] mb-1"><span>{cat}</span><span className="font-mono">{items.filter((i) => i.done).length}/{items.length}</span></div>
                <ul>
                  {items.map((c) => (
                    <li key={c.id} className="flex items-center">
                      <button onClick={() => set((p) => ({ checklist: p.checklist.map((x) => x.id === c.id ? { ...x, done: !x.done } : x) }))} className="flex-1 flex items-center gap-3 min-h-[44px] text-left">
                        <span className={`w-5 h-5 shrink-0 rounded border flex items-center justify-center ${c.done ? "bg-[rgb(var(--good))] border-[rgb(var(--good))]" : "border-[rgb(var(--faint))]"}`}>{c.done && <Check size={14} className="chk-pop text-[rgb(var(--bg))]" />}</span>
                        <span className={`text-[13px] ${c.done ? "text-[rgb(var(--faint))] line-through" : "text-[rgb(var(--ink2))]"}`}>{c.text}</span>
                      </button>
                      <button aria-label="Delete item" onClick={() => set((p) => ({ checklist: p.checklist.filter((x) => x.id !== c.id) }))} className="min-w-[36px] min-h-[44px] flex items-center justify-center text-[rgb(var(--faint))] hover:text-[rgb(var(--bad))]"><Trash2 size={14} /></button>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
        <form className="mt-2 flex flex-wrap gap-2" onSubmit={(e) => { e.preventDefault(); if (!ckText.text.trim()) return; set((p) => ({ checklist: [...p.checklist, { id: uid(), cat: ckText.cat, text: ckText.text.trim(), done: false }] })); setCkText({ ...ckText, text: "" }); }}>
          <select value={ckText.cat} onChange={(e) => setCkText({ ...ckText, cat: e.target.value })} className={inputCls + " basis-full sm:basis-48"}>
            {cats.map((c) => <option key={c}>{c}</option>)}
          </select>
          <input value={ckText.text} onChange={(e) => setCkText({ ...ckText, text: e.target.value })} placeholder="Add item" className={inputCls + " flex-1 !w-auto"} />
          <Btn variant="primary" type="submit"><Plus size={16} /> Add</Btn>
        </form>
      </Card>
    </div>
  );

  /* ================= MODULE D: POST-OP ================= */
  const pl = s.postLog[today] || { ml: 0, kcal: 0, p: 0, meds: [] };
  const updPL = (fn) => set((p) => ({ postLog: { ...p.postLog, [today]: fn(p.postLog[today] || { ml: 0, kcal: 0, p: 0, meds: [] }) } }));
  const [liq, setLiq] = useState({ kcal: "", p: "" });
  const stage = RECOVERY[s.recoveryTab] || RECOVERY[0];
  const postDay = msLeft <= 0 ? Math.floor(-msLeft / 864e5) : null;

  const PostOp = (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      <Card title="What to expect" icon={HeartPulse} className="md:col-span-2 lg:col-span-2" right={postDay !== null && <span className="font-mono text-[12px] text-[rgb(var(--acc))]">Post-op day {postDay}</span>}>
        <div className="flex gap-2 overflow-x-auto pb-2 -mx-1 px-1 snap-x hs">
          {RECOVERY.map((r, i) => (
            <button key={r.tab} onClick={() => set({ recoveryTab: i })} className={`snap-start shrink-0 min-h-[52px] px-3.5 rounded-[14px] text-left ${i === s.recoveryTab ? "bg-[rgb(var(--acc)/0.16)]" : "bg-[rgb(var(--well))] hover:bg-[rgb(var(--hover))]"}`}>
              <div className="font-mono text-[12px] text-[rgb(var(--ink3))]">{r.tab}</div>
              <div className={`text-[13px] whitespace-nowrap ${i === s.recoveryTab ? "text-[rgb(var(--acc))]" : "text-[rgb(var(--ink2))]"}`}>{r.title}</div>
            </button>
          ))}
        </div>
        <div className="mt-3 rounded-xl bg-[rgb(var(--well))] border border-transparent px-3 py-2.5 text-[14px] text-[rgb(var(--ink2))]">{stage.swelling}</div>
        <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <div className="text-[12px] text-[rgb(var(--mute))] mb-1.5">Avoid / watch</div>
            <ul className="space-y-1.5">{stage.precautions.map((t) => <li key={t} className="text-[14px] text-[rgb(var(--ink2))] flex gap-2"><AlertTriangle size={13} className="text-[rgb(var(--warn))] shrink-0 mt-0.5" />{t}</li>)}</ul>
          </div>
          <div>
            <div className="text-[12px] text-[rgb(var(--mute))] mb-1.5">Goals</div>
            <ul className="space-y-1.5">{stage.goals.map((t) => <li key={t} className="text-[14px] text-[rgb(var(--ink2))] flex gap-2"><Check size={13} className="text-[rgb(var(--good))] shrink-0 mt-0.5" />{t}</li>)}</ul>
          </div>
        </div>
        <p className="mt-4 text-[12px] text-[rgb(var(--faint))]">Your surgeon's discharge sheet wins over this.</p>
      </Card>

      <Card title="Fluids & liquid calories" icon={Droplet} right={<span className="font-mono text-[12px] text-[rgb(var(--mute))]">{shortDate(today)}</span>}>
        <div className="grid grid-cols-3 gap-3">
          <Stat label="Fluid" value={pl.ml.toLocaleString()} unit="ml" />
          <Stat label="kcal" value={pl.kcal.toLocaleString()} />
          <Stat label="Protein" value={pl.p} unit="g" />
        </div>
        <div className="mt-3 space-y-2">
          <Bar value={pl.ml} max={s.postTargets.ml} />
          <Bar value={pl.kcal} max={s.postTargets.kcal} tone="amber" />
          <Bar value={pl.p} max={s.postTargets.p} tone="emerald" />
        </div>
        <div className="mt-1 text-[12px] text-[rgb(var(--faint))] font-mono">targets {s.postTargets.ml} ml · {s.postTargets.kcal} kcal · {s.postTargets.p} g</div>
        <div className="mt-3 grid grid-cols-4 gap-2">
          {[50, 100, 250, 500].map((v) => <Btn key={v} onClick={() => updPL((x) => ({ ...x, ml: x.ml + v }))} className="font-mono px-1">+{v}</Btn>)}
        </div>
        <form className="mt-2 grid grid-cols-[1fr_1fr_auto] gap-2" onSubmit={(e) => { e.preventDefault(); const k = num(liq.kcal) ?? 0, pr = num(liq.p) ?? 0; if (!k && !pr) return; updPL((x) => ({ ...x, kcal: x.kcal + Math.round(k), p: x.p + Math.round(pr) })); setLiq({ kcal: "", p: "" }); }}>
          <input value={liq.kcal} inputMode="numeric" placeholder="kcal" onChange={(e) => setLiq({ ...liq, kcal: e.target.value })} className={inputCls + " font-mono"} />
          <input value={liq.p} inputMode="numeric" placeholder="protein g" onChange={(e) => setLiq({ ...liq, p: e.target.value })} className={inputCls + " font-mono"} />
          <Btn variant="primary" type="submit" aria-label="Add liquid calories"><Plus size={16} /></Btn>
        </form>
        <Btn variant="danger" className="mt-2 w-full" onClick={() => updPL((x) => ({ ...x, ml: 0, kcal: 0, p: 0 }))}><RotateCcw size={14} /> Reset today's intake</Btn>
      </Card>

      <Card title="Medication & rinses" icon={Pill} className="md:col-span-2 lg:col-span-3">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3">
          {s.meds.map((m) => {
            const times = (pl.meds || []).filter((x) => x.med === m.id).map((x) => x.t).sort();
            const last = times.length ? new Date(times[times.length - 1]) : null;
            const due = last ? new Date(last.getTime() + m.hours * 36e5) : null;
            const overdue = due && due < now;
            const minsTo = due ? Math.round((due - now) / 6e4) : null;
            return (
              <div key={m.id} className="bg-[rgb(var(--well)/0.55)] rounded-2xl p-3.5">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-sm text-[rgb(var(--ink))]">{m.label}</span>
                  <label className="text-[12px] text-[rgb(var(--mute))] flex items-center gap-1">every
                    <input value={m.hours} inputMode="numeric" onChange={(e) => set((p) => ({ meds: p.meds.map((x) => x.id === m.id ? { ...x, hours: num(e.target.value) || 1 } : x) }))} className="w-10 min-h-[32px] bg-[rgb(var(--well))] border border-transparent rounded px-1 text-center font-mono text-base text-[rgb(var(--ink))]" />h
                  </label>
                </div>
                <div className={`mt-2 font-mono text-[13px] ${overdue ? "text-[rgb(var(--bad))]" : "text-[rgb(var(--ink3))]"}`}>
                  {!last ? "Not logged today" : overdue ? `Due ${Math.abs(minsTo)} min ago` : `Next in ${Math.floor(minsTo / 60)}h ${pad(minsTo % 60)}m`}
                </div>
                <div className="mt-1 flex flex-wrap gap-1">
                  {times.map((t) => <span key={t} className="text-[12px] font-mono text-[rgb(var(--mute))] bg-[rgb(var(--well))] rounded px-1">{new Date(t).toLocaleTimeString(LOC(), { hour: "2-digit", minute: "2-digit" })}</span>)}
                </div>
                <div className="mt-2 flex gap-2">
                  <Btn variant="primary" className="flex-1" onClick={() => updPL((x) => ({ ...x, meds: [...(x.meds || []), { med: m.id, t: new Date().toISOString() }] }))}><Check size={14} /> Taken now</Btn>
                  {times.length > 0 && <Btn aria-label="Undo last" onClick={() => updPL((x) => { const arr = [...(x.meds || [])]; const idx = arr.map((y) => y.med).lastIndexOf(m.id); if (idx > -1) arr.splice(idx, 1); return { ...x, meds: arr }; })}><RotateCcw size={14} /></Btn>}
                </div>
              </div>
            );
          })}
        </div>
        <p className="mt-3 text-[12px] text-[rgb(var(--faint))]">Set intervals to match your prescriptions.</p>
      </Card>
    </div>
  );


  /* ================= MODULE E: CALENDAR ================= */
  const CATS = {
    appt: { label: "Appointment", c: "var(--ink)" },
    ortho: { label: "Ortho", c: "var(--acc)" },
    surgery: { label: "Surgery", c: "var(--bad)" },
    training: { label: "Training", c: "var(--good)" },
    nutrition: { label: "Nutrition", c: "var(--warn)" },
    weight: { label: "Weigh-in", c: "var(--good)" },
    note: { label: "Note", c: "var(--mute)" },
    trip: { label: "Trip", c: "var(--acc)" },
  };
  const ADD_CATS = ["appt", "ortho", "training", "nutrition", "note"];
  const [calMonth, setCalMonth] = useState(() => { const d = new Date(); return new Date(d.getFullYear(), d.getMonth(), 1); });
  const [calDir, setCalDir] = useState(1);
  const [calSel, setCalSel] = useState(localDate());
  const [evForm, setEvForm] = useState({ title: "", cat: "appt", note: "" });
  const allEvents = useMemo(() => {
    const out = [];
    s.ortho.forEach((o) => out.push({ id: "o-" + o.id, date: o.date, title: o.text, cat: "ortho", derived: "Ortho log" }));
    s.weights.forEach((w) => out.push({ id: "w-" + w.id, date: w.date, title: `Weight ${fmt(w.kg)} kg`, cat: "weight", derived: "Weight log" }));
    if (s.surgeryDate) out.push({ id: "surgery", date: s.surgeryDate.slice(0, 10), title: "Surgical window opens", cat: "surgery", derived: "Countdown target" });
    (s.events || []).forEach((e) => out.push(e));
    ((s.trip && s.trip.items) || []).forEach((t) => t.date && out.push({ id: "t-" + t.id, date: t.date, title: (t.time ? t.time + " " : "") + t.title, cat: "trip", derived: "Trip planner" }));
    return out;
  }, [s.ortho, s.weights, s.surgeryDate, s.events, s.trip]);
  const byDate = useMemo(() => {
    const m = {};
    allEvents.forEach((e) => { (m[e.date] = m[e.date] || []).push(e); });
    return m;
  }, [allEvents]);
  const [calPicker, setCalPicker] = useState(false);
  const [pickYear, setPickYear] = useState(() => new Date().getFullYear());
  const calSwipe = useRef(null);
  const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  const monthHasEvents = (y, m) => { const pre = `${y}-${pad(m + 1)}`; return allEvents.some((e) => e.date.startsWith(pre) && e.cat !== "weight"); };
  const jumpTo = (y, m) => { const cur = calMonth.getFullYear() * 12 + calMonth.getMonth(); setCalDir(y * 12 + m > cur ? 1 : -1); setCalMonth(new Date(y, m, 1)); setCalPicker(false); };
  const shiftMonth = (n) => { setCalDir(n); setCalMonth((m) => new Date(m.getFullYear(), m.getMonth() + n, 1)); };
  const monthCells = (() => {
    const first = calMonth, offset = (first.getDay() + 6) % 7; // Monday first
    const days = new Date(first.getFullYear(), first.getMonth() + 1, 0).getDate();
    const cells = [];
    for (let i = 0; i < offset; i++) cells.push(null);
    for (let d = 1; d <= days; d++) cells.push(localDate(new Date(first.getFullYear(), first.getMonth(), d)));
    while (cells.length % 7) cells.push(null);
    return cells;
  })();
  const selEvents = byDate[calSel] || [];
  const upcoming = allEvents.filter((e) => e.date >= today && e.cat !== "weight").sort((a, b) => a.date.localeCompare(b.date)).slice(0, 6);
  const addEvent = (e) => {
    e.preventDefault();
    if (!evForm.title.trim()) return;
    set((p) => ({ events: [...(p.events || []), { id: uid(), date: calSel, title: evForm.title.trim(), cat: evForm.cat, note: evForm.note.trim() }] }));
    setEvForm({ ...evForm, title: "", note: "" });
  };
  const dayLabel = (d) => parseLocal(d).toLocaleDateString(LOC(), { weekday: "long", day: "numeric", month: "long" });

  const CalendarView = (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      <Card className={`lg:col-span-2 ${mode === "portrait" ? "md:col-span-2" : ""}`}>
        <div className="flex items-center gap-1 mb-3">
          <button onClick={() => { setPickYear(calMonth.getFullYear()); setCalPicker((v) => !v); }} className="flex-1 min-w-0 flex items-center gap-1.5 h-10 -ml-1 px-1 rounded-xl text-left whitespace-nowrap [overflow-wrap:normal] overflow-hidden active:opacity-60">
            <span className="text-[19px] font-semibold tracking-tight text-[rgb(var(--ink))]">{calMonth.toLocaleDateString(LOC(), { month: "long" })}</span>
            <span className="text-[19px] text-[rgb(var(--mute))]">{calMonth.getFullYear()}</span>
            <ChevronDown size={18} className={`text-[rgb(var(--acc))] transition-transform duration-300 ${calPicker ? "rotate-180" : ""}`} />
          </button>
          {!calPicker && <>
            <button onClick={() => shiftMonth(-1)} aria-label="Previous month" className="w-10 h-10 rounded-full flex items-center justify-center text-[rgb(var(--acc))] hover:bg-[rgb(var(--hover))] active:scale-90 transition-transform"><ChevronLeft size={20} /></button>
            <button onClick={() => shiftMonth(1)} aria-label="Next month" className="w-10 h-10 rounded-full flex items-center justify-center text-[rgb(var(--acc))] hover:bg-[rgb(var(--hover))] active:scale-90 transition-transform"><ChevronRight size={20} /></button>
          </>}
          <button onClick={() => { const d = new Date(); jumpTo(d.getFullYear(), d.getMonth()); setCalSel(today); }} className="h-8 px-3 ml-1 rounded-full text-[12px] bg-[rgb(var(--well))] text-[rgb(var(--ink2))] active:scale-95 transition-transform">Today</button>
        </div>
        {calPicker ? (
          <div className="pop-item">
            <div className="flex items-center justify-between mb-3">
              <button onClick={() => setPickYear((y) => y - 1)} aria-label="Previous year" className="w-10 h-10 rounded-full flex items-center justify-center text-[rgb(var(--acc))] active:scale-90"><ChevronLeft size={20} /></button>
              <span className="font-mono text-[17px] text-[rgb(var(--ink))]">{pickYear}</span>
              <button onClick={() => setPickYear((y) => y + 1)} aria-label="Next year" className="w-10 h-10 rounded-full flex items-center justify-center text-[rgb(var(--acc))] active:scale-90"><ChevronRight size={20} /></button>
            </div>
            <div className="grid grid-cols-4 gap-2">
              {MONTHS.map((m, i) => {
                const isCur = calMonth.getFullYear() === pickYear && calMonth.getMonth() === i;
                const isNow = new Date().getFullYear() === pickYear && new Date().getMonth() === i;
                return (
                  <button key={m} onClick={() => jumpTo(pickYear, i)} className={`relative h-12 rounded-2xl text-[15px] transition-colors active:scale-95 ${isCur ? "bg-[rgb(var(--ink))] text-[rgb(var(--bg))] font-semibold" : isNow ? "border border-[rgb(var(--acc))] text-[rgb(var(--acc))]" : "bg-[rgb(var(--bg))] text-[rgb(var(--ink2))]"}`}>
                    {m}
                    {monthHasEvents(pickYear, i) && <span className={`absolute bottom-1.5 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full ${isCur ? "bg-[rgb(var(--bg))]" : "bg-[rgb(var(--acc))]"}`} />}
                  </button>
                );
              })}
            </div>
          </div>
        ) : <>
        <div className="grid grid-cols-7 text-center text-[12px] text-[rgb(var(--mute))] mb-1">
          {(lang === "sv" ? ["M", "T", "O", "T", "F", "L", "S"] : ["M", "T", "W", "T", "F", "S", "S"]).map((d, i) => <div key={i} data-notr>{d}</div>)}
        </div>
        <div key={calMonth.toISOString()} className="cal-grid grid grid-cols-7 gap-y-1" style={{ "--cdir": calDir, touchAction: "pan-y" }}
          onPointerDown={(e) => { calSwipe.current = { x: e.clientX, y: e.clientY }; }}
          onPointerUp={(e) => { const st = calSwipe.current; calSwipe.current = null; if (!st) return; const dx = e.clientX - st.x, dy = e.clientY - st.y; if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.5) { calSwipe.swiped = true; setTimeout(() => (calSwipe.swiped = false), 60); shiftMonth(dx < 0 ? 1 : -1); } }}
          onClickCapture={(e) => { if (calSwipe.swiped) { e.stopPropagation(); e.preventDefault(); } }}>
          {monthCells.map((d, i) => {
            if (!d) return <div key={i} />;
            const evs = byDate[d] || [];
            const isSel = d === calSel, isToday = d === today;
            return (
              <button key={d} onClick={() => setCalSel(d)} className="h-12 flex flex-col items-center justify-start pt-1 rounded-xl active:scale-90 transition-transform">
                <span className={`w-8 h-8 rounded-full flex items-center justify-center text-[15px] tabular-nums transition-colors ${isSel ? "bg-[rgb(var(--ink))] text-[rgb(var(--bg))]" : isToday ? "ring-1 ring-[rgb(var(--acc))] text-[rgb(var(--acc))]" : "text-[rgb(var(--ink2))]"}`}>{Number(d.slice(8))}</span>
                <span className="flex gap-[3px] mt-0.5 h-1.5">
                  {[...new Set(evs.map((e) => e.cat))].slice(0, 3).map((c) => <span key={c} className="w-1.5 h-1.5 rounded-full" style={{ background: `rgb(${CATS[c].c})` }} />)}
                </span>
              </button>
            );
          })}
        </div>
        <div className="mt-3 flex flex-wrap gap-x-3 gap-y-1">
          {Object.entries(CATS).filter(([k]) => monthCells.some((d) => d && (byDate[d] || []).some((e) => e.cat === k))).map(([k, v]) => <span key={k} className="inline-flex items-center gap-1.5 text-[12px] text-[rgb(var(--mute))]"><span className="w-1.5 h-1.5 rounded-full" style={{ background: `rgb(${v.c})` }} />{v.label}</span>)}
        </div>
        </>}
      </Card>

      <Card title={dayLabel(calSel)} icon={Calendar}>
        <ul key={calSel} className="tab-in space-y-2">
          {selEvents.map((e) => (
            <li key={e.id} className="flex items-start gap-3 rounded-xl bg-[rgb(var(--well))] border border-transparent px-3 py-2.5">
              <span className="mt-1.5 w-2 h-2 rounded-full shrink-0" style={{ background: `rgb(${CATS[e.cat]?.c || "var(--mute)"})` }} />
              <span className="flex-1 min-w-0">
                <span className={`block text-[15px] text-[rgb(var(--ink))] ${e.derived ? "" : "sel"}`}>{e.title}</span>
                <span className="block text-[12px] text-[rgb(var(--mute))]">{e.derived || CATS[e.cat]?.label}{e.note ? ` · ${e.note}` : ""}</span>
              </span>
              {!e.derived && <button aria-label="Delete" onClick={() => set((p) => ({ events: p.events.filter((x) => x.id !== e.id) }))} className="w-9 h-9 -mr-1 flex items-center justify-center text-[rgb(var(--faint))] hover:text-[rgb(var(--bad))]"><Trash2 size={14} /></button>}
            </li>
          ))}
          {!selEvents.length && <li className="text-[13px] text-[rgb(var(--faint))] py-1">Nothing logged this day</li>}
        </ul>
        <form onSubmit={addEvent} className="mt-4 space-y-2">
          <input value={evForm.title} onChange={(e) => setEvForm({ ...evForm, title: e.target.value })} placeholder="Add an event" className={inputCls} />
          <div className="flex flex-wrap gap-1.5">
            {ADD_CATS.map((k) => (
              <button type="button" key={k} onClick={() => setEvForm({ ...evForm, cat: k })} className={`h-9 px-3.5 rounded-full text-[13px] font-medium inline-flex items-center gap-1.5 transition-colors active:scale-95 ${evForm.cat === k ? "bg-[rgb(var(--ink))] text-[rgb(var(--bg))]" : "bg-[rgb(var(--well))] text-[rgb(var(--ink2))]"}`}>
                {evForm.cat !== k && <span className="w-1.5 h-1.5 rounded-full" style={{ background: `rgb(${CATS[k].c})` }} />}{CATS[k].label}
              </button>
            ))}
          </div>
          <div className="flex gap-2">
            <input value={evForm.note} onChange={(e) => setEvForm({ ...evForm, note: e.target.value })} placeholder="Note (optional)" className={inputCls + " flex-1 !w-auto"} />
            <Btn variant="primary" type="submit" aria-label="Add to calendar"><Plus size={16} /></Btn>
          </div>
        </form>
      </Card>

      <Card title="Coming up" className={mode === "portrait" ? "" : "md:col-span-2 lg:col-span-3"}>
        <ul className="divide-y divide-[rgb(var(--line))]">
          {upcoming.map((e) => (
            <li key={e.id}>
              <button onClick={() => { const d = parseLocal(e.date); setCalMonth(new Date(d.getFullYear(), d.getMonth(), 1)); setCalSel(e.date); }} className="w-full flex items-center gap-3 py-2.5 text-left active:opacity-60">
                <span className="font-mono text-[13px] w-16 shrink-0 text-[rgb(var(--ink3))]">{shortDate(e.date)}</span>
                <span className="w-2 h-2 rounded-full shrink-0" style={{ background: `rgb(${CATS[e.cat]?.c})` }} />
                <span className="flex-1 min-w-0 truncate text-[14px] text-[rgb(var(--ink))]">{e.title}</span>
                <span className="font-mono text-[12px] text-[rgb(var(--mute))]">{Math.round((parseLocal(e.date) - parseLocal(today)) / 864e5)}d</span>
              </button>
            </li>
          ))}
          {!upcoming.length && <li className="text-[13px] text-[rgb(var(--faint))] py-2">Nothing upcoming</li>}
        </ul>
      </Card>
    </div>
  );

  /* ================= MODULE F: RESEARCH ================= */
  const TOPICS = [
    ["Relapse after bimax", "bimaxillary orthognathic surgery skeletal stability relapse"],
    ["Le Fort I advancement", "Le Fort I advancement stability"],
    ["Segmental Le Fort", "segmental Le Fort I osteotomy complications"],
    ["BSSO nerve injury", "sagittal split osteotomy inferior alveolar nerve neurosensory"],
    ["Genioplasty outcomes", "genioplasty outcomes"],
    ["PEEK cheek implants", "patient-specific PEEK implant zygomatic malar"],
    ["Swelling & bromelain", "orthognathic surgery postoperative swelling"],
    ["Weight loss after surgery", "orthognathic surgery weight loss nutrition"],
    ["Airway changes", "bimaxillary advancement airway volume"],
    ["VSP accuracy", "virtual surgical planning orthognathic accuracy"],
    ["Recovery & quality of life", "orthognathic surgery quality of life recovery"],
  ];
  const [researchMode, setResearchMode] = useState("search");
  const [q, setQ] = useState("");
  const [qRun, setQRun] = useState("");
  const [sort, setSort] = useState("rel");
  const [flt, setFlt] = useState({ review: false, free: false, recent: false, any: false });
  const liveTimer = useRef(null);
  useEffect(() => { // warm up the connection so the first search is quick
    try { const l = document.createElement("link"); l.rel = "preconnect"; l.href = "https://www.ebi.ac.uk"; l.crossOrigin = "anonymous"; document.head.appendChild(l); const l2 = document.createElement("link"); l2.rel = "preconnect"; l2.href = "https://eutils.ncbi.nlm.nih.gov"; l2.crossOrigin = "anonymous"; document.head.appendChild(l2); } catch {}
  }, []);
  const [res, setRes] = useState({ state: "idle", items: [], total: 0, cursor: null, more: false });
  const [abstracts, setAbstracts] = useState({}); // id -> raw abstract html ("" = none)
  const [showSaved, setShowSaved] = useState(false);
  const [reader, setReader] = useState(null); // study object
  const searchCache = useRef({});
  const searchAbort = useRef(null);
  const EPMC = "https://www.ebi.ac.uk/europepmc/webservices/rest/search";
  const strip = (t) => String(t || "").replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
  const mapLite = (x) => ({
    id: `${x.source}-${x.id}`, src: x.source, ext: x.id,
    title: strip(x.title),
    authors: strip(x.authorString),
    journal: strip(x.journalTitle || x.bookOrReportDetails?.publisher || ""),
    year: x.pubYear,
    cited: x.citedByCount || 0,
    free: x.isOpenAccess === "Y",
    review: (x.pubTypeList?.pubType || [x.pubType || ""]).some((t) => /review|meta-analysis/i.test(t)),
    url: x.pmid ? `https://pubmed.ncbi.nlm.nih.gov/${x.pmid}/` : x.doi ? `https://doi.org/${x.doi}` : `https://europepmc.org/article/${x.source}/${x.id}`,
  });
  const TOPIC_TERMS = '(orthognathic OR bimaxillary OR bimax OR "Le Fort" OR "sagittal split" OR BSSO OR genioplasty OR "maxillofacial surgery" OR "jaw surgery" OR "dentofacial deformity" OR "dentofacial deformities" OR "maxillary osteotomy" OR "mandibular osteotomy" OR "maxillary advancement" OR "mandibular advancement" OR "mandibular setback" OR "skeletal class III" OR "skeletal class II" OR "mandibular prognathism" OR "facial asymmetry" OR "zygomatic implant" OR "malar implant" OR "craniofacial implant" OR "patient-specific implant" OR "virtual surgical planning")';
  const buildQuery = (qq, f) => {
    let query = `(${qq})`;
    if (!f.any) query += ` AND (TITLE:${TOPIC_TERMS} OR ABSTRACT:${TOPIC_TERMS} OR KW:${TOPIC_TERMS})`;
    if (f.review) query += ' AND PUB_TYPE:"review"';
    if (f.free) query += " AND OPEN_ACCESS:y";
    if (f.recent) { const y = new Date().getFullYear(); query += ` AND PUB_YEAR:[${y - 10} TO ${y}]`; }
    return query;
  };
  const sortParam = (so) => (so === "new" ? "&sort=" + encodeURIComponent("P_PDATE_D desc") : so === "cited" ? "&sort=" + encodeURIComponent("CITED desc") : "");
  // Background: fetch abstracts for a page of results in one request
  const EU = "https://eutils.ncbi.nlm.nih.gov/entrez/eutils";
  const PM_TOPIC = '("Orthognathic Surgical Procedures"[Mesh] OR "Orthognathic Surgery"[Mesh] OR "Osteotomy, Le Fort"[Mesh] OR "Osteotomy, Sagittal Split Ramus"[Mesh] OR "Dentofacial Deformities"[Mesh] OR orthognathic[tiab] OR bimaxillary[tiab] OR bimax[tiab] OR "Le Fort"[tiab] OR "sagittal split"[tiab] OR BSSO[tiab] OR genioplasty[tiab] OR maxillofacial[tiab] OR "jaw surgery"[tiab] OR dentofacial[tiab] OR "maxillary advancement"[tiab] OR "mandibular advancement"[tiab] OR "mandibular setback"[tiab] OR "zygomatic implant"[tiab] OR "malar implant"[tiab] OR "patient-specific implant"[tiab] OR "virtual surgical planning"[tiab])';
  const pmTerm = (qq, f) => {
    let t = `(${qq})`;
    if (!f.any) t += ` AND ${PM_TOPIC}`;
    if (f.review) t += " AND (review[pt] OR systematic review[pt] OR meta-analysis[pt])";
    if (f.free) t += " AND free full text[sb]";
    if (f.recent) { const y = new Date().getFullYear(); t += ` AND ("${y - 10}"[dp] : "3000"[dp])`; }
    return t + " AND hasabstract";
  };
  const unent = (t) => String(t || "").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&amp;/g, "&");
  const mapPM = (d) => {
    const ids = Object.fromEntries((d.articleids || []).map((a) => [a.idtype, a.value]));
    const au = d.authors || [];
    return {
      id: `MED-${d.uid}`, src: "MED", ext: d.uid,
      title: strip(unent(d.title)).replace(/\.$/, ""),
      authors: au.slice(0, 3).map((a) => a.name).join(", ") + (au.length > 3 ? ", et al." : ""),
      journal: unent(d.fulljournalname || d.source || ""),
      year: String(d.pubdate || d.epubdate || "").slice(0, 4),
      cited: null,
      free: !!ids.pmc,
      review: (d.pubtype || []).some((t) => /review|meta-analysis/i.test(t)),
      url: `https://pubmed.ncbi.nlm.nih.gov/${d.uid}/`,
    };
  };
  const pmSearch = async (qq, { so = "rel", f = {}, start = 0, size = 15, signal } = {}) => {
    const r = await fetch(`${EU}/esearch.fcgi?db=pubmed&retmode=json&retmax=${size}&retstart=${start}&sort=${so === "new" ? "pub_date" : "relevance"}&term=${encodeURIComponent(pmTerm(qq, f))}`, { signal });
    if (!r.ok) throw new Error(r.status);
    const j = await r.json();
    const ids = j.esearchresult?.idlist || [], total = +(j.esearchresult?.count || 0);
    if (!ids.length) return { items: [], total, next: null };
    const r2 = await fetch(`${EU}/esummary.fcgi?db=pubmed&retmode=json&id=${ids.join(",")}`, { signal });
    if (!r2.ok) throw new Error(r2.status);
    const j2 = await r2.json();
    const items = ids.map((id) => j2.result?.[id]).filter((d) => d && !d.error).map(mapPM);
    return { items, total, next: start + size < total ? `pm:${start + size}` : null };
  };
  const pmAbstracts = async (pmids, signal) => {
    const r = await fetch(`${EU}/efetch.fcgi?db=pubmed&retmode=xml&rettype=abstract&id=${pmids.join(",")}`, { signal });
    if (!r.ok) throw new Error(r.status);
    const xml = new DOMParser().parseFromString(await r.text(), "text/xml");
    const esc = (t) => t.replace(/</g, "‹").replace(/>/g, "›");
    const out = {};
    xml.querySelectorAll("PubmedArticle").forEach((a) => {
      const id = a.querySelector("MedlineCitation > PMID")?.textContent; if (!id) return;
      out[`MED-${id}`] = [...a.querySelectorAll("Abstract > AbstractText")].map((t) => { const l = t.getAttribute("Label"); return (l ? `<h4>${esc(l.charAt(0) + l.slice(1).toLowerCase())}</h4>` : "") + esc(t.textContent || ""); }).join(" ");
    });
    return out;
  };
  const prefetchAbstracts = async (items) => {
    const med = items.filter((it) => it.src === "MED" && abstracts[it.id] === undefined).slice(0, 20);
    if (med.length) {
      try { const got = await pmAbstracts(med.map((it) => it.ext)); med.forEach((it) => { if (got[it.id] === undefined) got[it.id] = ""; }); setAbstracts((a) => ({ ...a, ...got })); } catch {}
      items = items.filter((it) => it.src !== "MED");
    }
    const need = items.filter((it) => abstracts[it.id] === undefined).slice(0, 15);
    if (!need.length) return;
    const query = need.map((it) => `(EXT_ID:${it.ext} AND SRC:${it.src})`).join(" OR ");
    try {
      const r = await fetch(`${EPMC}?format=json&resultType=core&pageSize=${need.length}&query=${encodeURIComponent(query)}`);
      const j = await r.json();
      const got = {};
      (j.resultList?.result || []).forEach((x) => { got[`${x.source}-${x.id}`] = x.abstractText || ""; });
      need.forEach((it) => { if (got[it.id] === undefined) got[it.id] = ""; });
      setAbstracts((a) => ({ ...a, ...got }));
    } catch { /* ignore; reader will retry */ }
  };
  const fetchOneAbstract = async (it) => {
    if (it.src === "MED") { try { const got = await pmAbstracts([it.ext]); if (got[it.id]) { setAbstracts((a) => ({ ...a, [it.id]: got[it.id] })); return; } } catch {} }
    try {
      const r = await fetch(`${EPMC}?format=json&resultType=core&pageSize=1&query=${encodeURIComponent(`EXT_ID:${it.ext} AND SRC:${it.src}`)}`);
      const j = await r.json();
      setAbstracts((a) => ({ ...a, [it.id]: j.resultList?.result?.[0]?.abstractText || "" }));
    } catch { setAbstracts((a) => ({ ...a, [it.id]: "" })); }
  };
  const runSearch = async (term, opts = {}) => {
    const qq = (term ?? q).trim();
    if (!qq) return;
    const so = opts.sort ?? sort, f = opts.flt ?? flt;
    const append = !!opts.cursor;
    setQ(qq); setQRun(qq); setShowSaved(false);
    const key = JSON.stringify([qq, so, f, opts.cursor || "*"]);
    if (!append && searchCache.current[key]) { setRes(searchCache.current[key]); prefetchAbstracts(searchCache.current[key].items); return; }
    searchAbort.current?.abort();
    const ctrl = new AbortController(); searchAbort.current = ctrl;
    setRes((r) => ({ ...r, state: append ? "more" : "loading" }));
    const pmCursor = opts.cursor && String(opts.cursor).startsWith("pm:");
    if (so !== "cited" && (!opts.cursor || pmCursor)) {
      try {
        const start = pmCursor ? +String(opts.cursor).slice(3) : 0;
        const out0 = await pmSearch(qq, { so, f, start, size: 15, signal: ctrl.signal });
        setRes((prev) => {
          const out = { state: "done", items: append ? [...prev.items, ...out0.items] : out0.items, total: out0.total, cursor: out0.next, more: !!out0.next };
          if (!append) searchCache.current[key] = out;
          return out;
        });
        (window.requestIdleCallback || ((fn) => setTimeout(fn, 200)))(() => prefetchAbstracts(out0.items));
        return;
      } catch (e) {
        if (e.name === "AbortError") return;
        if (pmCursor) { setRes((r) => ({ ...r, state: "done", more: false })); return; }
        /* fall through to Europe PMC */
      }
    }
    try {
      const url = `${EPMC}?format=json&resultType=lite&pageSize=15&cursorMark=${encodeURIComponent(opts.cursor || "*")}&query=${encodeURIComponent(buildQuery(qq, f))}${sortParam(so)}`;
      const r = await fetch(url, { signal: ctrl.signal });
      if (!r.ok) throw new Error(r.status);
      const j = await r.json();
      const items = (j.resultList?.result || []).map(mapLite);
      const next = j.nextCursorMark && j.nextCursorMark !== (opts.cursor || "*") ? j.nextCursorMark : null;
      setRes((prev) => {
        const out = { state: "done", items: append ? [...prev.items, ...items] : items, total: j.hitCount || items.length, cursor: next, more: !!next && items.length === 15 };
        if (!append) searchCache.current[key] = out;
        return out;
      });
      (window.requestIdleCallback || ((f) => setTimeout(f, 250)))(() => prefetchAbstracts(items));
    } catch (e) {
      if (e.name === "AbortError") return;
      setRes((r) => ({ ...r, state: append ? "done" : "error" }));
    }
  };
  const isSaved = (id) => (s.savedStudies || []).some((x) => x.id === id);
  const toggleSave = (it) => set((p) => ({ savedStudies: isSaved(it.id) ? p.savedStudies.filter((x) => x.id !== it.id) : [{ ...it, abs: abstracts[it.id] ?? it.abs ?? "", savedAt: today }, ...(p.savedStudies || [])] }));
  const ext = (qq) => [
    ["PubMed", `https://pubmed.ncbi.nlm.nih.gov/?term=${encodeURIComponent(qq)}`],
    ["Google Scholar", `https://scholar.google.com/scholar?q=${encodeURIComponent(qq)}`],
    ["WebMD", `https://www.webmd.com/search/search_results/default.aspx?query=${encodeURIComponent(qq)}`],
    ["ClinicalTrials.gov", `https://clinicaltrials.gov/search?term=${encodeURIComponent(qq)}`],
  ];
  const list = showSaved ? (s.savedStudies || []) : res.items;

  // Split an abstract into labelled sections
  const HEADS = "Background|Objectives?|Purpose|Aims?|Introduction|Context|Methods?|Materials and methods|Patients and methods|Study design|Design|Setting|Participants|Interventions?|Main outcome measures?|Results?|Findings|Conclusions?|Conclusions and relevance|Clinical relevance|Clinical significance|Interpretation|Discussion|Level of evidence|Registration|Trial registration|Clinical trial number|Funding";
  const parseAbstract = (raw) => {
    const html = String(raw || "");
    let parts = [];
    if (/<h4>/i.test(html)) {
      const bits = html.split(/<h4>(.*?)<\/h4>/i);
      if (strip(bits[0])) parts.push({ h: "", t: strip(bits[0]) });
      for (let i = 1; i < bits.length; i += 2) parts.push({ h: strip(bits[i]), t: strip(bits[i + 1]) });
    } else {
      const txt = strip(html);
      const re = new RegExp(`(^|[.!?]\\s+)(${HEADS})(?:\\s*:\\s*|\\s+(?=[A-Z]))`, "g");
      let last = 0, lastH = "", m;
      while ((m = re.exec(txt))) {
        const chunk = txt.slice(last, m.index + m[1].length).trim();
        if (chunk || lastH) parts.push({ h: lastH, t: chunk });
        lastH = m[2]; last = m.index + m[0].length;
      }
      parts.push({ h: lastH, t: txt.slice(last).trim() });
    }
    parts = parts.filter((p) => p.t);
    const isConc = (h) => /conclu|interpretation|clinical relevance|clinical significance/i.test(h);
    const bottom = parts.find((p) => isConc(p.h));
    const rest = parts.filter((p) => p !== bottom && !/registration|clinical trial number|funding/i.test(p.h));
    const meta = parts.filter((p) => /registration|clinical trial number|funding/i.test(p.h));
    return { bottom, rest, meta };
  };
  const openReader = (it) => {
    setReader(it);
    if (abstracts[it.id] === undefined && it.abs === undefined) fetchOneAbstract(it);
    setMsg(""); setDragY(0); setSheetKind("study"); setSheet("open");
  };

  const StudyItem = (it, i) => (
    <li key={it.id} className="pop-item rounded-2xl bg-[rgb(var(--well))] border border-transparent" style={{ animationDelay: `${Math.min(i % 15, 10) * 25}ms` }}>
      <div className="flex items-start gap-1 p-3.5 pb-0">
        <button onClick={() => openReader(it)} className="flex-1 min-w-0 text-left text-[15px] leading-snug text-[rgb(var(--ink))] active:opacity-60">{it.title}</button>
        <button onClick={() => toggleSave(it)} aria-label={isSaved(it.id) ? "Remove from saved" : "Save study"} className="w-9 h-9 -mt-1.5 -mr-1.5 shrink-0 rounded-full flex items-center justify-center active:scale-90 transition-transform">
          <Star size={17} className={isSaved(it.id) ? "fill-[rgb(var(--warn))] text-[rgb(var(--warn))]" : "text-[rgb(var(--faint))]"} />
        </button>
      </div>
      <button onClick={() => openReader(it)} className="w-full text-left px-3.5 pb-3.5 active:opacity-60">
        <div className="mt-1 text-[12px] text-[rgb(var(--mute))] truncate">{[it.journal, it.year].filter(Boolean).join(" · ")}</div>
        <div className="mt-2 flex flex-wrap items-center gap-1.5 text-[12px]">
          {it.review && <span className="px-2 py-0.5 rounded-full bg-[rgb(var(--acc)/0.12)] text-[rgb(var(--acc))]">Review</span>}
          {it.free && <span className="px-2 py-0.5 rounded-full bg-[rgb(var(--good)/0.12)] text-[rgb(var(--good))]">Free full text</span>}
          {it.cited != null && <span className="px-2 py-0.5 rounded-full bg-[rgb(var(--well))] text-[rgb(var(--ink3))] font-mono">cited {it.cited}</span>}
          <span className="ml-auto inline-flex items-center gap-0.5 text-[12px] text-[rgb(var(--ink3))]">Summary <ChevronRight size={14} /></span>
        </div>
      </button>
    </li>
  );
  const Skeleton = (i) => (
    <li key={"sk" + i} className="rounded-2xl bg-[rgb(var(--well))] border border-transparent p-3.5 space-y-2.5">
      <div className="shimmer h-4 rounded-md w-[92%]" /><div className="shimmer h-4 rounded-md w-[70%]" />
      <div className="shimmer h-3 rounded-md w-[45%]" /><div className="flex gap-1.5"><div className="shimmer h-5 w-16 rounded-full" /><div className="shimmer h-5 w-20 rounded-full" /></div>
    </li>
  );

  const readerBody = reader && (() => {
    const raw = abstracts[reader.id] ?? reader.abs;
    const loading = raw === undefined;
    const { bottom, rest, meta } = parseAbstract(raw);
    return (
      <div className="px-4">
        <h3 className="sel text-[19px] leading-snug font-semibold tracking-tight text-[rgb(var(--ink))] [text-wrap:balance]">{reader.title}</h3>
        {reader.authors && <div className="mt-1.5 text-[13px] text-[rgb(var(--ink3))] line-clamp-2">{reader.authors}</div>}
        <div className="mt-1 text-[13px] text-[rgb(var(--mute))]">{[reader.journal, reader.year].filter(Boolean).join(" · ")}</div>
        <div className="mt-3 flex flex-wrap gap-1.5 text-[12px]">
          {reader.review && <span className="px-2 py-0.5 rounded-full bg-[rgb(var(--acc)/0.12)] text-[rgb(var(--acc))]">Review</span>}
          {reader.free && <span className="px-2 py-0.5 rounded-full bg-[rgb(var(--good)/0.12)] text-[rgb(var(--good))]">Free full text</span>}
          {reader.cited != null && <span className="px-2 py-0.5 rounded-full bg-[rgb(var(--well))] text-[rgb(var(--ink3))] font-mono">cited {reader.cited}</span>}
        </div>

        {loading && <div className="mt-5 space-y-2.5">{[96, 88, 92, 60].map((w, i) => <div key={i} className="shimmer h-3.5 rounded-md" style={{ width: w + "%" }} />)}</div>}
        {!loading && !bottom && !rest.length && <p className="mt-5 text-[14px] text-[rgb(var(--mute))]">No summary available for this study — open it to read more.</p>}

        {bottom && (
          <div className="mt-5 rounded-2xl p-4 bg-[rgb(var(--acc)/0.08)] border border-[rgb(var(--acc)/0.25)]">
            <div className="text-[12px] font-semibold text-[rgb(var(--acc))] mb-1.5">Bottom line</div>
            <p className="sel text-[15px] leading-relaxed text-[rgb(var(--ink))]">{bottom.t}</p>
          </div>
        )}
        {rest.length > 0 && (
          <div className="mt-5 space-y-4">
            {rest.map((p, i) => (
              <section key={i}>
                {p.h && <div className="text-[12px] font-semibold text-[rgb(var(--mute))] mb-1">{p.h}</div>}
                <p className="sel text-[15px] leading-[1.65] text-[rgb(var(--ink2))]">{p.t}</p>
              </section>
            ))}
          </div>
        )}
        {meta.length > 0 && <div className="mt-5 pt-3 border-t border-[rgb(var(--line))] space-y-1">{meta.map((p, i) => <div key={i} className="text-[12px] text-[rgb(var(--mute))]"><span className="font-medium">{p.h}:</span> {p.t}</div>)}</div>}

        <button onClick={() => openAI(reader)} className="mt-6 w-full min-h-[48px] rounded-2xl border border-[rgb(var(--warn)/0.4)] bg-[rgb(var(--warn)/0.08)] text-[15px] text-[rgb(var(--ink))] flex items-center justify-center gap-2 active:scale-[0.97] transition-transform"><Sparkles size={16} className="text-[rgb(var(--warn))]" /> Ask AI about this study</button>
        <div className="mt-2 grid grid-cols-2 gap-2">
          <a href={reader.url} target="_blank" rel="noopener noreferrer" className="min-h-[48px] rounded-2xl bg-[rgb(var(--ink))] text-[rgb(var(--bg))] font-semibold text-[15px] flex items-center justify-center gap-2 active:scale-[0.97] transition-transform">Open study <ExternalLink size={15} /></a>
          <button onClick={() => toggleSave(reader)} className="min-h-[48px] rounded-2xl bg-[rgb(var(--well))] text-[15px] text-[rgb(var(--ink))] flex items-center justify-center gap-2 active:scale-[0.97] transition-transform">
            <Star size={16} className={isSaved(reader.id) ? "fill-[rgb(var(--warn))] text-[rgb(var(--warn))]" : ""} /> {isSaved(reader.id) ? "Saved" : "Save"}
          </button>
        </div>
      </div>
    );
  })();

  const ResearchSearch = (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
      <Card title="Search studies" icon={Search} className="lg:col-span-2">
        <form onSubmit={(e) => { e.preventDefault(); clearTimeout(liveTimer.current); runSearch(); try { document.activeElement?.blur(); } catch {} }} className="flex gap-2">
          <div className="relative flex-1">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-[rgb(var(--mute))] pointer-events-none" />
            <input type="search" enterKeyHint="search" value={q} onChange={(e) => { const v = e.target.value; setQ(v); clearTimeout(liveTimer.current); if (v.trim().length >= 3) liveTimer.current = setTimeout(() => runSearch(v), 450); }} placeholder="e.g. bimax relapse, BSSO nerve" className={inputCls + " !pl-9 rounded-full"} />
          </div>
          <Btn variant="primary" type="submit" className="rounded-full px-4">Search</Btn>
        </form>
        <div className="mt-3 flex gap-1.5 overflow-x-auto -mx-1 px-1 pb-1 hs">
          {[["rel", "Best match"], ["new", "Newest"], ["cited", "Most cited"]].map(([k, l]) => (
            <button key={k} onClick={() => { setSort(k); if (qRun) runSearch(qRun, { sort: k }); }} className={`shrink-0 h-8 px-3 rounded-full text-[12px] border transition-colors active:scale-95 ${sort === k ? "bg-[rgb(var(--ink))] text-[rgb(var(--bg))] border-transparent" : "border-transparent bg-[rgb(var(--well))] text-[rgb(var(--ink3))]"}`}>{l}</button>
          ))}
          <span className="w-px shrink-0 bg-[rgb(var(--line))] mx-1" />
          {[["review", "Reviews"], ["free", "Free full text"], ["recent", "Last 10 yrs"], ["any", "All topics"]].map(([k, l]) => (
            <button key={k} onClick={() => { const nf = { ...flt, [k]: !flt[k] }; setFlt(nf); if (qRun) runSearch(qRun, { flt: nf }); }} className={`shrink-0 h-8 px-3 rounded-full text-[12px] transition-colors active:scale-95 ${flt[k] ? "bg-[rgb(var(--acc)/0.18)] text-[rgb(var(--acc))]" : "bg-[rgb(var(--well))] text-[rgb(var(--ink3))]"}`}>{flt[k] ? "✓ " : ""}{l}</button>
          ))}
        </div>

        <div className="mt-4 flex items-center justify-between gap-3">
          <div className="min-w-0 text-[12px] text-[rgb(var(--mute))]">
            {showSaved ? `${(s.savedStudies || []).length} saved` : res.state === "done" ? `${res.total.toLocaleString()} results for “${qRun}”` : res.state === "loading" ? "Searching…" : "PubMed · ranked by best match"}
          </div>
          <button onClick={() => setShowSaved((v) => !v)} className={`shrink-0 whitespace-nowrap h-8 px-3 rounded-full text-[12px] border inline-flex items-center gap-1.5 active:scale-95 transition-transform ${showSaved ? "bg-[rgb(var(--ink))] text-[rgb(var(--bg))] border-transparent" : "border-transparent bg-[rgb(var(--well))] text-[rgb(var(--ink3))]"}`}><Star size={12} /> Saved</button>
        </div>

        {res.state === "loading" && !showSaved && <ul className="mt-3 space-y-2.5">{[0, 1, 2, 3].map(Skeleton)}</ul>}
        {res.state === "error" && !showSaved && (
          <div className="mt-3 rounded-2xl bg-[rgb(var(--well))] p-4 text-[13px] text-[rgb(var(--ink3))]">Couldn't reach the study database from here. It works in the installed app (GitHub version); the links below work everywhere.</div>
        )}
        {res.state === "idle" && !showSaved && (
          <div className="mt-3">
            <div className="text-[12px] text-[rgb(var(--mute))] mb-2">Start with a topic</div>
            <div className="flex flex-wrap gap-1.5">
              {TOPICS.map(([l, term]) => <button key={l} onClick={() => runSearch(term)} className="h-9 px-3 rounded-full text-[13px] bg-[rgb(var(--well))] text-[rgb(var(--ink2))] hover:bg-[rgb(var(--hover))] active:scale-95 transition-transform">{l}</button>)}
            </div>
          </div>
        )}
        {(showSaved || res.state === "done" || res.state === "more") && (
          <ul key={showSaved ? "saved" : qRun + sort + JSON.stringify(flt)} className="mt-3 space-y-2.5">
            {list.map(StudyItem)}
            {!list.length && <li className="text-[13px] text-[rgb(var(--faint))] py-3">{showSaved ? "Tap ☆ on a study to save it here" : "No results — try broader words"}</li>}
            {!showSaved && res.more && (
              <li><Btn className="w-full rounded-2xl" onClick={() => runSearch(qRun, { cursor: res.cursor })}>{res.state === "more" ? <Loader2 size={16} className="animate-spin" /> : "Show more"}</Btn></li>
            )}
          </ul>
        )}
      </Card>

      <div className="space-y-4">
        <Card title="Search elsewhere" icon={ExternalLink}>
          <div className="grid grid-cols-2 gap-2">
            {ext(q || "bimaxillary orthognathic surgery").map(([l, u]) => (
              <a key={l} href={u} target="_blank" rel="noopener noreferrer" className="min-h-[44px] px-3 rounded-xl bg-[rgb(var(--well))] text-[13px] text-[rgb(var(--ink2))] flex items-center justify-between gap-2 active:scale-[0.97] transition-transform">{l}<ExternalLink size={12} className="text-[rgb(var(--mute))]" /></a>
            ))}
          </div>
          <p className="mt-2 text-[12px] text-[rgb(var(--mute))]">Uses what's in the search box.</p>
        </Card>
        <Card title="Reading tips" icon={BookOpen}>
          <ul className="space-y-1.5 text-[13px] text-[rgb(var(--ink3))]">
            <li>Reviews and meta-analyses summarise many studies — start there.</li>
            <li>Check the year: fixation and VSP have changed a lot since 2015.</li>
            <li>Small case series ≠ strong evidence.</li>
            <li>Take questions to your surgeon rather than changing your plan.</li>
          </ul>
        </Card>
      </div>
    </div>
  );

  /* ================= More menu + Backup sheet ================= */
  const [importText, setImportText] = useState("");
  const [msg, setMsg] = useState("");
  const [pasteOpen, setPasteOpen] = useState(false);
  const [confirmReset, setConfirmReset] = useState(false);
  const [dragY, setDragY] = useState(0);
  const drag = useRef(null);
  const fileRef = useRef(null);
  const exportJson = () => JSON.stringify(s, null, 2);
  const flash = (t) => { setMsg(t); clearTimeout(flash.t); flash.t = setTimeout(() => setMsg(""), 2600); };
  const doImport = (txt) => {
    try {
      const data = JSON.parse(txt);
      const base = defaultState();
      setS({ ...base, ...data, ceph: { ...base.ceph, ...data.ceph }, vsp: { ...base.vsp, ...data.vsp } });
      flash("Backup restored");
      setImportText(""); setPasteOpen(false);
    } catch {
      flash("That isn't a valid backup");
    }
  };
  const download = () => {
    try {
      const blob = new Blob([exportJson()], { type: "application/json" });
      const a = document.createElement("a");
      a.href = URL.createObjectURL(blob);
      a.download = `my-bimax-backup-${localDate()}.json`;
      a.click();
      flash("Saving file…");
    } catch {
      flash("Saving blocked here — use Copy");
    }
  };
  const copyBackup = async () => {
    try { await navigator.clipboard.writeText(exportJson()); flash("Backup copied"); }
    catch { flash("Copy blocked by the browser"); }
  };

  const openAiSettings = () => { setDragY(0); setKeyOpen(true); setSheetKind("aiset"); setSheet("open"); };
  const openSheet = () => { setMsg(""); setPasteOpen(false); setConfirmReset(false); setDragY(0); setSheetKind("backup"); setSheet("open"); };
  const closeSheet = () => { setSheet((v) => (v ? "closing" : v)); setTimeout(() => { setSheet(false); setDragY(0); }, 300); };
  const openMenu = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    setMenu((m) => (m && !m.closing ? null : { rect: { top: r.top, left: r.left, right: r.right, bottom: r.bottom }, closing: false }));
  };
  const closeMenu = (then) => {
    setMenu((m) => (m ? { ...m, closing: true } : m));
    setTimeout(() => { setMenu(null); then && then(); }, 150);
  };
  useEffect(() => {
    const k = (e) => { if (e.key === "Escape") { if (menu) closeMenu(); else if (sheet) closeSheet(); } };
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  });
  // keyboard shortcuts for computers: Ctrl/Cmd + 1–9 switch tabs, Ctrl/Cmd + K asks the AI
  useEffect(() => {
    const k = (e) => {
      if (!(e.ctrlKey || e.metaKey) || e.altKey || e.shiftKey) return;
      if (/^[1-9]$/.test(e.key)) { const n = NAVV[+e.key - 1]; if (n) { e.preventDefault(); go(n.id); } }
      else if (e.key.toLowerCase() === "k") { e.preventDefault(); openAI(); }
    };
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  });

  const [menuH, setMenuH] = useState(0);
  const menuRef = useRef(null);
  useLayoutEffect(() => { if (menu && menuRef.current) { const el = menuRef.current, h = el.scrollHeight + (el.offsetHeight - el.clientHeight); if (Math.abs(h - menuH) > 2) setMenuH(h); } });
  const MENU_ITEMS_COUNT = 8;
  const menuPos = (() => {
    if (!menu) return {};
    const W = window.innerWidth, H = window.innerHeight, r = menu.rect, M = 12;
    let sat = 0;
    try { const pr = document.createElement("div"); pr.style.cssText = "position:fixed;top:0;height:env(safe-area-inset-top);visibility:hidden"; document.body.appendChild(pr); sat = pr.offsetHeight; pr.remove(); } catch {}
    const leftSide = r.left < W / 2;
    const h = leftSide ? { left: r.right + 10 } : (r.top > H - 110 ? { right: Math.max(10, W - r.right) } : { right: W - r.left + 10 });
    const maxHeight = `calc(100dvh - ${sat + M}px - env(safe-area-inset-bottom) - ${M}px)`;
    if (r.top > H - 110) return { ...h, bottom: H - r.top + 10, maxHeight, transformOrigin: `bottom ${leftSide ? "left" : "right"}` };
    // horizontal pill at the very top (unfolded portrait): drop straight down below the button
    if (!leftSide && r.bottom < 140) return { right: Math.max(10, W - r.right), top: r.bottom + 8, maxHeight, transformOrigin: "top right" };
    // always unfold downward from the top edge; if the menu wouldn't fit below the button, start it higher
    // just enough that every item is visible without scrolling
    const need = menuH || MENU_ITEMS_COUNT * 50 + 12;
    const top = Math.max(sat + 8, Math.min(r.top, H - M - need));
    return { ...h, top, maxHeight: H - top - M, transformOrigin: `top ${leftSide ? "left" : "right"}` };
  })();

  const MENU_ITEMS = [
    { icon: SlidersHorizontal, label: "Customize", sub: "Tabs and Overview cards", run: () => openLayout() },
    { icon: Languages, label: lang === "sv" ? "Språk: Svenska" : "Language: English", sub: lang === "sv" ? "Tryck för English" : "Tap for Svenska", run: () => setLang(lang === "sv" ? "en" : "sv") },
    { icon: KeyRound, label: "AI settings", sub: (() => { let k = ""; try { k = localStorage.getItem("my-bimax-gemini-key") || ""; } catch {} return k ? `Gemini key ••••${k.slice(-4)}` : "Add your Gemini API key"; })(), run: () => openAiSettings() },
    { icon: Database, label: "Backup & data", sub: "Copy, save or restore", run: openSheet },
    { icon: Wand2, label: "Setup guide", sub: planLabel(s.plan), run: () => setSetupOpen(true) },
    ...(DESK ? [{ icon: Download, label: "Check for updates", sub: `My Bimax for Windows ${DESK.version}`, run: () => { setDeskUpd({ kind: "checking" }); DESK.checkUpdates().then((r) => setDeskUpd(r && r.ready ? r : { kind: "latest" })).catch(() => setDeskUpd({ kind: "offline" })); } }] : [{ icon: Info, label: "Layout check", sub: "Shows screen measurements", run: () => setDiag((v) => !v) }]),
    ...(fsEnabled ? [{ icon: isFs ? Minimize2 : Maximize2, label: isFs ? "Exit full screen" : "Full screen", run: toggleFs }] : []),
  ];

  const Menu = menu && (
    <div className="fixed inset-0 z-50" onClick={() => closeMenu()}>
      <div
        role="menu"
        ref={menuRef}
        className={`pop ${menu.closing ? "closing" : ""} fixed min-w-[232px] overflow-y-auto overscroll-contain p-1.5 rounded-2xl bg-[rgb(var(--card)/0.92)] backdrop-blur-xl border border-[rgb(var(--line))] shadow-[0_16px_48px_rgba(0,0,0,0.35)]`}
        style={menuPos}
        onClick={(e) => e.stopPropagation()}
      >
        {[...MENU_ITEMS, ...(DESK ? [] : [{ preview: true }])].map((it, i) => it.preview ? (
          <div key="preview" className="pop-item flex items-center gap-3 px-3 min-h-[44px]" style={{ animationDelay: `${40 + i * 30}ms` }}>
            <UnfoldHorizontal size={18} className="text-[rgb(var(--ink3))] shrink-0" />
            <span className="text-[15px] text-[rgb(var(--ink))] mr-auto">Preview</span>
            <button onClick={() => closeMenu(() => playAnim("unfold"))} className="h-8 px-3 rounded-full bg-[rgb(var(--well))] text-[13px] text-[rgb(var(--ink2))] active:scale-95">Unfold</button>
            <button onClick={() => closeMenu(() => playAnim("fold"))} className="h-8 px-3 rounded-full bg-[rgb(var(--well))] text-[13px] text-[rgb(var(--ink2))] active:scale-95">Fold</button>
          </div>
        ) : (
          <button
            key={it.label}
            role="menuitem"
            onClick={() => closeMenu(it.run)}
            className="pop-item w-full min-h-[44px] py-1.5 flex items-center gap-3 px-3 rounded-xl text-left hover:bg-[rgb(var(--hover))] active:bg-[rgb(var(--hover))] active:scale-[0.98] transition-transform"
            style={{ animationDelay: `${40 + i * 30}ms` }}
          >
            <it.icon size={18} className="text-[rgb(var(--ink3))] shrink-0" />
            <span className="min-w-0">
              <span className="block text-[15px] leading-5 text-[rgb(var(--ink))]">{it.label}</span>
              {it.sub && <span className="block text-[12px] leading-4 text-[rgb(var(--mute))]">{it.sub}</span>}
            </span>
          </button>
        ))}
      </div>
    </div>
  );

  const sheetEl = useRef(null);
  const onDragStart = (e) => { drag.current = { y: e.clientY, samples: [[performance.now(), e.clientY]] }; e.currentTarget.setPointerCapture?.(e.pointerId); };
  const onDragMove = (e) => {
    const dr = drag.current; if (!dr) return;
    const raw = e.clientY - dr.y, d = raw > 0 ? raw : raw / 6;
    const now = performance.now(); dr.samples.push([now, e.clientY]); while (dr.samples.length > 2 && now - dr.samples[0][0] > 90) dr.samples.shift();
    dr.d = d;
    if (dr.raf) return; // at most one style write per displayed frame, whatever the refresh rate
    dr.raf = requestAnimationFrame(() => { dr.raf = 0; const el = sheetEl.current; if (!el) return; el.style.transition = "none"; el.style.transform = `translateY(${dr.d}px)`; el.style.setProperty("--dy", `${Math.max(0, dr.d)}px`); });
  };
  const onDragEnd = () => {
    const dr = drag.current; if (!dr) return;
    drag.current = null; cancelAnimationFrame(dr.raf);
    const a = dr.samples[0], b = dr.samples[dr.samples.length - 1];
    const v = (b[1] - a[1]) / Math.max(1, b[0] - a[0]); // px/ms over the last ~90 ms
    const d = dr.d || 0, el = sheetEl.current;
    if (d > 110 || v > 0.6) { if (el) el.style.setProperty("--dy", `${Math.max(0, d)}px`); closeSheet(); setTimeout(() => { if (el) { el.style.transform = ""; el.style.transition = ""; } }, 320); }
    else if (el) { el.style.transition = "transform .5s cubic-bezier(.22,.8,.26,1)"; el.style.transform = "translateY(0px)"; setTimeout(() => { if (!drag.current) { el.style.transform = ""; el.style.transition = ""; } }, 520); }
  };

  /* ================= Ask AI (Gemini) ================= */
  const lsGet = (k, d) => { try { return localStorage.getItem(k) ?? d; } catch { return d; } };
  const lsSet = (k, v) => { try { v === null ? localStorage.removeItem(k) : localStorage.setItem(k, v); } catch {} };
  const isClaudeAi = typeof window !== "undefined" && !!window.claude; // the claude.ai copy can't reach Google
  const [gemKey, setGemKeyState] = useState(() => lsGet("my-bimax-gemini-key", ""));
  const [keyDraft, setKeyDraft] = useState("");
  const [keyOpen, setKeyOpen] = useState(false);
  const [sugOpen, setSugOpen] = useState(false);
  const aiTabRef = useRef(null);
  const [aiTabMinH, setAiTabMinH] = useState(420);
  useLayoutEffect(() => {
    const measure = () => {
      const el = aiTabRef.current; if (!el) return;
      const sc = el.closest(".scroller"); if (!sc) return;
      const top = el.getBoundingClientRect().top - sc.getBoundingClientRect().top + sc.scrollTop;
      const mainEl = el.closest("main");
      const padB = mainEl ? parseFloat(getComputedStyle(mainEl).paddingBottom) || 0 : 0;
      setAiTabMinH(Math.max(320, Math.round(sc.clientHeight - top - padB)));
    };
    measure();
    const ts = [120, 450, 800, 1400].map((d) => setTimeout(measure, d));
    let ro; try { const sc = aiTabRef.current?.closest(".scroller"); if (sc && typeof ResizeObserver !== "undefined") { ro = new ResizeObserver(measure); ro.observe(sc); } } catch {}
    document.fonts?.ready?.then(measure).catch(() => {});
    window.addEventListener("resize", measure);
    return () => { ts.forEach(clearTimeout); ro?.disconnect(); window.removeEventListener("resize", measure); };
  }, [tab, researchMode, mode, navKey, boot]);
  const setGemKey = (v) => { setGemKeyState(v); lsSet("my-bimax-gemini-key", v || null); setModels(null); };
  const DEFAULT_MODELS = [
    { id: "gemini-4-hydrogen", label: "Gemini 4 Hydrogen" },
    { id: "gemini-4-argon", label: "Gemini 4 Argon" },
    { id: "gemini-4-carbon", label: "Gemini 4 Carbon" },
    { id: "gemini-flash-latest", label: "Gemini Flash (latest)" },
  ];
  // Gemini 4 Hydrogen only, with Low / Medium / High thinking
  const levelsFor = () => ["low", "medium", "high"];
  const LEVEL_LABEL = { low: "Low", medium: "Medium", high: "High", xhigh: "Max" };
  const [think, setThinkState] = useState(() => { const t = lsGet("my-bimax-gemini-think", "high"); return ["low", "medium", "high"].includes(t) ? t : "high"; });
  const setThink = (v) => { setThinkState(v); lsSet("my-bimax-gemini-think", v); };
  const [models, setModels] = useState(null);
  const model = "gemini-4-hydrogen";
  const [modelOpen, setModelOpen] = useState(false);
  const [aiView, setAiView] = useState("chat"); // chat | history
  const [chatId, setChatId] = useState(null);
  const [chat, setChat] = useState({ msgs: [], busy: false, err: "", note: "" });
  const [chatInput, setChatInput] = useState("");
  const [chatTopic, setChatTopic] = useState(null);
  const chatAbort = useRef(null);
  const chatEnd = useRef(null);
  useEffect(() => { try { chatEnd.current?.scrollIntoView({ block: "end", behavior: "smooth" }); } catch {} }, [chat.msgs.length, chat.busy, chat.err]);
  const GAPI = "https://generativelanguage.googleapis.com/v1beta";
  const modelList = models && models.length ? models : DEFAULT_MODELS;
  const modelLabel = (modelList.find((m) => m.id === model) || DEFAULT_MODELS.find((m) => m.id === model) || { label: model }).label;

  const loadModels = async () => {
    if (!gemKey || models || isClaudeAi) return;
    try {
      const r = await fetch(`${GAPI}/models?pageSize=200`, { headers: { "x-goog-api-key": gemKey } });
      if (!r.ok) throw new Error(r.status);
      const j = await r.json();
      const list = (j.models || [])
        .filter((m) => (m.supportedGenerationMethods || []).includes("generateContent") && /gemini/i.test(m.name) && !/embed|tts|image|live|audio|robotic|computer|native|aqa/i.test(m.name))
        .map((m) => ({ id: m.name.replace(/^models\//, ""), label: m.displayName || m.name, desc: m.description || "" }))
        .sort((x, y) => (/gemini-4/.test(y.id) - /gemini-4/.test(x.id)) || (/latest/.test(y.id) - /latest/.test(x.id)) || y.id.localeCompare(x.id, undefined, { numeric: true }));
      setModels(list.length ? list : []);
    } catch { setModels([]); }
  };

  const appContext = () => {
    const filled = vspFor(s.plan).flatMap((sec) => sec.fields.map((f) => `${sec.title} – ${f.label}: ${s.vsp[f.key] ? s.vsp[f.key] + (f.type === "mm" ? " mm" : "") : "TBD"}`));
    const ceph = DEFAULT_CEPH.filter((c) => String(s.ceph[c.key] ?? "").trim() !== "").map((c) => `${c.label}: ${s.ceph[c.key]} ${c.unit}`).join("; ");
    const orthoLog = [...s.ortho].sort((a, b) => a.date.localeCompare(b.date)).map((o) => `${o.date}: ${o.text}`).join("; ");
    const recent = (s.events || []).slice(-8).map((e) => `${e.date}: ${e.title}`).join("; ");
    return [
      "Context from my personal surgery-tracking app (My Bimax). I'm a patient, not a clinician.",
      `Diagnosis: ${dxText(s.plan)}.`,
      `Planned surgery (${planLabel(s.plan)}): ${planText(s.plan)}. Virtual surgical planning (VSP) not finalised yet.`,
      `Today: ${today}. Surgical window opens ${s.surgeryDate.slice(0, 10)} (${Math.max(0, daysLeft)} days). Current phase: ${PHASES[phase]}.`,
      `Baseline measurements: ${ceph}.`,
      `Planned movements: ${filled.join("; ")}.`,
      proj.hasRatio ? `Facial ratio: height:width 1:${fmt(proj.biz / (proj.baseNaMe || 1), 2)} (index ${fmt(proj.baseFI)}%, ${fmt(proj.zBase, 1)} SD vs Farkas male norm 88.5±5.1 — ${fiLabel(proj.baseFI).toLowerCase()}).` : "",
      proj.hasRatio ? `Projected (simple linear estimate): facial index ${fmt(proj.baseFI)}% → ${proj.filled ? fmt(proj.postFI) + "%" : "TBD"}.` : "",
      orthoLog ? `Orthodontic log: ${orthoLog}.` : "",
      `Weight: ${fmt(currentKg)} kg now, pre-op target ${fmt(s.targetWeight)} kg (expecting ~${fmt(s.liquidDrop)} kg loss after surgery). Daily target ${s.macroTargets.kcal} kcal / ${s.macroTargets.p} g protein; today so far ${kcalToday} kcal / ${pToday} g.`,
      recent ? `Recent calendar entries: ${recent}.` : "",
      (() => { const c = Object.entries(s.checkins || {}).sort(([a], [b]) => a.localeCompare(b)).slice(-5); return c.length ? `Recent daily check-ins (0–10): ${c.map(([d, v]) => `${d} pain ${v.pain ?? "–"}, swelling ${v.swell ?? "–"}, sleep ${v.sleep ?? "–"}, mood ${v.mood ?? "–"}${v.open ? `, opening ${v.open} mm` : ""}`).join("; ")}.` : ""; })(),
      (() => { const d = Object.keys(s.numb || {}).sort().pop(); if (!d) return ""; const m = s.numb[d]; const a = NUMB_ALL.filter(([id]) => m[id]).map(([id, l]) => `${l} ${NUMB_LV[m[id]][0].toLowerCase()}`); return `Numbness map ${d}: ${a.length ? a.join(", ") : "normal everywhere"}.`; })(),
      s.trip && s.trip.depart ? `Trip to ${s.trip.dest || "?"}: ${s.trip.depart} to ${s.trip.ret || "?"}.` : "",
    ].filter(Boolean).join("\n");
  };
  const studyContext = (st) => st ? `\nI'm reading this study: "${st.title}" (${[st.journal, st.year].filter(Boolean).join(", ")}). Abstract: ${strip(abstracts[st.id] ?? st.abs ?? "").slice(0, 2500) || "not available"}. Link: ${st.url}` : "";
  const PREAMBLE = (lang === "sv" ? "Always answer in Swedish. " : "") + "Answer clearly and concisely for a smart non-clinician, using short paragraphs or bullet points. Use the numbers from my context when relevant. Say when evidence is weak or uncertain, and point me to my surgeon or orthodontist for anything that would change my treatment.";


  const saveChat = (id, msgs, topic) => {
    const clean = msgs.filter((m) => m.content || m.studies?.length).map((m) => ({ role: m.role, content: m.content, ...(m.studies?.length ? { studies: m.studies.map(({ id, src, ext, title, journal, year, cited, free, review, url }) => ({ id, src, ext, title, journal, year, cited, free, review, url })) } : {}) }));
    if (!clean.some((m) => m.role === "assistant")) return;
    set((p) => {
      const list = (p.aiChats || []).filter((c) => c.id !== id);
      const title = (clean.find((m) => m.role === "user")?.content || "Chat").slice(0, 70);
      return { aiChats: [{ id, title, topic: topic ? { id: topic.id, title: topic.title, url: topic.url, journal: topic.journal, year: topic.year, abs: strip(abstracts[topic.id] ?? topic.abs ?? "").slice(0, 2500) } : null, model, msgs: clean, updated: Date.now() }, ...list].slice(0, 60) };
    });
  };
  const newChat = (topic = null) => { chatAbort.current?.abort(); setChatId(null); setChatTopic(topic); setChat({ msgs: [], busy: false, err: "", note: "" }); setAiView("chat"); };
  const openAI = (topic = null) => {
    if (topic) newChat(topic);
    setMsg(""); setDragY(0); setSheetKind("ai"); setSheet("open");
  };
  const openStoredChat = (c) => { setChatId(c.id); setChatTopic(c.topic); setChat({ msgs: c.msgs, busy: false, err: "", note: "" }); setAiView("chat"); };
  const fullPrompt = (question) => `${appContext()}${studyContext(chatTopic)}\n\n${PREAMBLE}\n\nMy question: ${question}`;
  const handoffGemini = (question) => {
    try { navigator.clipboard?.writeText(fullPrompt(question)); } catch {}
    const a = document.createElement("a"); a.href = "https://gemini.google.com/app"; a.target = "_blank"; a.rel = "noopener noreferrer"; a.click();
  };

  /* ---- Gemini with a study-search tool ---- */
  const STUDY_TOOL = { functionDeclarations: [{
    name: "search_studies",
    description: "Search Europe PMC (covers all of PubMed) for peer-reviewed studies. Use it whenever the user asks for studies, articles, evidence, statistics, risks or outcomes, or when an answer should be backed by research. Returns titles, journals, years, citation counts and abstracts.",
    parameters: { type: "OBJECT", properties: {
      query: { type: "STRING", description: "Concise English search terms, e.g. 'bimaxillary osteotomy skeletal relapse'" },
      sort: { type: "STRING", enum: ["relevance", "newest", "most_cited"], description: "Ordering of results" },
      reviews_only: { type: "BOOLEAN", description: "Only systematic reviews / meta-analyses" },
    }, required: ["query"] },
  }] };
  const runStudySearch = async (args, signal) => {
    try {
      const { query, sort: so = "relevance", reviews_only } = args;
      const r = await pmSearch(String(query || "").slice(0, 300), { so: so === "newest" ? "new" : "rel", f: { review: !!reviews_only }, size: 6, signal });
      if (!r.items.length) throw new Error("empty");
      let abs = {};
      try { abs = await pmAbstracts(r.items.map((it) => it.ext), signal); setAbstracts((a) => ({ ...a, ...abs })); } catch (e) { if (e.name === "AbortError") throw e; }
      return { items: r.items, forModel: { total: r.total, results: r.items.map((it, i) => ({ n: i + 1, title: it.title, journal: it.journal, year: it.year, review: it.review, url: it.url, abstract: strip(abs[it.id] || "").slice(0, 1200) })) } };
    } catch (e) { if (e.name === "AbortError") throw e; }
    return runStudySearchEPMC(args, signal);
  };
  const runStudySearchEPMC = async ({ query, sort: so = "relevance", reviews_only }, signal) => {
    const q = buildQuery(String(query || "").slice(0, 300), { review: !!reviews_only, free: false, recent: false, any: false });
    const r = await fetch(`${EPMC}?format=json&resultType=lite&pageSize=6&query=${encodeURIComponent(q)}${sortParam(so === "newest" ? "new" : so === "most_cited" ? "cited" : "rel")}`, { signal });
    const j = await r.json();
    const items = (j.resultList?.result || []).map(mapLite);
    let abs = {};
    if (items.length) {
      try {
        const qq = items.map((it) => `(EXT_ID:${it.ext} AND SRC:${it.src})`).join(" OR ");
        const r2 = await fetch(`${EPMC}?format=json&resultType=core&pageSize=${items.length}&query=${encodeURIComponent(qq)}`, { signal });
        const j2 = await r2.json();
        (j2.resultList?.result || []).forEach((x) => { abs[`${x.source}-${x.id}`] = x.abstractText || ""; });
        setAbstracts((a) => ({ ...a, ...abs }));
      } catch {}
    }
    return {
      items,
      forModel: { total: j.hitCount || items.length, results: items.map((it, i) => ({ n: i + 1, title: it.title, journal: it.journal, year: it.year, cited_by: it.cited, review: it.review, url: it.url, abstract: strip(abs[it.id] || "").slice(0, 1200) })) },
    };
  };

  // One model turn. Streams text via onText; returns { text, calls, modelParts }.
  const geminiTurn = async (contents, sys, signal, onText, useTools = false) => {
    const lv = levelsFor(model), level = lv.includes(think) ? think : "high";
    const body = JSON.stringify({ system_instruction: { parts: [{ text: sys }] }, contents, ...(useTools ? { tools: [STUDY_TOOL] } : {}), generationConfig: { thinkingConfig: { thinkingLevel: level } } });
    const headers = { "Content-Type": "application/json", "x-goog-api-key": gemKey };
    const fail = async (res) => {
      let detail = ""; try { const j = await res.json(); detail = j.error?.message || ""; } catch {}
      const e = new Error(detail || `HTTP ${res.status}`); e.status = res.status; throw e;
    };
    const absorb = (parts, acc) => {
      for (const p of parts || []) {
        if (p.thought) { if (p.thoughtSignature) acc.modelParts.push({ thoughtSignature: p.thoughtSignature, text: "" }); continue; }
        if (p.functionCall) { acc.calls.push(p.functionCall); acc.modelParts.push(p); continue; }
        if (typeof p.text === "string") {
          acc.text += p.text;
          const last = acc.modelParts[acc.modelParts.length - 1];
          if (last && typeof last.text === "string" && !last.functionCall && !p.thoughtSignature && !last.thoughtSignature) last.text += p.text;
          else acc.modelParts.push({ ...p });
        }
      }
    };
    try {
      const res = await fetch(`${GAPI}/models/${model}:streamGenerateContent?alt=sse`, { method: "POST", headers, body, signal });
      if (!res.ok) await fail(res);
      if (!res.body || !res.body.getReader) throw new Error("no-stream");
      const acc = { text: "", calls: [], modelParts: [] };
      const reader = res.body.getReader(), dec = new TextDecoder();
      let buf = "";
      for (;;) {
        const { value, done } = await reader.read();
        if (done) break;
        buf += dec.decode(value, { stream: true });
        const lines = buf.split(/\r?\n/); buf = lines.pop();
        for (const ln of lines) {
          if (!ln.startsWith("data:")) continue;
          try { const j = JSON.parse(ln.slice(5)); absorb(j.candidates?.[0]?.content?.parts, acc); if (acc.text) onText(acc.text); } catch {}
        }
      }
      if (acc.text || acc.calls.length) return acc;
    } catch (e) {
      if (e.name === "AbortError" || e.status) throw e;
    }
    const res = await fetch(`${GAPI}/models/${model}:generateContent`, { method: "POST", headers, body, signal });
    if (!res.ok) await fail(res);
    const j = await res.json();
    const acc = { text: "", calls: [], modelParts: [] };
    absorb(j.candidates?.[0]?.content?.parts, acc);
    if (acc.text) onText(acc.text);
    return acc;
  };

  const [editIdx, setEditIdx] = useState(null);
  const askAI = async (text, opt = {}) => {
    const question = (text ?? chatInput).trim();
    if (!question || chat.busy) return;
    const useTools = opt.tools ?? false;
    const upto = opt.upto ?? (editIdx != null ? editIdx : null);
    setChatInput(""); setEditIdx(null);
    if (!gemKey) { handoffGemini(question); setChat((c) => ({ ...c, note: "No API key yet, so your question (with your data) was copied and Gemini opened — paste it there. Add a key in Ask AI to chat here." })); return; }
    const id = chatId || uid();
    if (!chatId) setChatId(id);
    const base = upto != null ? chat.msgs.slice(0, upto) : chat.msgs;
    const history = [...base.filter((m) => m.content || m.studies?.length), { role: "user", content: question }];
    setChat({ msgs: [...history, { role: "assistant", content: "", studies: [] }], busy: true, err: "", note: "" });
    const ctrl = new AbortController(); chatAbort.current = ctrl;
    const patch = (fn) => setChat((c) => { const m = [...c.msgs]; m[m.length - 1] = fn(m[m.length - 1]); return { ...c, msgs: m }; });
    const sys = `${PREAMBLE}${useTools ? "\nYou can call search_studies, but only when the user asks for studies, research or evidence, or the answer clearly depends on published data. Do at most one search per question, with focused orthognathic/maxillofacial terms. When you use it, cite studies inline as [1], [2] matching the result numbers, and say how strong the evidence is (reviews vs small case series)." : ""}\n\n${appContext()}${studyContext(chatTopic)}`;
    const contents = history.map((m) => ({ role: m.role === "assistant" ? "model" : "user", parts: [{ text: m.content || "(showed study results)" }] }));
    let found = [], answer = "";
    try {
      for (let round = 0; round < (useTools ? 3 : 1); round++) {
        const turn = await geminiTurn(contents, sys, ctrl.signal, (t) => patch((m) => ({ ...m, content: t })), useTools && round < 2);
        answer = turn.text;
        if (!turn.calls.length) break;
        contents.push({ role: "model", parts: turn.modelParts });
        const responses = [];
        for (const call of turn.calls) {
          if (call.name !== "search_studies") { responses.push({ functionResponse: { name: call.name, response: { error: "unknown tool" } } }); continue; }
          patch((m) => ({ ...m, status: `Searching studies: “${call.args?.query || ""}”` }));
          try {
            const r = await runStudySearch(call.args || {}, ctrl.signal);
            const offset = found.length;
            found = [...found, ...r.items];
            r.forModel.results.forEach((x) => { x.n += offset; });
            patch((m) => ({ ...m, studies: found, status: "" }));
            responses.push({ functionResponse: { name: "search_studies", response: r.forModel } });
          } catch (e) {
            if (e.name === "AbortError") throw e;
            responses.push({ functionResponse: { name: "search_studies", response: { error: "search failed" } } });
          }
        }
        contents.push({ role: "user", parts: responses });
        patch((m) => ({ ...m, content: "", status: "Reading the studies…" }));
      }
      const done = [...history, { role: "assistant", content: answer || (found.length ? "Here's what I found." : "No answer came back — try rephrasing."), studies: found }];
      setChat({ msgs: done, busy: false, err: "", note: "" });
      saveChat(id, done, chatTopic);
    } catch (e) {
      let err = "";
      if (e.name === "AbortError") err = "";
      else if (e.status === 429) err = "Gemini's free limit was hit — wait a minute, or try Low thinking.";
      else if (e.status === 404) err = "Gemini 4 Hydrogen isn't available for this key yet.";
      else if (e.status === 400 || e.status === 403) err = `Gemini refused the request: ${e.message}`;
      else if (e.status) err = `Gemini error ${e.status}: ${e.message}`;
      else err = isClaudeAi ? "The claude.ai version isn't allowed to contact Google. Use My Bimax from your home screen (the GitHub version) for Gemini." : `Couldn't reach Gemini (${e.message || "network error"}). Check your connection and try again.`;
      setChat((c) => { const m = [...c.msgs]; const last = m[m.length - 1]; if (last && !last.content && !(last.studies || []).length) m.pop(); else if (last) m[m.length - 1] = { ...last, status: "" }; if (m.some((x) => x.role === "assistant" && (x.content || x.studies?.length))) saveChat(id, m, chatTopic); return { ...c, msgs: m, busy: false, err }; });
    }
  };
  const suggestFor = (inTab) => chatTopic
    ? ["Explain this study in plain words", "How does this apply to my surgery?", "How strong is this evidence?"]
    : inTab
      ? ["Find studies on relapse after bimax surgery", "What does research say about swelling and bromelain?", "Find reviews on nerve recovery after BSSO", "Studies on airway changes after bimax"]
      : ["Explain my planned surgery step by step", "What should I ask my surgeon at the VSP meeting?", "How should I prepare the week before surgery?", "What will the first two weeks of recovery be like?"];

  // tiny safe markdown: paragraphs, bullets, **bold**
  const Rich = ({ text }) => {
    const lines = String(text || "").split("\n");
    const out = []; let list = null;
    const inline = (t, k) => t.split(/(\*\*[^*]+\*\*)/g).map((seg, j) => seg.startsWith("**") && seg.endsWith("**") ? <strong key={k + "-" + j} className="font-semibold text-[rgb(var(--ink))]">{seg.slice(2, -2)}</strong> : <React.Fragment key={k + "-" + j}>{seg.replace(/^#+\s*/, "")}</React.Fragment>);
    lines.forEach((l, i) => {
      const m = l.match(/^\s*(?:[-*•]|\d+\.)\s+(.*)/);
      if (m) { (list = list || []).push(<li key={i}>{inline(m[1], i)}</li>); return; }
      if (list) { out.push(<ul key={"u" + i} className="list-disc pl-5 space-y-1">{list}</ul>); list = null; }
      if (l.trim()) out.push(<p key={i} className={/^#+\s/.test(l) ? "font-semibold text-[rgb(var(--ink))]" : ""}>{inline(l, i)}</p>);
    });
    if (list) out.push(<ul key="ul-end" className="list-disc pl-5 space-y-1">{list}</ul>);
    return <div className="space-y-2.5">{out}</div>;
  };

  const keyCard = (
    <div className="mb-3 rounded-2xl border border-[rgb(var(--line))] bg-[rgb(var(--bg))]">
      <button onClick={() => setKeyOpen((v) => !v)} className="w-full min-h-[48px] px-3.5 flex items-center gap-3 text-left">
        <KeyRound size={16} className="text-[rgb(var(--ink3))]" />
        <span className="flex-1 text-[14px] text-[rgb(var(--ink))]">{gemKey ? `API key ••••${gemKey.slice(-4)}` : "Connect Gemini (free API key)"}</span>
        {gemKey && <span className="w-2 h-2 rounded-full bg-[rgb(var(--good))]" />}
        <ChevronRight size={16} className={`text-[rgb(var(--faint))] transition-transform ${keyOpen ? "rotate-90" : ""}`} />
      </button>
      <div className={`expand ${keyOpen || sheetKind === "aiset" ? "open" : ""}`}><div>
        <div className="px-3.5 pb-3.5 space-y-2 text-[13px] text-[rgb(var(--ink3))]">
          {!gemKey && <p>1. Open <a href="https://aistudio.google.com/apikey" target="_blank" rel="noopener noreferrer" className="text-[rgb(var(--acc))] underline">aistudio.google.com/apikey</a> and sign in.<br />2. Tap “Create API key” and copy it.<br />3. Paste it here — it stays on this device.</p>}
          <div className="flex gap-2">
            <input value={keyDraft} onChange={(e) => setKeyDraft(e.target.value.trim())} placeholder={gemKey ? "Paste a new key to replace" : "Paste API key"} autoComplete="off" autoCapitalize="off" spellCheck={false} className={inputCls + " flex-1 !w-auto font-mono"} />
            <Btn variant="primary" onClick={() => { if (keyDraft) { setGemKey(keyDraft); setKeyDraft(""); setKeyOpen(false); if (sheetKind === "aiset") closeSheet?.(); } }}>Save</Btn>
          </div>
          {gemKey && <button onClick={() => setGemKey("")} className="text-[12px] text-[rgb(var(--bad))]">Remove key</button>}
        </div>
      </div></div>
    </div>
  );

  const chats = s.aiChats || [];
  const ago = (t) => { const d = Math.round((Date.now() - t) / 6e4); return d < 1 ? "now" : d < 60 ? `${d} min` : d < 1440 ? `${Math.round(d / 60)} h` : new Date(t).toLocaleDateString(LOC(), { day: "numeric", month: "short" }); };

  const aiPanel = (inTab) => (
    <div ref={inTab ? aiTabRef : undefined} className={`${inTab ? "" : "px-4 flex-1"} flex flex-col`} style={inTab ? { minHeight: aiTabMinH } : undefined}>
      {/* toolbar */}
      <div className="mb-3 flex items-center gap-2">
        <button onClick={() => setAiView(aiView === "history" ? "chat" : "history")} className={`h-9 px-3 rounded-full text-[13px] border inline-flex items-center gap-1.5 active:scale-95 transition-transform ${aiView === "history" ? "bg-[rgb(var(--ink))] text-[rgb(var(--bg))] border-transparent" : "border-transparent bg-[rgb(var(--well))] text-[rgb(var(--ink2))]"}`}><Clock size={14} /> History{chats.length ? <span className="font-mono opacity-60">{chats.length}</span> : null}</button>
        <div className="min-w-0 flex-1 h-9 px-3 rounded-full text-[13px] bg-[rgb(var(--well))] text-[rgb(var(--ink2))] inline-flex items-center gap-1.5"><Sparkles size={13} className="text-[rgb(var(--acc))] shrink-0" /><span className="truncate">Gemini 4 Hydrogen</span></div>
        <button onClick={() => newChat(null)} aria-label="New chat" className="w-9 h-9 shrink-0 rounded-full bg-[rgb(var(--well))] flex items-center justify-center text-[rgb(var(--ink2))] active:scale-90 transition-transform"><Plus size={16} /></button>
      </div>
      {levelsFor(model).length > 0 && (
        <div className="mb-3 flex items-center gap-2">
          <span className="text-[12px] text-[rgb(var(--mute))] shrink-0">Thinking</span>
          <div className="relative flex-1 grid p-[3px] rounded-full bg-[rgb(var(--well))] border border-transparent" style={{ gridTemplateColumns: `repeat(${levelsFor(model).length}, minmax(0,1fr))` }}>
            {(() => { const lv = levelsFor(model), i = Math.max(0, lv.indexOf(lv.includes(think) ? think : "high")); return <div className="ind absolute top-[3px] bottom-[3px] left-[3px] rounded-full bg-[rgb(var(--hover))]" style={{ width: `calc((100% - 6px) / ${lv.length})`, transform: `translateX(${i * 100}%)` }} />; })()}
            {levelsFor(model).map((l) => <button key={l} onClick={() => setThink(l)} className={`relative h-8 rounded-full text-[13px] transition-colors ${(levelsFor(model).includes(think) ? think : "high") === l ? "text-[rgb(var(--ink))] font-medium" : "text-[rgb(var(--mute))]"}`}>{LEVEL_LABEL[l]}</button>)}
          </div>
        </div>
      )}

      {aiView === "history" ? (
        <div className="flex-1">
          {!chats.length && <div className="py-10 text-center text-[14px] text-[rgb(var(--mute))]">No saved chats yet</div>}
          <ul className="space-y-2">
            {chats.map((c, i) => (
              <li key={c.id} className="pop-item flex items-center gap-2 rounded-2xl border border-[rgb(var(--line))] bg-[rgb(var(--bg))]" style={{ animationDelay: `${Math.min(i, 10) * 25}ms` }}>
                <button onClick={() => openStoredChat(c)} className="flex-1 min-w-0 text-left px-3.5 py-3 active:opacity-60">
                  <div className="text-[14px] text-[rgb(var(--ink))] truncate">{c.title}</div>
                  <div className="mt-0.5 text-[12px] text-[rgb(var(--mute))] truncate">{ago(c.updated)} · {Math.ceil(c.msgs.length / 2)} {c.msgs.length > 2 ? "replies" : "reply"}{c.topic ? " · study" : ""}</div>
                </button>
                <button aria-label="Delete chat" onClick={() => { set((p) => ({ aiChats: (p.aiChats || []).filter((x) => x.id !== c.id) })); if (chatId === c.id) newChat(null); }} className="w-10 h-10 mr-1 shrink-0 flex items-center justify-center text-[rgb(var(--faint))] hover:text-[rgb(var(--bad))]"><Trash2 size={15} /></button>
              </li>
            ))}
          </ul>
        </div>
      ) : (
        <>
          {!gemKey && <button onClick={openAiSettings} className="mb-3 w-full min-h-[44px] px-3.5 rounded-2xl border border-dashed border-[rgb(var(--line))] flex items-center gap-2.5 text-left text-[13px] text-[rgb(var(--ink3))] active:scale-[0.98] transition-transform"><KeyRound size={15} /><span className="flex-1">Add a Gemini API key in AI settings to chat here</span><ChevronRight size={15} className="text-[rgb(var(--faint))]" /></button>}
          {chatTopic && <div className="mb-3 rounded-xl bg-[rgb(var(--well))] px-3 py-2 text-[12px] text-[rgb(var(--ink3))] line-clamp-2"><span className="text-[rgb(var(--mute))]">About: </span>{chatTopic.title}</div>}
          {!chat.msgs.length && (
            <div className="flex-1">
              <div className="flex items-center gap-2 text-[rgb(var(--ink))]"><Sparkles size={18} className="text-[rgb(var(--acc))]" /><span className="text-[17px] font-semibold">How can I help?</span></div>
              <p className="mt-1 text-[13px] text-[rgb(var(--mute))]">Your measurements, plan and timeline are included with every question.</p>
              <button onClick={() => setSugOpen((v) => !v)} className="mt-4 h-9 px-3.5 rounded-full bg-[rgb(var(--well))] text-[13px] text-[rgb(var(--ink2))] inline-flex items-center gap-1.5 active:scale-95 transition-transform"><Lightbulb size={14} /> Suggestions <ChevronRight size={14} className={`transition-transform ${sugOpen ? "rotate-90" : ""}`} /></button>
              <div className={`expand ${sugOpen ? "open" : ""}`}><div><div className="pt-2 space-y-2">
                {sugOpen && suggestFor(inTab).map((t, i) => <button key={t} onClick={() => askAI(t, { tools: inTab || !!chatTopic })} className="pop-item w-full text-left min-h-[48px] px-3.5 py-2.5 rounded-2xl bg-[rgb(var(--well))] text-[14px] text-[rgb(var(--ink2))] hover:bg-[rgb(var(--hover))] active:scale-[0.98] transition-transform" style={{ animationDelay: `${i * 40}ms` }}>{t}</button>)}
              </div></div></div>
            </div>
          )}
          {chat.msgs.length > 0 && (
            <div className="flex-1 space-y-4 pb-2 min-w-0">
              {chat.msgs.map((m, i) => m.role === "user" ? (
                <div key={i} className={`pop-item group flex flex-col items-end ${editIdx != null && i >= editIdx ? "opacity-40" : ""}`}>
                  <div className="sel max-w-[85%] rounded-[20px] rounded-br-md px-3.5 py-2.5 bg-[rgb(var(--hover))] text-[15px] text-[rgb(var(--ink))] whitespace-pre-wrap">{m.content}</div>
                  {!chat.busy && <button onClick={() => { setEditIdx(i); setChatInput(m.content); setTimeout(() => { const t = document.querySelector("textarea[data-ai]"); if (t) { t.focus(); t.style.height = "auto"; t.style.height = Math.min(140, t.scrollHeight) + "px"; } }, 30); }} aria-label="Edit message" className="mt-1 h-7 px-2 rounded-full inline-flex items-center gap-1 text-[12px] text-[rgb(var(--mute))] active:scale-95 transition-transform"><Pencil size={12} /> Edit</button>}
                </div>
              ) : (
                <div key={i} className="pop-item flex gap-2.5">
                  <Sparkles size={16} className="mt-1 shrink-0 text-[rgb(var(--acc))]" />
                  <div className="min-w-0 flex-1 text-[15px] leading-relaxed text-[rgb(var(--ink2))]">
                    {m.status && <div className="mb-2 inline-flex items-center gap-2 text-[13px] text-[rgb(var(--ink3))]"><Loader2 size={14} className="animate-spin" />{m.status}</div>}
                    {(m.studies || []).length > 0 && (
                      <div className="mb-3 -mx-1 flex gap-2 overflow-x-auto pb-1 px-1 snap-x hs">
                        {m.studies.map((st, k) => (
                          <button key={st.id} onClick={() => openReader(st)} className="pop-item snap-start shrink-0 w-[220px] text-left rounded-2xl border border-[rgb(var(--line))] bg-[rgb(var(--bg))] p-3 active:scale-[0.97] transition-transform" style={{ animationDelay: `${k * 40}ms` }}>
                            <div className="flex items-center gap-1.5 text-[12px] text-[rgb(var(--mute))]"><span className="font-mono text-[rgb(var(--acc))]">[{k + 1}]</span>{st.year}{st.review && <span className="text-[rgb(var(--acc))]">· Review</span>}{st.cited != null && <span className="ml-auto font-mono">{st.cited}×</span>}</div>
                            <div className="mt-1 text-[13px] leading-snug text-[rgb(var(--ink))] line-clamp-3">{st.title}</div>
                            <div className="mt-1 text-[12px] text-[rgb(var(--mute))] truncate">{st.journal}</div>
                          </button>
                        ))}
                      </div>
                    )}
                    {m.content ? <div className="sel"><Rich text={m.content} /></div> : !m.status && <span className="inline-flex gap-1 py-2">{[0, 1, 2].map((d) => <span key={d} className="w-1.5 h-1.5 rounded-full bg-[rgb(var(--mute))] animate-bounce" style={{ animationDelay: `${d * 120}ms` }} />)}</span>}
                    {m.content && !chat.busy && i === chat.msgs.length - 1 && i > 0 && (
                      <div className="mt-1.5 -ml-2.5 flex items-center gap-0.5">
                        <button onClick={() => { const u = chat.msgs[i - 1]; if (u?.role === "user") askAI(u.content, { upto: i - 1, tools: inTab || !!chatTopic }); }} aria-label="Retry" className="h-8 px-2.5 rounded-full inline-flex items-center gap-1.5 text-[12px] text-[rgb(var(--mute))] hover:bg-[rgb(var(--hover))] active:scale-95 transition-transform"><RotateCcw size={13} /> Retry</button>
                        <button onClick={() => { try { navigator.clipboard?.writeText(m.content); setMsg("Copied"); } catch {} }} aria-label="Copy answer" className="h-8 px-2.5 rounded-full inline-flex items-center gap-1.5 text-[12px] text-[rgb(var(--mute))] hover:bg-[rgb(var(--hover))] active:scale-95 transition-transform"><ClipboardCopy size={13} /> Copy</button>
                      </div>
                    )}
                  </div>
                </div>
              ))}
              <div ref={chatEnd} />
            </div>
          )}
          {chat.note && <div className="mb-2 rounded-xl bg-[rgb(var(--well))] px-3 py-2 text-[13px] text-[rgb(var(--ink3))]">{chat.note}</div>}
          {chat.err && <div className="mb-2 rounded-xl border border-[rgb(var(--bad)/0.4)] bg-[rgb(var(--bad)/0.08)] px-3 py-2 text-[13px] text-[rgb(var(--bad))]">{chat.err}</div>}
          <form onSubmit={(e) => { e.preventDefault(); askAI(undefined, { tools: inTab || !!chatTopic }); }} className={`sticky ${inTab ? "ai-dock -mx-3 px-3 bg-[rgb(var(--bg)/0.92)] backdrop-blur" : "bottom-0 -mx-4 px-4 bg-[rgb(var(--card))]"} pt-3 pb-1 z-20`}>
            {editIdx != null && <div className="mb-2 flex items-center gap-2 text-[12px] text-[rgb(var(--ink3))]"><Pencil size={12} /> Editing your message — sending replaces the answer below it<button type="button" onClick={() => { setEditIdx(null); setChatInput(""); }} className="ml-auto h-7 px-2.5 rounded-full bg-[rgb(var(--well))] active:scale-95">Cancel</button></div>}
            <div className="flex items-end gap-2 rounded-[24px] border border-[rgb(var(--line))] bg-[rgb(var(--bg))] pl-4 pr-1.5 py-1.5 focus-within:border-[rgb(var(--ink3))] transition-colors">
              <textarea data-ai rows={1} value={chatInput} onChange={(e) => { setChatInput(e.target.value); e.target.style.height = "auto"; e.target.style.height = Math.min(140, e.target.scrollHeight) + "px"; }} onKeyDown={(e) => { if (e.key === "Enter" && !e.shiftKey && window.innerWidth > 1024) { e.preventDefault(); askAI(undefined, { tools: inTab || !!chatTopic }); } }} placeholder="Ask Gemini…" className="flex-1 resize-none bg-transparent py-2 text-base text-[rgb(var(--ink))] placeholder:text-[rgb(var(--faint))] focus:outline-none max-h-[140px]" />
              {chat.busy
                ? <button type="button" onClick={() => chatAbort.current?.abort()} aria-label="Stop" className="w-10 h-10 shrink-0 rounded-full bg-[rgb(var(--ink))] text-[rgb(var(--bg))] flex items-center justify-center active:scale-90 transition-transform"><Square size={14} className="fill-current" /></button>
                : <button type="submit" disabled={!chatInput.trim()} aria-label="Send" className="w-10 h-10 shrink-0 rounded-full bg-[rgb(var(--ink))] text-[rgb(var(--bg))] flex items-center justify-center disabled:opacity-30 active:scale-90 transition-[transform,opacity]"><ArrowUp size={18} /></button>}
            </div>
            <div className="mt-1.5 text-center text-[12px] text-[rgb(var(--faint))]">Gemini can make mistakes. Your surgeon's advice comes first.</div>
          </form>
        </>
      )}
    </div>
  );

  const openLayout = () => { setTab("overview"); setEditing(true); };

  /* ================= Hold-and-slide tab scrubbing ================= */
  const [scrub, setScrub] = useState(null); // "bar" | "rail" | null
  const [scrubHot, setScrubHot] = useState(null);
  const scrubRef = useRef(null);
  const lensRef = useRef(null);
  const suppressClick = useRef(false);
  const goRef = useRef(go); goRef.current = go;
  // Where the lens should sit and which tab is under the finger. Measured every frame, because the bar
  // keeps growing for a moment after the hold starts.
  const scrubTarget = (st) => {
    const el = st.el, v = st.kind === "rail";
    const bs = [...el.querySelectorAll("[data-tab]")]; if (!bs.length) return;
    const nr = el.getBoundingClientRect();
    const cs = bs.map((b) => { const r = b.getBoundingClientRect(); return v ? r.top + r.height / 2 : r.left + r.width / 2; });
    const p = v ? st.py : st.px, c = Math.max(cs[0], Math.min(cs[cs.length - 1], p));
    let hot = 0; cs.forEach((x, i) => { if (Math.abs(x - p) < Math.abs(cs[hot] - p)) hot = i; });
    if (v) { st.w = nr.width + 18; st.h = Math.min(84, bs[0].offsetHeight + 14); st.tx = -9; st.ty = c - nr.top - st.h / 2; }
    else { st.h = Math.min(nr.height + 16, 84); st.w = Math.min(110, bs[0].offsetWidth + 22); st.tx = c - nr.left - st.w / 2; st.ty = (nr.height - st.h) / 2; }
    const id = NAVV[hot]?.id;
    if (id && st.hot !== id) {
      st.hot = id; setScrubHot(id);
      haptic(4);
      clearTimeout(st.dwell);
      st.dwell = setTimeout(() => { if (scrubRef.current === st && st.hot === id) goRef.current(id); }, 110); // page follows once the lens settles
    }
  };
  const scrubLoop = (now) => {
    const st = scrubRef.current; if (!st || !st.active) return;
    scrubTarget(st);
    const dt = Math.min(50, now - (st.lt || now)); st.lt = now;
    const k = st.first ? 1 : 1 - Math.exp(-dt / 55); st.first = false;
    st.lx += (st.tx - st.lx) * k; st.ly += (st.ty - st.ly) * k;
    const l = lensRef.current;
    if (l) { l.style.width = st.w + "px"; l.style.height = st.h + "px"; l.style.transform = `translate3d(${st.lx.toFixed(2)}px,${st.ly.toFixed(2)}px,0)`; }
    requestAnimationFrame(scrubLoop);
  };
  const scrubBegin = () => {
    const st = scrubRef.current; if (!st || st.active) return;
    st.active = true; st.lx = 0; st.ly = 0; st.first = true; st.hot = tab;
    try { st.el.setPointerCapture(st.pid); } catch {}
    setScrubHot(tab); setScrub(st.kind); haptic(8);
    requestAnimationFrame(scrubLoop);
  };
  const scrubEnd = (e, cancel) => {
    const st = scrubRef.current; if (!st) return;
    clearTimeout(st.timer); clearTimeout(st.dwell); scrubRef.current = null;
    try { st.el.releasePointerCapture(st.pid); } catch {}
    if (!st.active) return;
    suppressClick.current = true; setTimeout(() => (suppressClick.current = false), 400);
    setScrub(null); setScrubHot(null);
    if (!cancel && st.hot && st.hot !== tab) go(st.hot);
  };
  const scrubHandlers = (kind) => ({
    onPointerDown: (e) => {
      if (e.button > 0 || e.target.closest("[data-noscrub]")) return;
      scrubRef.current = { kind, el: e.currentTarget, pid: e.pointerId, x: e.clientX, y: e.clientY, px: e.clientX, py: e.clientY, active: false, timer: setTimeout(scrubBegin, 200) };
    },
    onPointerMove: (e) => {
      const st = scrubRef.current; if (!st || st.pid !== e.pointerId) return;
      st.px = e.clientX; st.py = e.clientY;
      if (!st.active && Math.hypot(e.clientX - st.x, e.clientY - st.y) > 4) { clearTimeout(st.timer); scrubBegin(); }
      else if (st.active) scrubTarget(st); // in the touch event itself, so iOS lets the haptic tick fire
    },
    onPointerUp: (e) => scrubEnd(e, false),
    onPointerCancel: (e) => scrubEnd(e, true),
    onClickCapture: (e) => { if (suppressClick.current) { e.preventDefault(); e.stopPropagation(); } },
    onContextMenu: (e) => e.preventDefault(),
  });

  const Backup = sheet && (
    <div className={`scrim ${sheet === "closing" ? "closing" : ""} fixed inset-0 z-50 bg-black/50 flex items-end md:items-center justify-center md:p-3`} onClick={closeSheet}>
      <div
        ref={sheetEl}
        role="dialog"
        aria-label={sheetKind === "study" ? "Study summary" : sheetKind === "ai" ? "Ask AI" : sheetKind === "aiset" ? "AI settings" : sheetKind === "layout" ? "Customize layout" : "Backup and data"}
        className={`sheet avoid-strip min-w-0 ${sheetKind === "ai" ? "chat-sheet" : ""} ${sheet === "closing" ? "closing" : ""} bg-[rgb(var(--card))] border border-[rgb(var(--line))] rounded-t-[28px] md:rounded-[24px] w-full ${sheetKind === "ai" ? "max-w-2xl h-[94dvh] max-h-[94dvh]" : sheetKind === "study" ? "max-w-xl max-h-[92dvh]" : "max-w-md max-h-[88dvh]"} flex flex-col [overflow:clip]`}
        style={{ paddingBottom: "max(18px, env(safe-area-inset-bottom))" }}
        onClick={(e) => e.stopPropagation()}
      >
        <div onScroll={onScrollThumb} className="sheet-scroll vclip flex-1 min-h-0 overflow-y-auto overscroll-contain flex flex-col">
        <div className="sticky top-0 z-10 bg-[rgb(var(--card))] px-4 pt-2 pb-2 cursor-grab touch-none select-none" onPointerDown={onDragStart} onPointerMove={onDragMove} onPointerUp={onDragEnd} onPointerCancel={onDragEnd}>
          <div className="mx-auto mb-2 h-[5px] w-10 rounded-full bg-[rgb(var(--faint))] md:hidden" />
          <div className="flex items-center justify-between">
            <h2 className="text-[17px] font-semibold text-[rgb(var(--ink))] flex items-center gap-2">{sheetKind === "ai" && <Sparkles size={17} className="text-[rgb(var(--acc))]" />}{sheetKind === "study" ? "Study" : sheetKind === "ai" ? "Ask AI" : sheetKind === "aiset" ? "AI settings" : sheetKind === "layout" ? "Customize" : sheetKind === "quick" ? QUICK_TITLE[quick] : "Backup & data"}</h2>
            <button onPointerDown={(e) => e.stopPropagation()} onClick={closeSheet} aria-label="Close" className="w-9 h-9 rounded-full bg-[rgb(var(--hover))] flex items-center justify-center text-[rgb(var(--ink3))] active:scale-90 transition-transform"><X size={16} /></button>
          </div>
        </div>
        {sheetKind === "quick" ? <QuickLog kind={quick} s={s} set={set} today={today} after={postDayH !== null} onAddMeal={addMacro} onDone={closeSheet} /> : sheetKind === "study" ? readerBody : sheetKind === "ai" ? aiPanel(false) : sheetKind === "aiset" ? <div className="px-4 pb-6">{keyCard}<p className="px-1 text-[12px] text-[rgb(var(--mute))]">The key is stored only on this device and sent only to Google's Gemini API.</p></div> : sheetKind === "layout" ? null : <div className="px-4">
          <p className="text-[13px] text-[rgb(var(--mute))]">Everything is stored only on this device. Keep a copy somewhere safe.</p>
          <Group title="Export">
            <Row icon={ClipboardCopy} label="Copy backup" sub="Paste it into Notes or a message" onClick={copyBackup} right={<span />} />
            <Row icon={FileDown} label="Save as file" onClick={download} right={<span />} />
          </Group>
          <Group title="Restore">
            <Row icon={ClipboardPaste} label="Paste backup" onClick={() => setPasteOpen((v) => !v)} right={<ChevronRight size={16} className={`text-[rgb(var(--faint))] transition-transform duration-300 ${pasteOpen ? "rotate-90" : ""}`} />} />
            <div className={`expand ${pasteOpen ? "open" : ""}`}>
              <div>
                <div className="p-3 space-y-2">
                  <textarea value={importText} onChange={(e) => setImportText(e.target.value)} placeholder="Paste backup here" className="w-full h-24 bg-[rgb(var(--card))] border border-[rgb(var(--line))] rounded-xl p-2 font-mono text-base text-[rgb(var(--ink))] focus:outline-none focus:border-[rgb(var(--ink3))]" />
                  <Btn variant="primary" className="w-full rounded-xl" onClick={() => doImport(importText)}>Restore from pasted backup</Btn>
                </div>
              </div>
            </div>
            <Row icon={FileUp} label="Choose file" onClick={() => fileRef.current?.click()} />
            <input ref={fileRef} type="file" accept="application/json,.json" className="hidden" onChange={(e) => { const f = e.target.files?.[0]; if (f) f.text().then(doImport); e.target.value = ""; }} />
          </Group>
          <Group>
            <Row icon={RotateCcw} danger label={confirmReset ? "Tap again to erase everything" : "Reset to defaults"} onClick={() => { if (confirmReset) { setS(defaultState()); setConfirmReset(false); flash("Reset to defaults"); } else { setConfirmReset(true); setTimeout(() => setConfirmReset(false), 3500); } }} right={<span />} />
          </Group>
          <div className={`mt-4 h-9 flex items-center justify-center text-[13px] transition-opacity duration-300 ${msg ? "opacity-100" : "opacity-0"}`}>
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[rgb(var(--ink))] text-[rgb(var(--bg))]"><Check size={14} />{msg || " "}</span>
          </div>
        </div>}
      </div>
      </div>
    </div>
  );

  const setCareIdx = useCallback((i) => { setCareSegDir(i ? 1 : -1); setCareSeg(i ? "post" : "pre"); }, []);
  const CareView = <SwipePanes index={careSeg === "pre" ? 0 : 1} onIndex={setCareIdx} items={[["Pre-op"], ["Post-op"]]} panes={[PreOp, PostOp]} />;
  const setResearchIdx = useCallback((i) => setResearchMode(i ? "ai" : "search"), []);
  const ResearchView = <SwipePanes index={researchMode === "search" ? 0 : 1} onIndex={setResearchIdx} items={[["Search", Search], ["Ask AI", Sparkles]]} panes={[ResearchSearch, <div className="max-w-3xl">{aiPanel(true)}</div>]} />;
  const VIEWS = { overview: Overview, vsp: VSP, care: CareView, recover: <RecoveryTab s={s} set={set} postDay={postDay} />, cal: CalendarView, plan: <PlanTab s={s} set={set} />, research: ResearchView };
  const TITLES = { overview: "Today", vsp: "Surgical plan", care: careSeg === "pre" ? "Pre-op" : "Post-op recovery", recover: "Recovery", plan: "Trip & costs", cal: "Calendar", research: researchMode === "ai" ? "Research · Ask AI" : "Research" };

  return (
    <div
      className={`app-root ${DESK ? "desk-app" : ""} fixed inset-0 overflow-hidden bg-[rgb(var(--bg))] text-[rgb(var(--ink))] ${boot && !anim ? "booting" : ""} ${relayout && !anim ? "relayout" : ""} ${scrub ? "scrubbing" : ""} ${editing ? "editing" : ""} m-${mode} ${span ? "spanned" : ""}`}
      ref={appRef}
      style={{ fontFamily: "Inter, system-ui, sans-serif", "--hinge": `${span ? span.hinge : 0}px`, ...(extendGap ? { position: "absolute", top: 0, left: 0, right: 0, bottom: "auto", height: window.innerHeight + extendGap } : {}) }}
    >
      <style>{UNFOLD_CSS}</style>
      {/* ===== Sidebar: desktop + Duo unfolded landscape (Claude-style) ===== */}
      {hasSidebar && (
        <aside className="flex fixed inset-y-0 left-0 z-30 flex-col border-r border-[rgb(var(--line))] bg-[rgb(var(--bg))] px-3" style={{ width: mode === "landscape" ? 232 : 240, paddingTop: "max(20px, calc(env(safe-area-inset-top) + 10px))", paddingBottom: "max(16px, env(safe-area-inset-bottom))", paddingLeft: "max(12px, env(safe-area-inset-left))" }}>
          <div className="flex items-center gap-2.5 px-2"><img src={SKULL} alt="" className="h-8 w-auto" /><div className="text-[19px] font-semibold tracking-tight text-[rgb(var(--ink))]">My Bimax</div></div>
          <div className="px-2 text-[13px] text-[rgb(var(--mute))] mt-1.5 mb-6">{tMinus}</div>
          <nav className="space-y-1">
            {NAVV.map((n) => (
              <button key={n.id} data-tab onClick={() => go(n.id)} className={`w-full min-h-[44px] flex items-center gap-3.5 px-3 rounded-[14px] text-[15px] transition-colors ${tab === n.id ? "bg-[rgb(var(--well))] font-medium text-[rgb(var(--ink))]" : "text-[rgb(var(--ink3))] hover:bg-[rgb(var(--card))]"}`}>
                <n.icon size={20} className="shrink-0" /> <span className="truncate">{n.label}</span>
              </button>
            ))}
          </nav>
          <div className="mt-auto flex items-center gap-2 pt-3">
            <button onClick={openMenu} aria-label="More: backup and settings" className="w-12 h-12 rounded-full bg-[rgb(var(--card))] border border-[rgb(var(--line))] flex items-center justify-center text-[rgb(var(--ink2))] active:scale-90 transition-transform"><MoreHorizontal size={20} /></button>
            <button onClick={() => { go("research"); setResearchMode("search"); }} aria-label="Search studies" className="w-12 h-12 rounded-full bg-[rgb(var(--card))] border border-[rgb(var(--line))] flex items-center justify-center text-[rgb(var(--ink2))] active:scale-90 transition-transform"><Search size={20} /></button>
            <button onClick={() => openAI()} aria-label="Ask AI" className="ml-auto w-12 h-12 rounded-full bg-[rgb(var(--ink))] text-[rgb(var(--bg))] flex items-center justify-center shadow-md active:scale-90 transition-transform"><Sparkles size={20} /></button>
          </div>
        </aside>
      )}

      <div className="h-[100dvh] flex flex-col" style={{ paddingLeft: hasSidebar ? (mode === "landscape" ? 232 : 240) : 0 }}>
        <header className="rail-pad shrink-0 relative z-30 hdr-fade bg-[rgb(var(--bg))] py-2 flex items-center gap-3" style={{ paddingTop: mode === "folded" || mode === "landscape" || mode === "portrait" ? "14px" : "max(14px, calc(env(safe-area-inset-top) + 4px))", paddingBottom: "10px", paddingLeft: "max(20px, calc(env(safe-area-inset-left) + 8px))", paddingRight: mode === "portrait" ? "140px" : "max(16px, env(safe-area-inset-right))" }}>
          <div className="min-w-0 flex-1">
            <div className={`${hasSidebar ? "hidden" : "flex"} items-center gap-1.5 text-[12px] leading-5 text-[rgb(var(--mute))]`}><img src={SKULL} alt="" className="h-[18px] w-auto shrink-0" /><span className="font-semibold text-[rgb(var(--ink))]">My Bimax</span> <span>·</span><span>{tMinus}</span></div>
            <h1 className="text-[24px] leading-8 font-semibold tracking-[-0.022em] truncate">{TITLES[tab]}</h1>
          </div>
        </header>

        <div ref={clipRef} onScroll={(e) => { if (e.currentTarget.scrollLeft || e.currentTarget.scrollTop) { e.currentTarget.scrollLeft = 0; e.currentTarget.scrollTop = 0; } }} className="rail-mar relative flex-1 min-h-0 overflow-hidden [overflow:clip]">
        <div ref={scrollerRef} onScroll={onScrollThumb} className={`scroller absolute top-0 bottom-0 left-0 -right-6 pr-6 overflow-y-auto overflow-x-hidden`}>
          <main className={`p-3 md:p-4 lg:p-6 ${mode === "phone" ? "pb-20" : mode === "portrait" ? "pb-28" : "pb-6"} max-w-[1400px]`} style={{ paddingLeft: "max(12px, env(safe-area-inset-left))", paddingRight: "max(12px, env(safe-area-inset-right))" }}><div key={tab} className="tab-in" style={{ "--dir": tabDir }}>{VIEWS[tab]}</div></main>
        </div>
        </div>
      </div>


      {/* ===== Phones: classic bottom bar ===== */}
      {mode === "phone" && (
      <nav {...(editing ? {} : scrubHandlers("bar"))} className={`tabbar ${scrub === "bar" ? "is-scrub" : ""} touch-none select-none [-webkit-touch-callout:none] fixed bottom-0 inset-x-0 z-40 bg-[rgb(var(--card)/0.96)] backdrop-blur border-t border-[rgb(var(--line))] grid`} style={{ paddingBottom: "env(safe-area-inset-bottom)", gridTemplateColumns: `repeat(${NAVV.length + 2}, minmax(0, 1fr))` }}>
        <div className="ind absolute top-1 bottom-1 left-0 px-1 pointer-events-none" style={{ width: `${100 / (NAVV.length + 2)}%`, transform: `translateX(${TAB_ORDER.indexOf(tab) * 100}%)` }}><div className="w-full h-full rounded-2xl" /></div>
        <div ref={mode === "phone" ? lensRef : undefined} className="lens" />
        <div className="ind absolute top-0 left-0 h-[2px] flex justify-center pointer-events-none" style={{ width: `${100 / (NAVV.length + 2)}%`, transform: `translateX(${TAB_ORDER.indexOf(tab) * 100}%)` }}><div key={tab} className="blob-x h-full w-8 rounded-full bg-[rgb(var(--ink))]" /></div>
        {NAVV.map((n) => (
          <button key={n.id} data-tab {...(editing ? tabSortBar.bind(n.id) : {})} onClick={() => !editing && go(n.id)} className={`sb relative min-h-[48px] flex flex-col items-center justify-center gap-0 text-[10px] ${scrub === "bar" && scrubHot === n.id ? "scale-[1.08] !text-[rgb(var(--acc))]" : ""} ${editing ? (tabSortBar.dragId === n.id ? "" : "jiggle-i") : "active:scale-90"} ${tab === n.id ? "text-[rgb(var(--ink))]" : "text-[rgb(var(--mute))]"}`}>
            <span className="relative"><n.icon size={18} />{editing && n.id !== "overview" && <span role="button" aria-label={`Hide ${n.label}`} onPointerDown={(e) => e.stopPropagation()} onClick={(e) => { e.stopPropagation(); hideTab(n.id); }} className="absolute -top-1 -left-1 w-5 h-5 rounded-full bg-[rgb(var(--ink3))] text-[rgb(var(--bg))] flex items-center justify-center shadow z-10"><Minus size={12} strokeWidth={3} /></span>}</span> <span className="truncate max-w-full px-0.5">{n.short || n.label}</span>
          </button>
        ))}
        <button onClick={() => openAI()} className="min-h-[48px] flex flex-col items-center justify-center gap-0 text-[10px] text-[rgb(var(--acc))] active:scale-90 transition-transform" aria-label="Ask AI"><Sparkles size={18} /> AI</button>
        <button onClick={openMenu} className="min-h-[48px] flex flex-col items-center justify-center gap-0 text-[10px] text-[rgb(var(--mute))]" aria-label="More: backup and settings"><MoreHorizontal size={18} /> More</button>
      </nav>
      )}

      {/* ===== Duo unfolded portrait: centred icon tab bar at the bottom (Claude-style) ===== */}
      {mode === "portrait" && (
      <nav key={"pb" + navKey} {...(editing ? {} : scrubHandlers("bar"))} className={`${scrub === "bar" ? "is-scrub" : ""} touch-none select-none [-webkit-touch-callout:none] fixed z-40 left-1/2 -translate-x-1/2 flex items-center p-1 rounded-[26px] bg-[rgb(var(--card)/0.96)] backdrop-blur-xl border border-[rgb(var(--line))] shadow-[0_8px_30px_rgba(0,0,0,0.3)]`} style={{ bottom: "max(14px, calc(env(safe-area-inset-bottom) + 6px))" }} aria-label="Sections">
        <div ref={mode === "portrait" ? lensRef : undefined} className="lens" />
        <div className="ind absolute top-1 left-1 w-[64px] h-[48px] pointer-events-none" style={{ transform: `translateX(${TAB_ORDER.indexOf(tab) * 64}px)` }}><div key={tab} className="blob-x w-full h-full rounded-[22px] bg-[rgb(var(--hover))]" /></div>
        {NAVV.map((n) => (
          <button key={n.id} data-tab {...(editing ? tabSortBar.bind(n.id) : {})} onClick={() => !editing && go(n.id)} aria-label={n.label} title={n.label} className={`sb relative ${scrub === "bar" ? "w-[74px] h-[62px] flex-col gap-1" : "w-[64px] h-[48px]"} rounded-[22px] flex items-center justify-center ${scrub === "bar" && scrubHot === n.id ? "scale-[1.06] !text-[rgb(var(--acc))]" : ""} ${editing ? (tabSortBar.dragId === n.id ? "" : "jiggle-i") : "active:scale-90"} ${tab === n.id ? "text-[rgb(var(--ink))]" : "text-[rgb(var(--mute))]"}`}>
            <n.icon size={22} />{scrub === "bar" && <span className="sb-l text-[11px] leading-none truncate max-w-full px-1">{n.short || n.label}</span>}{editing && n.id !== "overview" && <span role="button" aria-label={`Hide ${n.label}`} onPointerDown={(e) => e.stopPropagation()} onClick={(e) => { e.stopPropagation(); hideTab(n.id); }} className="absolute -top-1 -left-1 w-5 h-5 rounded-full bg-[rgb(var(--ink3))] text-[rgb(var(--bg))] flex items-center justify-center shadow z-10"><Minus size={12} strokeWidth={3} /></span>}
          </button>
        ))}
        {!editing && (
          <>
            <span className="w-px h-7 mx-1 bg-[rgb(var(--line))]" />
            <button onPointerDown={(e) => e.stopPropagation()} onClick={() => openAI()} aria-label="Ask AI" title="Ask AI" className="w-[52px] h-[48px] rounded-[22px] flex items-center justify-center text-[rgb(var(--acc))] active:scale-90 transition-transform"><Sparkles size={21} /></button>
            <button onPointerDown={(e) => e.stopPropagation()} onClick={openMenu} aria-label="More: backup and settings" title="More" className="w-[52px] h-[48px] rounded-[22px] flex items-center justify-center text-[rgb(var(--ink3))] active:scale-90 transition-transform"><MoreHorizontal size={21} /></button>
          </>
        )}
      </nav>
      )}

      {/* ===== Action pill (Ask AI + More): right side, sitting just above the tab rail, well below the
             status column (which grows with music / live activities) ===== */}
      {(mode === "folded" || mode === "landscape") && (
        <div key={"ap" + navKey} className={`fixed z-40 flex flex-col items-center gap-[2px] p-[2px] rounded-full transition-[opacity,transform] duration-200 ${scrub === "rail" ? "opacity-0 scale-90 pointer-events-none" : ""} bg-[rgb(var(--card)/0.96)] backdrop-blur-xl border border-[rgb(var(--line))] shadow-[0_8px_30px_rgba(0,0,0,0.25)]`}
          style={{ right: "max(8px, calc(env(safe-area-inset-right) - 60px))", bottom: `calc(max(16px, calc(env(safe-area-inset-bottom) + 8px)) + ${NAVV.length * railPitch + 6 + 10}px)` }}>
          <button onClick={() => openAI()} aria-label="Ask AI" title="Ask AI" style={{ width: railPitch - 2, height: railPitch - 2 }} className="rounded-full flex items-center justify-center text-[rgb(var(--acc))] active:scale-90 transition-transform"><Sparkles size={21} /></button>
          <button onClick={openMenu} aria-label="More: backup and settings" title="More" style={{ width: railPitch - 2, height: railPitch - 2 }} className="rounded-full flex items-center justify-center text-[rgb(var(--ink3))] active:scale-90 transition-transform"><MoreHorizontal size={21} /></button>
        </div>
      )}

      {/* ===== Duo folded: tab pill bottom-right, centred under the status column ===== */}
      {(mode === "folded" || mode === "landscape") && (
      <nav key={"rl" + navKey} ref={railNavRef} {...(editing ? {} : scrubHandlers("rail"))} className={`rail ${scrub === "rail" ? "is-scrub p-[6px]" : "p-[2px]"} touch-none select-none [-webkit-touch-callout:none] flex fixed z-40 flex-col items-center gap-[2px] rounded-[34px] bg-[rgb(var(--card)/0.96)] backdrop-blur-xl border border-[rgb(var(--line))] shadow-[0_8px_30px_rgba(0,0,0,0.25)]`} style={{ right: "max(8px, calc(env(safe-area-inset-right) - 60px))", bottom: "max(16px, calc(env(safe-area-inset-bottom) + 8px))" }} aria-label="Sections">
        <div className="ind absolute left-[2px] top-[2px] pointer-events-none" style={{ width: railPitch - 2, height: railPitch - 2, transform: `translateY(${TAB_ORDER.indexOf(tab) * railPitch}px)` }}><div key={tab} className="blob-y w-full h-full rounded-full bg-[rgb(var(--ink))]" /></div>
        <div ref={mode === "folded" || mode === "landscape" ? lensRef : undefined} className="lens" />
        {NAVV.map((n) => (
          <button key={n.id} data-tab style={scrub === "rail" ? { height: railTileH() } : { width: railPitch - 2, height: railPitch - 2 }} {...(editing ? tabSortRail.bind(n.id) : {})} onClick={() => !editing && go(n.id)} aria-label={n.label} title={n.label} className={`sb relative ${scrub === "rail" ? "w-[66px] rounded-[22px] flex-col gap-1" : "rounded-[22px]"} flex items-center justify-center ${editing ? (tabSortRail.dragId === n.id ? "bg-[rgb(var(--hover))]" : "jiggle-i") : "active:scale-90"} ${scrub === "rail" ? (scrubHot === n.id ? "scale-[1.06] text-[rgb(var(--acc))]" : tab === n.id ? "text-[rgb(var(--ink))]" : "text-[rgb(var(--ink3))]") : tab === n.id ? "text-[rgb(var(--bg))]" : "text-[rgb(var(--ink3))] hover:text-[rgb(var(--ink))]"}`}>
            <n.icon size={21} />{scrub === "rail" && <span className="sb-l text-[11px] leading-none truncate max-w-full px-1">{n.short || n.label}</span>}
            {editing && n.id !== "overview" && <span role="button" aria-label={`Hide ${n.label}`} onPointerDown={(e) => e.stopPropagation()} onClick={(e) => { e.stopPropagation(); hideTab(n.id); }} className="absolute -top-1 -left-1 w-5 h-5 rounded-full bg-[rgb(var(--ink3))] text-[rgb(var(--bg))] flex items-center justify-center shadow z-10"><Minus size={12} strokeWidth={3} /></span>}
          </button>
        ))}
      </nav>
      )}
      {editing && <button onClick={() => setEditing(false)} className="done-pill pop-item fixed z-50 left-1/2 -translate-x-1/2 h-11 px-6 rounded-full bg-[rgb(var(--ink))] text-[rgb(var(--bg))] font-semibold text-[15px] shadow-[0_10px_30px_rgba(0,0,0,0.35)] active:scale-95 transition-transform">Done</button>}
      {undo && !sheet && (
        <div key={undo.at} role="status" className={`undo-pill pop-item fixed z-[45] flex items-center gap-1 pl-4 pr-1.5 h-12 rounded-full bg-[rgb(var(--ink))] text-[rgb(var(--bg))] text-[14px] shadow-[0_12px_36px_rgba(0,0,0,0.35)]`}>
          <span>{undo.label || "Deleted"}</span>
          <button onClick={() => { undo.run(); setUndo(null); haptic(6); }} className="h-9 px-3.5 rounded-full font-semibold active:scale-95">Undo</button>
        </div>
      )}
      <div ref={thumbRef} className="thumb" aria-hidden="true" />
      {Backup}
      {Menu}
      {deskUpd && (
        <div className="pop-item fixed z-[60] bottom-5 left-1/2 -translate-x-1/2 flex items-center gap-3 pl-4 pr-1.5 py-1.5 rounded-full bg-[rgb(var(--ink))] text-[rgb(var(--bg))] shadow-[0_12px_36px_rgba(0,0,0,0.35)] text-[14px]">
          <span>{deskUpd.kind === "checking" ? "Checking for updates…" : deskUpd.kind === "latest" ? "You're up to date" : deskUpd.kind === "offline" ? "Couldn't check. Are you online?" : deskUpd.kind === "app" ? `My Bimax ${deskUpd.version || ""} is ready` : "A new version is ready"}</span>
          {deskUpd.ready ? (
            <>
              <button onClick={() => DESK.applyUpdate(deskUpd.kind)} className="h-9 px-4 rounded-full bg-[rgb(var(--bg))] text-[rgb(var(--ink))] font-semibold active:scale-95 transition-transform">Restart</button>
              <button onClick={() => setDeskUpd(null)} aria-label="Later" className="w-9 h-9 rounded-full flex items-center justify-center opacity-70"><X size={16} /></button>
            </>
          ) : <span className="w-2" />}
        </div>
      )}
      {diag && (
        <>
          <div className="fixed inset-0 z-[400] pointer-events-none border-2 border-red-500 rounded-[26px]" />
          <div className="fixed left-0 right-0 z-[400] pointer-events-none bg-blue-500/80 text-white text-[12px] font-mono flex items-end justify-center pb-1" style={{ top: -120, height: 120 }}>blue = drawn above the app edge</div>
          <div className="fixed z-[401] left-3 bottom-24 max-w-[300px] rounded-xl bg-black/85 text-white text-[11px] font-mono p-2.5 leading-[1.45]" data-notr onClick={() => setDiag(false)} data-tick={diagTick}>
            <div className="text-red-400 mb-1">Red frame = the app's own edges. Tap to close.</div>
            {diagInfo().map(([k, v]) => <div key={k}><span className="text-white/50">{k}</span> {v}</div>)}
            <div className="mt-2 flex flex-wrap gap-1.5" onClick={(e) => e.stopPropagation()}>
              <button className={`px-2 py-1 rounded-md ${extendOn ? "bg-blue-500" : "bg-white/15"}`} onClick={() => { const v = !extendOn; try { localStorage.setItem("my-bimax-extend", v ? "1" : "0"); } catch {} setExtendOn(v); }}>Fix D: draw under status bar {extendOn ? "ON" : "off"}</button>

              <button className="px-2 py-1 rounded-md bg-white/15" onClick={() => { try { localStorage.removeItem("my-bimax-reload-useless"); } catch {} setDiagTick((t) => t + 1); }}>Re-enable reload</button>
            </div>
          </div>
        </>
      )}
      {(setupOpen || !s.setupDone) && <SetupGuide s={s} firstRun={!s.setupDone} onFinish={finishSetup} onClose={() => setSetupOpen(false)} />}

    </div>
  );
}
