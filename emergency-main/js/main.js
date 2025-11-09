document.querySelector("#hotspot_x5F_måne").addEventListener("click", updateInfoboxMåne);

function updateInfoboxMåne() {
  console.log("updateInfoboxMåne");
  document.querySelector(".info-text .title").textContent = "Hvad er der sket og hvordan?!";
  document.querySelector(".info-text .placeholder").textContent = "Greg er blevet ond, men hvordan?";
  document.querySelector("#efficiency").textContent =
    "Greg fandt en forbandet gødningssæk i laden. En nat slog lynet ned på hans gård og noget vågnede i ham. Han blev ond. Han blev træt af at alle spillerne kom for, at købe billige varer- nu vil han have hævn. Greg vil overtage hele HayDay vernednen!";
  document.querySelector("#requirement").textContent = "Vi må finde en måde, at stoppe Greg på og redde HayDay verdenen!";
}
document.querySelector("#hotspot_x5F_mand").addEventListener("click", updateInfoboxMand);
function updateInfoboxMand() {
  console.log("#updateInfoboxMand");
  document.querySelector(".info-text .title").textContent = "Greg er blevet ond!";
  document.querySelector(".info-text .placeholder").textContent = "Hvad er gregs plan?!";
  document.querySelector("#efficiency").textContent =
    "Greg den engang perfekte nabo er forbandet og derfor blevet ond. Gregs kræfter: visne afgrøder med et blik, alle der køber varer fra ham, vågner op til en tom silo, dyr opfører sig underligt og ligger sorte æg, sort mælk osv.";
  document.querySelector("#requirement").textContent = "Gregs plan er at overtage hele HayDay verdenen og gøre alle marker sterile, så kun hans sorte hvede vokser. Han vil bygge den evige lade, hvor ingen kan høste kun tjene ham";
}
document.querySelector("#hotspot_x5F_høne").addEventListener("click", updateInfoboxHøne);
function updateInfoboxHøne() {
  console.log("#updateInfoboxHøne");
  document.querySelector(".info-text .title").textContent = "Hvad skal vi gøre?!";
  document.querySelector(".info-text .placeholder").textContent = "Vores plan:";
  document.querySelector("#efficiency").textContent = "Vi danner en alliance, med vores naboer og sammen finder vi en måde at stoppe Greg på. Vi skal finde Gregs svaghed og udnytte den til at redde HayDay verdenen fra den onde Greg.";
  document.querySelector("#requirement").textContent = "Vi skal bruge nogle redskaber. vi har gulerødder som er lystkastere, korn som er fælder, diamanter som kraftkilde, for at neutralisere Gregs skyggemagi";
}
