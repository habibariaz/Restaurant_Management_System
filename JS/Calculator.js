var eng = 0;
var bridal = 0;
var mehndi = 0;
var barat = 0;
var walima = 0;
var photo = 0;
var sports = 0;
var office_m = 0;
var office_l = 0;
var tour_i = 0;
var tour_e = 0;
var nor = 0;
var med = 0;
var heavy = 0;
var cater = 0;
var per = 0;
var b_party = 0;
var b_cake = 0;
var sing = 0;
var musical = 0;
var cultur = 0;

var total1 = 0;
var total2 = 0;
var total3 = 0;
var total4 = 0;
var total5 = 0;
var total6 = 0;
var total7 = 0;
var total8 = 0;
var total9 = 0;
var total10 = 0;
var total11 = 0;
var total12 = 0;
var total13 = 0;
var total14 = 0;
var total15 = 0;
var total16 = 0;
var total17 = 0;
var total18 = 0;
var total19 = 0;
var total20 = 0;
var total21 = 0;


var total = 0;

document.getElementById("total").readOnly = true;

function calculate() {
    eng = document.getElementById("Engagement").value;
    total1 = eng * 20000;
    bridal = document.getElementById("Bridal").value;
    total2 = bridal * 22000;
    mehndi = document.getElementById("Mehndi").value;
    total3 = mehndi * 30000;
    barat = document.getElementById("Barat").value;
    total4 = barat * 40000;
    walima = document.getElementById("Walima").value;
    total5 = walima * 50000;
    photo = document.getElementById("Photo").value;
    total6 = photo * 10000;
    sports = document.getElementById("Sports").value;
    total7 = sports * 70000;
    office_m = document.getElementById("Meeting").value;
    total8 = office_m * 12000;
    office_l = document.getElementById("Office").value;
    total9 = office_l * 18000;
    tour_i = document.getElementById("Tours").value;
    total10 = tour_i * 22000;
    tour_e = document.getElementById("Tours1").value;
    total11 = tour_e * 10000;
    nor = document.getElementById("NStage").value;
    total12 = nor * 13000;
    med = document.getElementById("MStage").value;
    total13 = med * 15000;
    heavy = document.getElementById("HStage").value;
    total14 = heavy * 20000;
    cater = document.getElementById("Catering").value;
    total15 = cater * 25000;
    per = document.getElementById("Phead").value;
    total16 = per * 1500;
    b_party = document.getElementById("BirthParty").value;
    total17 = b_party * 7000;
    b_cake = document.getElementById("BirthCake").value;
    total18 = b_cake * 3000;
    sing = document.getElementById("Singer").value;
    total19 = sing * 50000;
    musical = document.getElementById("MServices").value;
    total20 = musical * 35000;
    cultur = document.getElementById("Cultural").value;
    total21 = cultur * 80000;


    total = total1 + total2 + total3 + total4 + total5 + total6 + total7 + total8 + total9 + total10 + total11 + total12 + total13 + total14 + total15 + total16 + total17 + total18 + total19 + total20 + total21;

    document.getElementById("total").value = total;
}