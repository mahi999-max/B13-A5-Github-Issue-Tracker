const cardContainer = document.getElementById('cardContainer')
const searchInput=document.getElementById('searchInput')
let alldata=[]

async function loadcardContainer() {
    const res = await fetch('https://phi-lab-server.vercel.app/api/v1/lab/issues')
    const data = await res.json()
    allcontainer(data)
}
function allcontainer(element) {
    
     alldata = element.data
    displayCards(alldata)
}

 function getPriorityColor(priority) {
        if (priority === 'high') {
            return 'bg-[#FEECEC] text-[#EF4444]'
        }
        else if (priority === 'medium') {
            return 'bg-yellow-100 text-[#F59E0B]'
        }
        else{
            return 'bg-gray-200 text-[#9CA3AF]'
        }

    }
    function image(status){
     if(status==='open'){
        return '<img src="./assets/Open-Status.png" alt=""></img>'
     }
     else{
        return '<img src="./assets/Closed- Status .png" alt="">'
     }
    }

    function border(status){
          if(status==='open'){
            return 'border-green-700'
          }
          else{
            return 'border-blue-700'
          }
    }

function displayCards(alldata){
    cardContainer.innerHTML=""
    alldata.forEach(data => {
        const singleCard = document.createElement('div')
        singleCard.innerHTML = `<div id="card" onclick="OpenModal(${data.id})">
            <div class="bg-white p-5 space-y-2.5 rounded-[4px] border-t-5  ${border(data.status)} shadow-xl">
                <div class="flex justify-between text-red-700">
                    <div class="">${image(data.status)}</div>
                    <div class=" w-[30%] rounded-lg text-center ${getPriorityColor(data.priority)}">${data.priority}</div>
                </div>
                <div>
                    <h1 class="font-semibold">${data.title}</h1>
                </div>
                <div class="text-[#64748B] line-clamp-2">${data.description}</div>
                <div class="flex text-red-700 justify-start gap-4">
                    <div class="bg-red-300 w-[30%] rounded-2xl text-center ">Bug</div>
                    <div class="bg-[#FDE68A] w-[60%] rounded-2xl text-center">Help Wanted</div>
                </div>
                <div class="flex w-full flex-col">
                    <div class="divider"></div>
                </div>
                <div class="text-[#64748B]">
                    <p>#1 by john_doe</p>
                    <p>1/15/2024</p>
                </div>
            </div>
        </div> `
        cardContainer.appendChild(singleCard)
    });
}
 const modal=document.getElementById('my_modal_1')
 const boxCard=document.getElementById('box-card')
function OpenModal(id){
modal.showModal()
const clickedData=alldata.find(item=>item.id===id)
showBox(clickedData)
}

function showBox(data){
  boxCard.innerHTML=`<div id="card">
            <div class="bg-white p-5 space-y-2.5 rounded-[4px] border-t-5  ${border(data.status)} shadow-xl">
                <div class="flex justify-between text-red-700">
                    <div class="">${image(data.status)}</div>
                    <div class=" w-[30%] rounded-lg text-center ${getPriorityColor(data.priority)}">${data.priority}</div>
                </div>
                <div>
                    <h1 class="font-semibold">${data.title}</h1>
                </div>
                <div class="text-[#64748B] line-clamp-2">${data.description}</div>
                <div class="flex text-red-700 justify-start gap-4">
                    <div class="bg-red-300 w-[30%] rounded-2xl text-center ">Bug</div>
                    <div class="bg-[#FDE68A] w-[60%] rounded-2xl text-center">Help Wanted</div>
                </div>
                <div class="flex w-full flex-col">
                    <div class="divider"></div>
                </div>
                <div class="text-[#64748B]">
                    <p>#1 by john_doe</p>
                    <p>1/15/2024</p>
                </div>
            </div>
        </div> `
} 

function ShowAll(){
     displayCards(alldata)
}
function ShowOpen(){
    const Open=alldata.filter(item => item.status === "open")
    displayCards(Open)
}
function ShowClose(){
    const Close=alldata.filter(item => item.status === "closed")
    displayCards(Close)
    
}
searchInput.addEventListener('input',() => {
const query=searchInput.value.toLowerCase()
if(query==='') return
const filtered=alldata.filter(item=>item.title.toLowerCase().includes(query))
displayCards(filtered)
})

loadcardContainer()