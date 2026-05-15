let study=[];
let inputstudy=document.getElementById("inputStudy");
let assignment=document.getElementById("assignment");
let link=document.getElementById("link");
let studyNotes=document.getElementById("notes");
let submitBtn=document.getElementById("store");
let displayStudy=document.getElementById("displayStudy");
function saveStudy(){
    localStorage.setItem("myStudy",JSON.stringify(study));
}
function loadStudy(){
    let saved=localStorage.getItem("myStudy")
    if(saved!==null){
study=JSON.parse(saved);
updateStudy();
    }
}
function updateStudy(){
    let learn="";
    for(let i=0; i<study.length;i++){
        learn+=`
        <input type="checkBox" class="checkNow" data-index="${i}" ${study[i].completed?'checked':''}>
         <span ${study[i].completed ? '"' : ''}>
                    ${study[i].subject} | ${study[i].assignment} | ${study[i].link} | ${study[i].notes}
                    </span>
                    <button class="delete" data-index="${i}">delete</button>
            </div>
        `;
    }
    displayStudy.innerHTML=learn;
}
function addNotes(){
    let myStudy=inputstudy.value.trim();
    let assignmentNotes=assignment.value.trim();
    let hostLinks=link.value.trim();
    let notes=studyNotes.value.trim();
    if (myStudy === "") {
        alert("Please enter a subject.");
        return;
    }
study.push({subject:myStudy,assignment:assignmentNotes,link:hostLinks,notes:notes,completed:false});
saveStudy();
updateStudy();
inputstudy.value="";
assignment.value="";
link.value="";
studyNotes.value="";
}
function deleteNotes(index){
    study.splice(index,1);
    saveStudy();
    updateStudy();
}
submitBtn.addEventListener('click',addNotes);
displayStudy.addEventListener('click',function(e){
    if(e.target.classList.contains("checkNow")){
        let checkAtrr=e.target.getAttribute('data-index');
        let idx=parseInt(checkAtrr);
        study[idx].completed=!study[idx].completed;
    saveStudy();
    updateStudy();
    }
        else if(e.target.classList.contains("delete")){
       let idx=parseInt(e.target.getAttribute("data-index"))
       deleteNotes(idx);
        
        }
});
loadStudy();
const audio = document.getElementById('bgMusic');
const playPauseBtn = document.getElementById('playPauseBtn');
const volumeSlider = document.getElementById('volumeSlider');
const volumeValue = document.getElementById('volumeValue');
audio.volume = 0.5;
playPauseBtn.addEventListener('click', () => {
    if (audio.paused) {
        audio.play().catch(e => console.log("Autoplay blocked? User must interact first.", e));
        playPauseBtn.textContent = '⏸️ Pause';
    } else {
        audio.pause();
        playPauseBtn.textContent = '▶️ Play';
    }
});

// Volume control
volumeSlider.addEventListener('input', (e) => {
    const vol = e.target.value;
    audio.volume = vol;
    volumeValue.textContent = Math.round(vol * 100) + '%';
});
