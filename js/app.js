
let businesses=[];

fetch('data/businesses.json')
.then(r=>r.json())
.then(data=>{
    businesses=data;
    render(data);
});

function render(data){
    const grid=document.getElementById('businessGrid');
    const count=document.getElementById('count');
    count.textContent=`${data.length} Businesses Found`;

    grid.innerHTML=data.map(b=>`
    <div class="card">
        <h3>${b.name}</h3>
        <div class="label">Building Area</div>
        <div class="area">${b.area ?? 'N/A'} m²</div>
        <p>Potential opportunity for security, cleaning and facilities management providers.</p>
    </div>
    `).join('');
}

document.getElementById('filterBtn').addEventListener('click',()=>{
    const term=document.getElementById('search').value.toLowerCase();
    const min=parseFloat(document.getElementById('minArea').value)||0;

    const filtered=businesses.filter(b=>{
        return b.name.toLowerCase().includes(term)
            && ((b.area||0)>=min);
    });

    render(filtered);
});
