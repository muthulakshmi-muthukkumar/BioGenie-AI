// ==========================================
// BioGenie AI™
// Version 1.0
// Developed by Muthulakshmi M.
// ==========================================

// -------------------------------
// Bio Facts
// -------------------------------

const bioFacts = [

"🧬 The human genome contains approximately 3 billion DNA base pairs.",

"🦠 PCR can amplify millions of DNA copies within a few hours.",

"🌱 Biotechnology contributes to sustainable agriculture through disease-resistant crops.",

"🧫 Fermentation is one of the oldest biotechnology techniques used by humans.",

"🧪 CRISPR-Cas9 enables precise genome editing in many organisms.",

"🍞 Bread, yogurt, cheese and curd are classic biotechnology products.",

"💊 Recombinant DNA technology allows microorganisms to produce human insulin.",

"🌍 Industrial biotechnology helps reduce environmental pollution using biological processes.",

"🧠 DNA in a single human cell is about 2 meters long if stretched.",

"🍃 Enzymes are biological catalysts that speed up biochemical reactions."

];

// -------------------------------
// Display Random Bio Fact
// -------------------------------

function showRandomFact() {

const factBox = document.getElementById("bioFact");

const randomFact = bioFacts[Math.floor(Math.random() * bioFacts.length)];

factBox.innerHTML = "<strong>BioFact of the Day</strong><br><br>" + randomFact;

}

showRandomFact();

setInterval(showRandomFact, 10000);

// -------------------------------
// Knowledge Base
// -------------------------------

const knowledge = {

pcr: `

<h2>🧬 Polymerase Chain Reaction (PCR)</h2>

<p>

PCR is a molecular biology technique used to amplify DNA.

It enables scientists to produce millions of copies of a specific DNA sequence.

</p>

<br>

<b>Applications</b>

<ul>

<li>✔ Disease diagnosis</li>

<li>✔ DNA fingerprinting</li>

<li>✔ Forensic science</li>

<li>✔ Gene cloning</li>

<li>✔ Research laboratories</li>

</ul>

`,

dna: `

<h2>🧬 DNA</h2>

<p>

DNA (Deoxyribonucleic Acid) stores genetic information required for growth,

development, reproduction and functioning of living organisms.

</p>

<br>

<b>Key Features</b>

<ul>

<li>✔ Double Helix Structure</li>

<li>✔ Contains A, T, G and C bases</li>

<li>✔ Present inside nucleus</li>

<li>✔ Controls protein synthesis</li>

</ul>

`,

crispr: `

<h2>🧪 CRISPR Technology</h2>

<p>

CRISPR-Cas9 is a revolutionary genome editing tool that allows scientists

to modify DNA accurately.

</p>

<br>

<b>Applications</b>

<ul>

<li>✔ Gene Therapy</li>

<li>✔ Agriculture</li>

<li>✔ Cancer Research</li>

<li>✔ Rare Genetic Disease Treatment</li>

</ul>

`,

fermentation: `

<h2>🍶 Fermentation</h2>

<p>

Fermentation is a biological process where microorganisms convert sugars into

alcohol, acids or gases.

</p>

<br>

<b>Examples</b>

<ul>

<li>✔ Yogurt</li>

<li>✔ Cheese</li>

<li>✔ Bread</li>

<li>✔ Vinegar</li>

<li>✔ Beer Production</li>

</ul>

`,

microbiology: `

<h2>🦠 Microbiology</h2>

<p>

Microbiology studies microorganisms including bacteria, fungi, viruses,

protozoa and algae.

</p>

<br>

<b>Importance</b>

<ul>

<li>✔ Medicine</li>

<li>✔ Food Industry</li>

<li>✔ Biotechnology</li>

<li>✔ Environmental Protection</li>

</ul>

`,

food: `

<h2>🌱 Food Biotechnology</h2>

<p>

Food Biotechnology applies biological systems to improve food quality,

nutrition, safety and sustainability.

</p>

<br>

<b>Applications</b>

<ul>

<li>✔ Functional Foods</li>

<li>✔ Probiotics</li>

<li>✔ Food Preservation</li>

<li>✔ Smart Packaging</li>

<li>✔ Sustainable Food Production</li>

</ul>

`

};

// -------------------------------
// Typing Animation
// -------------------------------

function typeWriter(text) {

const output = document.getElementById("answer");

output.innerHTML = "";

let i = 0;

const speed = 12;

const timer = setInterval(() => {

output.innerHTML = text.substring(0, i);

i++;

if (i > text.length) {

clearInterval(timer);

}

}, speed);

}

// -------------------------------
// AI Response
// -------------------------------

function generateAnswer() {

const question = document
.getElementById("question")
.value
.toLowerCase()
.trim();

if(question===""){

typeWriter("❗ Please enter a biotechnology topic.");

return;

}

if(question.includes("pcr")){

typeWriter(knowledge.pcr);

return;

}

if(question.includes("dna")){

typeWriter(knowledge.dna);

return;

}

if(question.includes("crispr")){

typeWriter(knowledge.crispr);

return;

}

if(question.includes("fermentation")){

typeWriter(knowledge.fermentation);

return;

}

if(question.includes("microbiology")){

typeWriter(knowledge.microbiology);

return;

}

if(question.includes("food")){

typeWriter(knowledge.food);

return;

}

typeWriter(`

<h2>🤖 BioGenie AI</h2>

<p>

I currently contain educational knowledge on:

</p>

<br>

<ul>

<li>🧬 DNA</li>

<li>🧬 PCR</li>

<li>🦠 Microbiology</li>

<li>🧪 CRISPR</li>

<li>🍶 Fermentation</li>

<li>🌱 Food Biotechnology</li>

</ul>

<br>

<p>

Future versions will include hundreds of biotechnology concepts,

interactive quizzes, AI explanations and research support.

</p>

`);

}

// -------------------------------
// Topic Chips
// -------------------------------

function quickAsk(topic){

document.getElementById("question").value = topic;

generateAnswer();

}

// -------------------------------
// Enter Key
// -------------------------------

document
.getElementById("question")
.addEventListener("keypress",function(event){

if(event.key==="Enter"){

generateAnswer();

}

});

// -------------------------------
// Welcome Message
// -------------------------------

setTimeout(function(){

typeWriter(`

<h2>👋 Welcome to BioGenie AI™</h2>

<p>

Hello! I am your Biotechnology Learning Assistant.

Ask me about DNA, PCR, CRISPR, Fermentation,

Microbiology or Food Biotechnology using the search box above.

</p>

`);

},700);