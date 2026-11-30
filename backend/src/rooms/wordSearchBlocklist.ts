import { WORD_LANGUAGES } from "@nbg/shared";
import type { WordLanguage } from "@nbg/shared";

/** ROT13: the words are kept scrambled so that nobody has to read them in the code, and are not found by searching it. It hides nothing from whoever decodes them on purpose. */
const decode = (scrambled: string): string[] => scrambled.replace(/[A-Z]/g, letter => String.fromCodePoint(((letter.codePointAt(0) ?? 65) - 65 + 13) % 26 + 65)).split(' ');

/**
 * Words the random filler letters must never spell, in any of the 8 directions: slurs, insults, sexual and violent
 * words. They are matched against the whole grid, whatever the language of the puzzle (see `FORBIDDEN`). They are written in the A-Z alphabet of the grid (no accents: NEGRE, PEDALE), and
 * nobody sees this list, and it stays on the server (it is not in `@nbg/shared`, which the page downloads): it only keeps the grid calm. 4 letters or more, so that short strings do not turn up by
 * chance all the time. One entry per language, as in `WORD_LANGUAGES`. To add a word, scramble it with ROT13 (`echo WORD | tr 'A-Za-z' 'N-ZA-Mn-za-m'`).
 */
export const BLOCKLIST: Record<WordLanguage, readonly string[]> = {
  en: [
    // slurs and insults
    ...decode('AVTTRE AVTTREF AVTTN AVTTNF SNTTBG SNTTBGF SNTF QLXR GENAAL GENAAVR FURZNYR YRFOB CRQB CNRQB ERGNEQ FCNM PEVCCYR FCVP PUVAX XVXR TBBX PBBA CNXV TLCFL UBZB ONFGNEQ'),
    ...decode('OVGPU JUBER FYHG FYHGF GJNG PHAG PHAGF CEVPX JNAXRE JNAX QBHPUR'),
    // sexual and crude
    ...decode('SHPX SHPXF SHPXRE FUVG FUVGF CVFF QVPX QVPXF PBPX PBPXF CHFFL CRAVF INTVAN NAHF GVGF CBEA CBEAB FRKL ENCR ENCVFG PHZF'),
    ...decode('OBBO OBBOF NFFUBYR QVYQB FCREZ FRZRA BETNFZ UBEAL'),
    // violence and hate
    ...decode('XVYY XVYYF ZHEQRE ANMV ANMVF UVGYRE UNGR'),
    // fascism
    ...decode('SNFPVFG SNFPVFGF SNFPVFZ ZHFFBYVAV FJNFGVXN'),
  ],
  it: [
    // slurs and insults
    ...decode('SEBPVB SEBPV PURPPN EVPPUVBAR ARTEB ARTEV MVATNEB GREEBAR ZBATBYB FCNFGVPB ONFGNEQB FGEBAMB FGEBAMN PBTYVBAR PBTYVBAV ARTEN EVGNEQNGB MVATNEV PURPPUR SEBPVN SEBPVBAR PHYNGGBAR FGEBAMR CRQBSVYB'),
    ...decode('CHGGNAN CHGGNAR GEBVN MBPPBYN ZVTABGGN'),
    // sexual and crude
    ...decode('PNMMB PNMMV ZREQN PHYB PHYV SVPN SVTN ZVAPUVN CVFRYYB FOBEEN OBPPUVAB FPBCNER INSSNAPHYB SBGGRER VAPHYNER CBEAB FGHCEB FRFFB GRGGN GRGGR FPBCNGN FRTN CVCCN PHYBAR'),
    // violence and hate
    ...decode('HPPVQV NZZNMMN ANMVFGN ANMVFGV UVGYRE'),
    // fascism
    ...decode('SNFPVFGN SNFPVFGV SNFPVFZB SNFPVB QHPR ZHFFBYVAV FINFGVPN'),
  ],
  fr: [
    // slurs and insults
    ...decode('CHGNVA CHGNVAF CHGR CHGRF FNYBCR FNYBCRF FNYBCNEQ RAPHYR RAPHYRF RAPHYRE PBAANEQ PBAANEQF PBAANFFR PBAAREVR ONGNEQ ONGNEQF CRQNYR CRQNYRF GNCRGGR GNCRGGRF GNEYBHMR TBHVAR TBHVARF SVBGGR'),
    ...decode('ARTER ARTERF ARTERFFR OBHTABHYR OVPBG ENGBA LBHCVA LBHCVAR PERGVA QROVYR ZBATBY ZBATBYR CBHSVNFFR PUVNFFR'),
    // sexual and crude
    ...decode('ZREQR ZREQRF ZREQRHK OBEQRY SBHGER OVGR OVGRF PBHVYYR PBHVYYRF AVDHRE ONVFRE ONVFR PUNGGR PUVRE PUVBGGR OENAYRE OENAYRHE FHPRHFR SRYYNGVBA FBQBZVR CBEAB FRKR'),
    // violence and hate
    ...decode('GHRE ZRHEGER NFFNFFVA IVBYRHE IVBYRE ANMV ANMVF UVGYRE'),
    // fascism
    ...decode('SNFPVFGR SNFPVFGRF SNFPVFZR CRGNVA ZHFFBYVAV'),
  ],
};

/** What the generator gets: the words of every language, because a player of any of them can read the grid. */
export const FORBIDDEN: readonly string[] = WORD_LANGUAGES.flatMap(language => BLOCKLIST[language]);
