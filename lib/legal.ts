/**
 * ============================================================================
 * LEGAL DOCUMENTS
 * ============================================================================
 *
 * Transcribed verbatim (Dutch) from the client's PDFs in legal/. Wording,
 * spelling and numbering are kept exactly as supplied — corrections must come
 * from the client or their lawyer. Rendered by app/legal/[slug]/page.tsx.
 */

export type LegalBlock =
  | { h2: string } // chapter / article heading
  | { h3: string } // sub-heading within an article
  | { p: string; num?: string } // paragraph, optionally numbered (e.g. "3.1")
  | { ul: string[] } // bullet list
  | { dl: [term: string, definition: string][] }; // definitions

export interface LegalDocument {
  slug: string;
  label: string; // footer link + English page title
  title: string; // document title as supplied (Dutch)
  description: string;
  blocks: LegalBlock[];
}

export const legalDocuments: LegalDocument[] = [
  {
    slug: "terms",
    label: "Terms & Conditions",
    title: "Algemene Voorwaarden eProtects",
    description: "General terms and conditions of eProtects (Algemene Voorwaarden), in Dutch.",
    blocks: [
      { h2: "Hoofdstuk 1: Definities" },
      { p: "In deze Algemene Voor waarden wordt verstaan onder:" },
      {
        dl: [
          ["Diensten", "Door eProtects te verrichten diensten ten behoeve van en overeengekomen met de Opdrachtgever."],
          ["Object", "Het pand of perceel waarop de Diensten betrekking hebben."],
          ["Opdrachtgever", "Partij die met eProtects een Overeenkomst is aangegaan of waarmee diensten zijn overeengekomen."],
          ["Overeenkomst", "Overeenkomst tussen eProtects en Opdrachtgever waarop deze voorwaarden van toepassing zijn"],
          [
            "Personeel",
            "Alle (hulp) personen, al dan niet in dienst bij eProtects, die door eProtects worden ingezet bij de uitvoering van de overeengekomen diensten.",
          ],
          ["Partijen", "Opdrachtgever en eProtects"],
        ],
      },

      { h2: "Hoofdstuk 2: Algemeen" },
      { h2: "Artikel 1: Toepasselijkheid" },
      {
        num: "1.1",
        p: "Deze voorwaarden zijn van toepassing op iedere aanbieding/offerte, overeenkomst en diensten tussen eProtects en Opdrachtgever, tenzij van deze voorwaarden door Partijen uitdrukkelijk en schriftelijk is afgeweken. Deze voorwaarden zijn ook van toepassing op alle stadia die aan het sluiten van een Overeenkomst voorafgaan en op de Diensten en werkzaamheden die vóór het sluiten daarvan door eProtects zijn verricht.",
      },
      {
        num: "1.2",
        p: "eProtects is niet gebonden aan de Algemene Voorwaarden die door Opdrachtgever van toepassing zijn verklaard, tenzij eProtects die voorwaarden uitdrukkelijk en schriftelijk heeft aanvaard. In het geval de Algemene Voorwaarden van zowel eProtects als ook Opdrachtgever van toepassing zijn, prevaleren de Algemene Voorwaarden van eProtects.",
      },
      {
        num: "1.3",
        p: "Als één of meer bepalingen in deze Algemene Voorwaarden nietig zijn of vernietigd worden, blijven de overige bepalingen onverminderd van kracht. In plaats van de nietige of vernietigde bepalingen zullen de voorwaarden van toepassing zijn die het doel en de strekking van de oorspronkelijke bepalingen zoveel mogelijk benaderen.",
      },
      {
        num: "1.4",
        p: "Binnen deze voorwaarden gaan de Bijzondere Bepalingen van hoofdstuk 3 vóór op het Algemeen deel van hoofdstuk 2.",
      },

      { h2: "Artikel 2: Aanbiedingen en offertes" },
      {
        num: "2.1",
        p: "Alle aanbiedingen en offertes van eProtects zijn vrijblijvend, tenzij in de aanbieding/offerte een termijn voor aanvaarding is genoemd. eProtects is slechts aan de aanbieding/offerte gebonden als de aanvaarding hiervan binnen de in de aanbieding/offerte genoemde termijn door Opdrachtgever schriftelijk wordt bevestigd. Als door eProtects geen termijn van aanvaarding is genoemd vervalt de aanbieding/offerte 30 dagen na datum van de aanbieding/offerte.",
      },
      {
        num: "2.2",
        p: "In afwijking van het bepaalde in Burgerlijk Wetboek boek 6 art. 225 lid 2 is eProtects niet gebonden aan afwijkingen die zijn opgenomen in de aanvaarding door Opdrachtgever van de aanbieding/offerte van eProtects.",
      },
      {
        num: "2.3",
        p: "Bij een samengestelde aanbieding/offerte voor meerdere Diensten is eProtects niet verplicht om een gedeelte van de diensten uit te voeren voor de voor dat deel overeengekomen prijs, als het andere gedeelte van de aanbieding/ offerte niet wordt toegekend.",
      },

      { h2: "Artikel 3: Uitvoering van de Overeenkomst" },
      {
        num: "3.1",
        p: "De verbintenis die eProtects aangaat is een inspanningsverplichting waarbij eProtects de specifieke eisen van vakmanschap die daarbij horen in acht zal nemen. eProtects zal de van overheidswege gestelde voorschriften naleven. Alle eisen die door Opdrachtgever aan de diensten worden gesteld, moeten schriftelijk met Opdrachtgever zijn overeengekomen.",
      },
      {
        num: "3.2",
        p: "Als en voor zover een goede uitvoering van de Overeenkomst dit vereist, heeft eProtects het recht bepaalde Diensten te laten verrichten door derden.",
      },
      { h3: "Arbeidsomstandigheden en middelen" },
      {
        num: "3.3",
        p: "Opdrachtgever stelt eProtects in de gelegenheid om de Overeenkomst uit te voeren onder condities die voldoen aan de wettelijke veiligheidseisen en andere overheidsvoorschriften. Opdrachtgever draagt er zorg voor dat alle informatie en (hulp)materialen, waarvan eProtects aangeeft dat deze noodzakelijk zijn of waarvan Opdrachtgever redelijkerwijs behoort te begrijpen dat deze noodzakelijk zijn voor het uitvoeren van de Overeenkomst, tijdig aan eProtects worden verstrekt. Indien Opdrachtgever niet tijdig aan deze verplichting voldoet, heeft eProtects het recht de uitvoering van de Overeenkomst op te schorten, te beëindigen en/of de extra kosten die voortvloeien uit de nalatigheid van Opdrachtgever, waaronder kosten van het door eProtects zelf verkrijgen van die middelen, volgens de gebruikelijke tarieven aan Opdrachtgever in rekening te brengen.",
      },
      {
        num: "3.4",
        p: "Opdrachtgever zorgt op locatie altijd voor de in redelijkheid gewenste faciliteiten. Deze omvatten in ieder geval, maar niet uitsluitend, communicatiemiddelen, voldoende verwarming, verlichting, stroomvoorziening, toiletvoorziening, telefoon, brandblusapparatuur en een EHBO-uitrusting.",
      },
      {
        num: "3.5",
        p: "Opdrachtgever zal de lokalen, werktuigen en gereedschappen waarin of waarmee het Personeel van eProtects haar diensten verleent, op zodanige wijze inrichten en onderhouden en zodanige maatregelen treffen en aanwijzingen verstrekken als redelijkerwijs nodig is om te voorkomen dat het personeel bij het verlenen van de diensten schade lijdt. Opdrachtgever zal eProtects regelmatig informeren over de aanwezigheid en de plaats van alle materialen en situaties in of bij het Object die als gevaarlijk voor het Personeel kunnen worden beschouwd.",
      },
      {
        num: "3.6",
        p: "Opdrachtgever is verantwoordelijk voor door eProtects aan opdrachtgever ter beschikking gestelde apparatuur. Opdrachtgever zal hier “als een goed huisvader” voor zorgen en het verzekeren tegen elk risico, zoals bijvoorbeeld diefstal en alle mogelijke schade. Als de Opdrachtgever geen eigenaar is van het Object, dient hij de eigenaar of de verhuurder ervan op de hoogte te brengen van het feit dat de apparatuur in bruikleen is bij eProtects.",
      },
      { h3: "Kleding" },
      {
        num: "3.7",
        p: "Het Personeel zal tijdens de dienstverlening het standaard uniform van eProtects dragen, tenzij met Opdrachtgever schriftelijk anders is overeengekomen en de wettelijke bepalingen zich daar niet tegen verzetten. Kosten welke gepaard gaan met gewenste/vereiste afwijkingen op het standaard uniform zijn voor rekening Opdrachtgever.",
      },
      { h3: "Beperking van dienstverlening" },
      {
        num: "3.8",
        p: "De dienstverlening door eProtects is beperkt tot de diensten genoemd in de Overeenkomst en de – voor zover van toepassing – werkinstructies. Andere niet overeengekomen diensten, zoals bijvoorbeeld het breken van werkstakingen, het op enigerlei wijze betrokken raken bij politieke of daarmee gelijk te stellen geschillen, het betrokken raken bij geschillen tussen Opdrachtgever en één of meerdere derden en diensten welke in strijd zijn met de openbare orde, veiligheid of gezondheid worden niet verricht.",
      },
      { h3: "Strafbare feiten" },
      {
        num: "3.9",
        p: "Indien eProtects een strafbaar feit ontdekt, rapporteert zij dat aan Opdrachtgever. Opdrachtgever is bevoegd tot het doen van aangifte ter zake van dit strafbaar feit. eProtects behoudt zich het recht voor om zelf aangifte te doen. eProtects kan niet aansprakelijk worden gehouden voor schade van derden of Opdrachtgever ten gevolge van de aangifte. Opdrachtgever vrijwaart eProtects voor alle aanspraken hieromtrent.",
      },
      {
        num: "3.10",
        p: "Kosten die Opdrachtgever zelfstandig en/of met medewerking van derden maakt om een (mogelijk) strafbaar feit of feiten nader te onderzoeken of te ontdekken, kunnen niet bij eProtects in rekening worden gebracht tenzij eProtects hier vooraf schriftelijk toestemming voor heeft gegeven.",
      },
      { h3: "Sleutels" },
      {
        num: "3.11",
        p: "Sleutels die voor de uitvoering van de Overeenkomst aan eProtects ter beschikking zijn gesteld worden tot uiterlijk twee maanden na de beëindiging van de Overeenkomst door eProtects bewaard waarna deze uit veiligheidsoverwegingen worden vernietigd. Opdrachtgever dient de sleutels binnen de twee maanden af te halen.",
      },

      { h2: "Artikel 4: Levering, leveringstermijnen en eigendomsoverdracht" },
      {
        num: "4.1",
        p: "Extra te maken kosten in verband met de door de Opdrachtgever gewenste spoedleveringen zijn voor rekening van de Opdrachtgever. Opgegeven leveringstermijnen zijn geen fatale termijnen, tenzij schriftelijk anders vermeld. Het niet leveren door eProtects binnen een door haar op gegeven termijn leidt niet tot verzuim van eProtects. Verzuim van eProtects ontstaat alleen indien een levering door eProtects achterwege blijft nadat haar daartoe door Opdrachtgever in een schriftelijke sommatie bij aangetekend schrijven een redelijke termijn is gesteld.",
      },
      {
        num: "4.2",
        p: "Geringe overschrijding van de leveringstermijn, dan wel een overschrijding van de leveringstermijn, die niet aan eProtects kan worden toegerekend, zal geen aanspraak geven op schadevergoeding of ontbinding van de Overeenkomst. Onder leveringstermijn wordt hierbij bedoeld de termijn vanaf het moment van aanvraag van de dienst tot het moment van aanvang van uitvoering van de diensten.",
      },

      { h2: "Artikel 5: Retentierecht" },
      {
        p: "Onverminderd het wettelijke retentierecht heeft eProtects het recht enig goed van de Opdrachtgever, dat haar op enigerlei titel ter beschikking is gesteld, onder zich te houden, dit ter volledige voldoening van al hetgeen eProtects, uit welke hoofde dan ook, van Opdrachtgever heeft te vorderen, tenzij de Opdrachtgever ter zake van die vordering genoegzame zekerheid heeft gesteld. Het recht van retentie heeft eProtects ook, ingeval de Opdrachtgever in staat van faillissement komt, dan wel indien een bodembeslag door de Belastingdienst wordt gelegd.",
      },

      { h2: "Artikel 6: Tarieven" },
      {
        num: "6.1",
        p: "Opdrachtgever dient het overeengekomen tarief voor de overeengekomen diensten volledig en tijdig te betalen. Opdrachtgever heeft geen recht op korting of verrekening.",
      },
      {
        num: "6.2",
        p: "De door eProtects gehanteerde prijzen zijn exclusief BTW en exclusief eventuele andere heffingen en eventuele in het kader van de Overeenkomst te maken kosten, tenzij schriftelijk anders overeengekomen.",
      },
      {
        num: "6.3",
        p: "Indien tijdens de duur van de Overeenkomst kostprijsverhogende wijzigingen optreden door onder meer wijzigingen in de lonen, CAO en andere arbeidsvoorwaarden, toeslagen op de lonen, premieverhogingen voor de sociale wetten, verhoging van onkostenvergoeding, aanpassingen in de Btw-regelen en stijgingen van directe en indirecte (externe) kosten, mag eProtects de met Opdrachtgever overeengekomen prijs tussentijds verhogen, dit in redelijkheid en met inachtneming van de in dit verband door de overheid gestelde en nog te stellen regels. Deze bevoegdheid ontstaat niet eerder dan nadat drie maanden zijn verstreken vanaf het tijdstip waarop eProtects en Opdrachtgever de Overeenkomst hebben gesloten. eProtects mag een prijsindexering hanteren waarbij de prijs op basis van redelijkheid en billijkheid kan worden aangepast.",
      },

      { h2: "Artikel 7: Facturering, betaling, termijnen, urenverantwoording" },
      {
        num: "7.1",
        p: "Opdrachtgever betaalt de factuur binnen 30 dagen na factuurdatum, op een door eProtects aan te geven manier, tenzij Partijen schriftelijk anders zijn overeengekomen. Als binnen de vermelde termijn niet is betaald, is Opdrachtgever van rechtswege in verzuim. Opdrachtgever is dan zonder nadere aanzegging of ingebrekestelling de wettelijke rente over het factuurbedrag verschuldigd, te rekenen vanaf 30 dagen na factuurdatum. Opdrachtgever dient verder alle redelijke kosten die eProtects maakt ter verkrijging van voldoening buiten rechte, daaronder begrepen de kosten van een incassobureau, advocaat en/of deurwaarder te vergoeden. eProtects zal bij verzuim tenminste 15% van het factuurbedrag als buitengerechtelijke kosten in rekening brengen, tenzij de werkelijke kosten van de buitengerechtelijke maatregelen hoger zijn.",
      },
      { h3: "Gedeeltelijke betwisting, opschorting en beëindiging" },
      {
        num: "7.2",
        p: "Indien Opdrachtgever de juistheid van één of meerdere facturen gedeeltelijk betwist, dan ontstaat dat Opdrachtgever niet van zijn verplichting om het onbetwiste gedeelte van die facturen binnen de betalingstermijn te voldoen. Een ondeugdelijke betwisting is geen reden tot gehele of gedeeltelijke weigering van Opdrachtgever om de facturen van eProtects te voldoen.",
      },
      {
        num: "7.3",
        p: "Als Opdrachtgever een factuur van eProtects niet tijdig heeft betaald. Dan heeft eProtects het recht haar werkzaamheden per direct op te schorten of te beëindigen. Als na sommatie, om binnen een redelijke termijn de factuur alsnog te betalen, en deze binnen afloop van de termijn niet is ontvangen, kan eProtects met behoud van alle rechten, tot eenzijdige ontbinding van de overeenkomst overgaan. Indien er sprake is van opschorting zullen de werkzaamheden worden hervat zodra Opdrachtgever volledig aan de verplichtingen heeft voldaan.",
      },
      {
        num: "7.4",
        p: "Als facturen van eProtects herhaaldelijk te laat zijn betaald heeft eProtects. Het recht om in afwijking van de overeengekomen betalingstermijnen een voorschot te verlangen ter hoogte van driemaal de laatst verzonden termijnfactuur.",
      },
      { h3: "Toerekening van betalingen" },
      {
        num: "7.5",
        p: "Betalingen van de Opdrachtgever worden in eerste plaats gebruikt ter vergoeding van alle verschuldigde renten en kosten en in de tweede plaats voor opeisbare facturen die het langst open staan, ook als Opdrachtgever vermeldt dat de betaling betrekking heeft op een latere factuur.",
      },
      { h3: "Bezwaar" },
      {
        num: "7.6",
        p: "Indien Opdrachtgever tegen een factuur niet binnen 1 week na dagtekening schriftelijk bezwaar heeft gemaakt bij eProtects, wordt Opdrachtgever geacht met de betreffende factuur akkoord te gaan.",
      },
      { h3: "Wettelijke sociale lasten" },
      { num: "7.7", p: "eProtects garandeert betaling en correcte afdracht van alle wettelijke sociale lasten." },
      { h3: "Urenverantwoording" },
      {
        num: "7.8",
        p: "eProtects kan factureren aan de hand van de door Opdrachtgever goedgekeurde urenverantwoording van het Personeel. Opdrachtgever is verantwoordelijk voor de juiste invulling van gewerkte uren en overuren en van door het Personeel gemaakte onkosten.",
      },
      {
        num: "7.9",
        p: "Indien Opdrachtgever de urenverantwoording niet binnen een redelijke termijn van drie weken goedkeurt, heeft eProtects het recht het aantal door het Personeel gewerkte uren zelf vast te stellen en te factureren overeenkomstig de opgave van het Personeel dan wel, bij gebreke van een dergelijke opgave, vast te stellen op de overeengekomen arbeidsomvang of ingeplande uren.",
      },

      { h2: "Artikel 8: Duur en omvang van de overeenkomst" },
      { h3: "Onbepaalde tijd" },
      {
        num: "8.1",
        p: "Partijen kunnen een Overeenkomst voor onbepaalde tijd tegen het eind van ieder kalenderjaar bij aangetekende brief opzeggen, met inachtneming van een opzegtermijn van drie maanden. De opdrachtgever die een natuurlijke persoon is, die niet handelt in de uitvoering van een beroep of bedrijf, kan een overeenkomst voor onbepaalde tijd opzeggen met inachtneming van een opzegtermijn van een maand.",
      },
      { h3: "Bepaalde tijd" },
      {
        num: "8.2",
        p: "Een Overeenkomst voor bepaalde tijd wordt na afloop van de overeengekomen periode geacht te zijn verlengd voor dezelfde periode, tenzij de Overeenkomst uiterlijk drie maanden voor de datum van de afloop van de periode door Opdrachtgever of eProtects bij aangetekende brief is opgezegd. De opdrachtgever die een natuurlijke persoon is, die niet handelt in de uitvoering van een beroep of bedrijf, kan een overeenkomst voor bepaalde tijd die is verlengd of die een langere duur heeft dan 12 maanden, te allen tijde opzeggen met inachtneming van een opzegtermijn van een maand.",
      },
      { h3: "Ontbinding" },
      {
        num: "8.3",
        p: "Partijen kunnen de Overeenkomst ontbinden indien de wederpartij – nadat een in een schriftelijke ingebrekestelling gestelde redelijke termijn is verstreken – tekortschiet in de nakoming van haar verplichtingen uit deze Overeenkomst. Partijen kunnen de Overeenkomst met onmiddellijke ingang ontbinden in geval van faillissement of surseance van betaling van de wederpartij, of in het geval op de wederpartij de Wet Schuldsanering Natuurlijke Personen wordt toegepast.",
      },
      {
        num: "8.4",
        p: "eProtects kan te allen tijde, met in acht neming van een opzegtermijn van 1 maand, de overeenkomst zonder opgave van reden en zonder dat dit enige schadevergoedingsplicht voor eProtects met zich brengt, door middel van een aangetekend schrijven de overeenkomst ontbinden.",
      },
      {
        num: "8.5",
        p: "Opdrachtgever zal gedurende de looptijd van de overeenkomst, het geheel van de contractueel overeengekomen diensten niet eenzijdig, ineens of cumulatief, substantieel, (>10%) wijzigen zonder voorafgaand overleg en schriftelijke overeenstemming met eProtects omtrent de daaruit voortvloeiende gevolgen.",
      },

      { h2: "Artikel 9: Overmacht" },
      {
        num: "9.1",
        p: "Onder overmacht wordt in deze Algemene Voorwaarden verstaan alle omstandigheden die niet aan eProtects kunnen worden toegerekend, voorzien of onvoorzien, waardoor eProtects niet in staat is haar verplichtingen na te komen. Hieronder worden in ieder geval begrepen daden van terrorisme, werkstakingen binnen de onderneming van eProtects, stakingen elders, voor zover eProtects daardoor in haar dienstverlening wordt beperkt, het niet voldoen door leveranciers van eProtects aan hun verplichtingen maar ook extreme weer- en verkeersomstandigheden, een epidemie en pandemie.",
      },
      {
        num: "9.2",
        p: "In geval van overmacht mag eProtects zonder rechterlijke tussenkomst de uitvoering van de Overeenkomst voor een periode van ten hoogste zes maanden opschorten of de Overeenkomst per direct ontbinden, zonder dat er voor eProtects een verplichting tot schadevergoeding ontstaat. eProtects mag zich op overmacht beroepen, indien de omstandigheid die (verdere) nakoming verhindert intreedt nadat eProtects haar verbintenis had moeten nakomen.",
      },
      {
        num: "9.3",
        p: "Als eProtects bij het begin van de overmachtssituatie al gedeeltelijk aan haar verplichtingen heeft voldaan, of slechts gedeeltelijk aan haar verplichtingen kan voldoen mag zij het al uitgevoerde c.q. uitvoerbare deel afzonderlijk te factureren en voldoet Opdrachtgever deze factuur alsof het een afzonderlijk contract betreft.",
      },

      { h2: "Artikel 10: Intellectueel-, informatie- en dataeigendom" },
      {
        num: "10.1",
        p: "De intellectuele eigendomsrechten op de door eProtects verstrekte bescheiden, zoals rapporten, adviezen, ontwerpen, schetsen, beschrijvingen, tekeningen, handboeken, handleidingen, software en door haar geleverde programmatuur blijven eigendom van eProtects Bovengenoemde zaken zijn uitsluitend beschikbaar gesteld om te worden gebruikt door Opdrachtgever en mogen niet zonder voorafgaande schriftelijke toestemming van eProtects. Worden verveelvoudigd, openbaar gemaakt, of ter kennis van derden worden gebracht.",
      },
      {
        num: "10.2",
        p: "Alle door of bij eProtects. Gegenereerde, geregistreerde, ontvangen en opgeslagen informatie, gegevens, data en signalen behoren toe aan eProtects. eProtects kan hier binnen de geldende wet- en regelgeving vrijelijk over beschikken.",
      },

      { h2: "Artikel 11: Klachten" },
      {
        num: "11.1",
        p: "Opdrachtgever zal een klacht binnen 8 dagen na ontdekking van een gebrek, schriftelijk, gespecificeerd melden bij eProtects. Indien eProtects de klacht gegrond acht zal zij het gebrek herstellen. Als herstel niet mogelijk is zal eProtects in overleg met Opdrachtgever tot een adequate oplossing proberen te komen.",
      },
      {
        num: "11.2",
        p: "Klachten met betrekking tot een deel van de uitvoering van de Overeenkomst zijn geen reden tot afkeuring van de gehele uitvoering van de Overeenkomst.",
      },
      { num: "11.3", p: "Opdrachtgever verleent alle medewerking aan eProtects tot afwikkeling van de klacht." },

      { h2: "Artikel 12: Geheimhouding" },
      {
        p: "Partijen zijn verplicht tot geheimhouding van alle vertrouwelijke informatie die zij in het kader van de Overeenkomst van elkaar of uit andere bron hebben verkregen. Informatie geldt als vertrouwelijk indien dit door een partij is medegedeeld of als dit voortvloeit uit de aard van de informatie. Het tussen de Partijen aangaan van de overeenkomst geldt in ieder geval als vertrouwelijk. Hierover wordt, zonder schriftelijke toestemming van de andere partij, op geen enkele wijze, waaronder ook niet via Social Media, gecommuniceerd.",
      },

      { h2: "Artikel 13: Personeel Eisen" },
      {
        num: "13.1",
        p: "eProtects selecteert het Personeel voor de uitvoering van de Overeenkomst aan de hand van de door Opdrachtgever verstrekte inlichtingen. Daarbij wordt rekening gehouden met de eisen in de Overeenkomst en de wet- en regelgeving die daarop van toepassing is. Binnen deze kaders is de personeelskeuze voor eProtects geheel vrij.",
      },
      { h3: "Inwerken en opleiding" },
      {
        num: "13.2",
        p: "Als Personeel van eProtects moet worden ingewerkt en/of ten behoeve van de werkzaamheden voor Opdrachtgever een opleiding moet volgen, dan komen de kosten daarvan volledig voor rekening van Opdrachtgever.",
      },
      { h3: "Overname personeel" },
      {
        num: "13.3",
        p: "Opdrachtgever zal gedurende de looptijd van de Overeenkomst tussen Partijen en 1 jaar na afloop daarvan geen Personeel van eProtects in dienst nemen en/of door Personeel van eProtects werkzaamheden voor hem of derden laten verrichten, op straffe van een direct opeisbare boete van € 15.000,- per overtreding, vermeerderd met een bedrag van € 1.500, - voor iedere dag dat de overtreding van dit artikel voortduurt, onverminderd het recht van eProtects op volledige schadevergoeding.",
      },

      { h2: "Artikel 14: Aansprakelijkheid Beperkingen" },
      {
        num: "14.1",
        p: "eProtects is uitsluitend aansprakelijk voor directe schade, als gevolg van – door Opdrachtgever aan te tonen – grove schuld of opzet van eProtects bij de uitvoering van haar verplichtingen voortvloeiend uit de tussen Partijen gesloten Overeenkomst.",
      },
      { num: "14.2", p: "eProtects is niet aansprakelijk voor:" },
      {
        ul: [
          "bedrijfs- of gevolgschade, waaronder in ieder geval wordt verstaan geleden verlies en gederfde winst;",
          "schade die het directe of indirecte gevolg is van daden van terrorisme of kwaadwillige besmetting, of van overheidsmaatregelen die met de dreiging of de gevolgen van daden van terrorisme of kwaadwillige besmetting verband houden;",
          "schade die bij een correcte uitvoering van de Diensten onvermijdelijk is, dan wel het gevolg is van door de omstandigheden geëiste spoed. De regels van zaakwaarneming Burgerlijk Wetboek 6 artikel 198 – 202 zijn onverkort van toepassing;",
          "de gevolgen van de onjuistheid van de door of namens Opdrachtgever verstrekte gegevens;",
          "voor onjuistheden of onvolledigheden die zijn ontstaan bij het doorgeven of toezenden van gegevens, vertragingen of fouten in de transmissie van gegevens, communicatiestoornissen, problemen bij het bereiken van de door Opdrachtgever opgegeven personen, (de gevolgen van) computer-, semafoon-, telefoon- of telefaxstoringen, programmeringsfouten, storingen of verbrekingen van een vaste lijnverbinding, waar dan ook door veroorzaakt;",
          "handelen of nalaten van Opdrachtgever, diens ondergeschikten, dan wel andere personen, die door of vanwege Opdrachtgever tewerk zijn gesteld;",
          "voor onoordeelkundige behandeling c.q. gebruik van het door eProtects opgeleverde werk c.q. de door haar geleverde zaken;",
          "schade welke door personeel van eProtects is veroorzaakt terwijl zij onder leiding en/of toezicht van Opdrachtgever stonden waarmee eProtects feitelijk geen zeggenschap meer had over de gedragingen van dat Personeel.",
        ],
      },
      {
        num: "14.3",
        p: "Indien sleutels tijdens de Overeenkomst kwijtraken of verloren gaan, zal Opdrachtgever binnen 48 uur zorgen voor vervanging van sloten en/of sleutelsystemen en nieuwe sleutels afgeven aan eProtects. eProtects is op geen enkele wijze aansprakelijk voor schade die na het verstrijken van de 48-uurs termijn ontstaat.",
      },
      {
        num: "14.4",
        p: "De aansprakelijkheid van eProtects is in alle gevallen beperkt tot maximaal de totaal met de overeenkomst gepaard gaande opdrachtsom per gebeurtenis of reeks van samenhangende gebeurtenissen, met een maximum van € 1.000.000, - per Opdrachtgever per jaar. Voor schade die het gevolg is van de omstandigheid dat sleutels, die in het kader van de uitvoering van de Overeenkomst aan eProtects zijn toevertrouwd, door eProtects zijn kwijtgeraakt, is de aansprakelijkheid beperkt tot een bedrag van € 1.500, - per gebeurtenis, met een maximum van € 5.000, - per Opdrachtgever per jaar.",
      },
      { h3: "Vrijwaring" },
      {
        num: "14.5",
        p: "Opdrachtgever vrijwaart eProtects van aanspraken van derden tegen eProtects inzake het verlies van of schade aan objecten, zaken of personen.",
      },
      {
        num: "14.6",
        p: "Opdrachtgever vrijwaart eProtects tegen alle vorderingen uit product- en milieuaansprakelijkheid en vorderingen welke voortvloeien uit de oneigenlijke inzet van medewerkers door Opdrachtgever en de daaruit voortvloeiende schade.",
      },

      { h2: "Artikel 15: Procuratie" },
      {
        p: "Afspraken of overeenkomsten met ondergeschikte leden van het Personeel van eProtects binden eProtects niet, voor zover deze afspraken of overeenkomsten niet schriftelijk zijn bevestigd door Personeel dat volgens het handelsregister van de Kamer van Koophandel over een toereikende procuratie beschikt. Als ondergeschikt personeel zijn in dit verband te beschouwen alle werknemers en medewerkers, die volgens het handelsregister van de Kamer van Koophandel niet over een toereikende procuratie beschikken.",
      },

      { h2: "Artikel 16: Bevoegdheid en toepasselijk recht" },
      {
        p: "Geschillen over de Overeenkomst en de nakoming daarvan worden voorgelegd aan de bevoegde rechter te Rotterdam, tenzij bepalingen van dwingend recht een andere bevoegde rechter aanwijzen. Op elke Overeenkomst tussen eProtects en Opdrachtgever is uitsluitend Nederlands recht van toepassing.",
      },

      { h2: "Hoofdstuk 3: Bijzondere bepalingen" },
      { h2: "Artikel 17: Algemeen" },
      {
        num: "17.1",
        p: "eProtects is nimmer verantwoordelijk of aansprakelijk voor het functioneren van een meldkamer en de onjuistheid van de door die meldkamer verstrekte gegevens of meldingen. De externe meldkamer is verantwoordelijk voor de registratie en mutatie van de waarschuwingsadressen en de actiepatronen en draagt er zorg voor dat er contact wordt opgenomen met de door Opdrachtgever opgegeven personen.",
      },
      {
        num: "17.2",
        p: "De controles of bezoeken van een surveillant aan het Object kunnen deel uitmaken van een ronde die tevens inspecties van Objecten van andere klanten omvat, teneinde de kosten van de beveiliging tot een redelijk niveau te beperken. De surveillant kan genoodzaakt zijn om een ander Object met spoed te onderzoeken of aan een andere surveillant assistentie te verlenen waardoor de controle van het Object van Opdrachtgever kan worden vertraagd, onderbroken of overgeslagen. Voor schade van Opdrachtgever die het gevolg is van een dergelijke verhindering is eProtects niet aansprakelijk.",
      },
      {
        num: "17.3",
        p: "eProtects is niet aansprakelijk voor vertragingen van openingen en sluitingen van het Object die het gevolg zijn van onvoorziene omstandigheden, zoals ongewone verkeersdrukte en- of weersomstandigheden.",
      },
      {
        num: "17.4",
        p: "Indien derden, ter assistentie van eProtects, zaken ter beschikking hebben gekregen zoals bijvoorbeeld sleutels, key-cards, codes etc., dienen deze bij een verzoek daartoe van eProtects binnen 3 werkdagen te worden geretourneerd. Bij het weigeren hiervan kan zonder verdere rechtelijke tussenkomst, een boete worden opgelegd van € 2500, - en € 500, - voor iedere dag dat de weigering vervolgens voortduurt.",
      },

      { h2: "Artikel 18: Terbeschikkingstelling" },
      {
        num: "18.1",
        p: "Indien in het kader van Risicomanagement door eProtects de duur van het project Personeel aan Opdrachtgever ter beschikking wordt gesteld, is Opdrachtgever gehouden om, zodra hem bekend is op welke datum het project eindigt, eProtects onmiddellijk, doch in ieder geval een maand voor het einde het project, daarvan schriftelijk op de hoogte te stellen.",
      },
      {
        num: "18.2",
        p: "Opdrachtgever staat ervoor in dat de arbeidsduur en werktijden van het aan Opdrachtgever ter beschikking gestelde Personeel voldoen aan CAO en wettelijke voorschriften. Aanvang en duur van de vakantie wordt vastgesteld in onderling overleg tussen Opdrachtgever, eProtects en het ter beschikking gestelde Personeel.",
      },
      {
        num: "18.3",
        p: "Opdrachtgever is de vergoeding voor het ter beschikking stellen van Personeel verschuldigd over de volledig overeengekomen arbeidsomvang, vermeerderd met een vergoeding voor eventueel meer gewerkte uren en door het Personeel gemaakte onkosten, tenzij het Personeel niet werkzaam i geweest wegens ziekte, arbeidsongeschiktheid, verlof of een andere reden die in de risicosfeer ligt van eProtects. Indien buiten de gebruikelijke werktijden werkzaamheden worden verricht, gelden de met Opdrachtgever overeengekomen toeslagen.",
      },

      { h2: "Artikel 19: Absentie, ziekte, verhindering opdrachtgever" },
      {
        num: "19.1",
        p: "De Opdrachtgever verbindt zich bij inschrijving tot betaling van het gehele cursusgeld, ongeacht al of niet, geheel of gedeeltelijk, de lessen worden gevolgd.",
      },
      {
        num: "19.2",
        p: "Absentie van een cursist(e) tijdens de cursus ontheft de Opdrachtgever niet van de verplichting tot betaling. Verzuim van een of meerdere lessen geeft geen recht tot gedeeltelijke of gehele restitutie van het cursusgeld.",
      },
      { num: "19.3", p: "Een opzegging kan uitsluitend per aangetekende brief geschieden." },
      {
        num: "19.4",
        p: "Ziekte of verhindering geeft geen recht tot restitutie of ontbinding van de overeenkomst. Indien een cursus door persoonlijke omstandigheden niet gevolgd kan worden, kan tegen betaling van € 45,- administratiekosten de aanmelding verschoven worden naar een eerstvolgende cursus of andere cursusplaats. Een aanvraag tot verschuiving moet echter uiterlijk 2 weken voor aanvang van de cursus schriftelijk ingediend worden en in het bezit van eProtects te zijn. Verschuivingen binnen twee weken voor aanvang van de cursus is niet mogelijk. Vervanging van deelname aan een cursus door een derde is mogelijk tegen betaling van € 45,- administratie kosten. Een aanvraag voor vervanging moet echter uiterlijk twee werkdagen voor aanvang van de cursus schriftelijk worden ingediend en in het bezit van eProtects zijn.",
      },

      { h2: "Artikel 20: Annulering eProtects." },
      {
        num: "20.1",
        p: "In geval van onvoldoende aanmelding voor een opleiding op basis van open inschrijving, is eProtects gerechtigd de opleiding te annuleren en na annulering een gepast voorstel aan Opdrachtgever te doen.",
      },
      {
        num: "20.2",
        p: "Indien eProtects de werkzaamheden voor aanvang van de Diensten annuleert, zal zij van Opdrachtgever geen enkele vergoeding ontvangen.",
      },
      {
        num: "20.3",
        p: "In geval van annulering door eProtects tot uiterlijk vier weken voor aanvang van de dienstverlening is eProtects geen annuleringskosten verschuldigd aan Opdrachtgever.",
      },
      {
        num: "20.4",
        p: "Behalve in de situatie van overmacht zal in geval van annulering door eProtects binnen vier weken voor aanvang van de dienstverlening door eProtects aan Opdrachtgever alle door Opdrachtgever, aantoonbaar gemaakte out of pocketkosten, zoals speciaal gehuurde materialen of middelen, catering en locatie kosten, alsmede een redelijke vergoeding voor aantoonbare administratie- of verletkosten vergoeden. Dit geldt niet voor annulering bij open inschrijving.",
      },
      {
        num: "20.5",
        p: "eProtects zal geen annulerings- of beëindigingsvergoeding aan opdrachtgever betalen, indien er sprake is van aantoonbare overmacht. Ziekte van eProtects medewerkers wordt niet als overmacht aangemerkt.",
      },

      { h2: "Artikel 21: Restbepaling: diploma’s, betalingstermijn en aansprakelijkheidsbeperking" },
      {
        num: "21.1",
        p: "Diploma’s c.q. certificaten worden pas aan de Opdrachtgever verstrekt nadat volledige betaling aan eProtects voldaan.",
      },
      {
        num: "21.2",
        p: "Voor Opdrachtgever geldt dat de factuur van eProtects vóór aanvang van de dienstverlening dient te zijn voldaan.",
      },
      {
        num: "21.3",
        p: "eProtects is niet aansprakelijk voor het niet voldoen door deelnemers aan de door eProtects verzorgde cursus noodzakelijke gezondheidseisen, of het geen gehoor geven aan, niet volgen van of handelen tegen mondelinge, schriftelijke en/of audiovisuele veiligheidsinstructies, voorschriften en aanwijzingen van deskundigen.",
      },
      {
        num: "21.4",
        p: "eProtects is niet aansprakelijk voor het missen van en/of gekort worden op nationale dan wel internationale premies, subsidies en uitkeringen van welke aard en vorm dan ook.",
      },
    ],
  },
  {
    slug: "complaints",
    label: "Complaints Procedure",
    title: "Klachtenregeling eProtects",
    description: "How to submit a complaint about eProtects (Klachtenregeling), in Dutch.",
    blocks: [
      { h2: "Uitgangspunten" },
      {
        p: "eProtects werkt conform artikel 18 van de Regeling particuliere beveiligingsorganisaties en recherchebureaus en de Privacy gedragscode sector Particuliere Onderzoeksbureaus van de Nederlandse Veiligheidsbranche, onder toezicht van de Autoriteit Persoonsgegevens (AP).",
      },
      { p: "Aan de indiening en behandeling van een klacht zijn geen kosten verbonden." },

      { h2: "Indiening van klachten" },
      {
        num: "1.",
        p: "Een klacht moet binnen zes weken worden ingediend, te rekenen vanaf de datum waarop de gedraging of dienst heeft plaatsgevonden.",
      },
      { num: "2.", p: "De klacht wordt gericht aan:" },
      { p: "eProtects\nt.a.v. Klachtenbehandeling\nHessenbergweg 8\n1101 BT Amsterdam" },
      { num: "3.", p: "Het klaagschrift moet minimaal bevatten van:" },
      {
        ul: [
          "Naam en adres van de klager",
          "Datum",
          "Omschrijving van de gedraging en/of dienst waartegen bezwaar wordt gemaakt",
          "De gronden waarop de klager bezwaar maakt",
          "Handtekening van de klager",
        ],
      },
      {
        num: "4.",
        p: "Indien het klaagschrift onvolledig is, wordt de klager binnen korte termijn in de gelegenheid gesteld om het verzuim binnen twee weken te herstellen. Wordt dit niet gedaan, dan wordt de klacht niet verder in behandeling genomen.",
      },

      { h2: "Ontvangst en behandeling" },
      { num: "1.", p: "De directie bevestigt de ontvangst van het klaagschrift binnen twee weken schriftelijk aan de klager." },
      {
        num: "2.",
        p: "Binnen dezelfde termijn wordt een kopie van het klaagschrift verzonden aan de Dienst Justis van het Ministerie van Justitie en Veiligheid.",
      },
      {
        num: "3.",
        p: "De directie onderzoekt de klacht en kan de klager uitnodigen voor een persoonlijk gesprek. Indien de klager dit niet wenst, volgt een schriftelijke behandeling.",
      },
      {
        num: "4.",
        p: "Binnen zes weken na ontvangst van het klaagschrift neemt de directie een beslissing en deelt deze schriftelijk mee aan de klager.",
      },

      { h2: "Beroep bij onafhankelijke klachtencommissie" },
      {
        num: "1.",
        p: "Indien de klager het niet eens is met de beslissing van de directie, kan binnen zes weken na ontvangst van deze beslissing een beroepschrift worden ingediend bij een onafhankelijke klachtencommissie.",
      },
      { num: "2.", p: "Het beroepschrift bevat dezelfde vereisten als genoemd in artikel 2 lid 3." },
      { num: "3.", p: "Ook hier geldt een herstelmogelijkheid van twee weken indien het beroepschrift onvolledig is." },
      { num: "4.", p: "De klachtencommissie bevestigt binnen twee weken schriftelijk de ontvangst van het beroepschrift." },
      {
        num: "5.",
        p: "De klachtencommissie kan de klager en de beklaagde uitnodigen voor een hoorzitting en kan derden raadplegen.",
      },
      {
        num: "6.",
        p: "Binnen zes weken na ontvangst neemt de commissie een beslissing. Deze wordt schriftelijk meegedeeld aan klager en beklaagde.",
      },
      { num: "7.", p: "Een kopie van het beroepschrift en de beslissing wordt verzonden aan de Dienst Justis." },

      { h2: "Slotbepaling" },
      {
        p: "Deze regeling treedt onmiddellijk in werking en geldt voor alle klachten over gedragingen van eProtects en haar medewerkers.",
      },
      { p: "Klachten worden met de grootst mogelijke zorgvuldigheid, objectiviteit en vertrouwelijkheid behandeld." },
    ],
  },
];

export function getLegalDocumentBySlug(slug: string): LegalDocument | undefined {
  return legalDocuments.find((d) => d.slug === slug);
}
