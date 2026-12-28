
const $=s=>document.querySelector(s)||document.createElement('div');
const P=[
["Smart shuttle launcher","Robotics","Final year, Feb 2026 to now","A badminton training partner that tracks and analyses.","A Raspberry Pi 5, IMX477 camera and YOLO track the player and shuttle. Motors adjust speed and angle, and match statistics reveal weak areas of the court."],
["Autonomous logistics robot","Robotics","NERC 2026","A mobile robot for an automated warehouse challenge.","Co-engineered in SolidWorks, with line tracking and ultrasonic, TCRT5000, encoder and TCS3200 sensing for navigation and color-based sorting."],
["STEM robotic dog","Robotics","2025 to 2026","A four-legged robot that walks, sits and dances.","Built on ESP32 and servo motors, using a trot gait to walk."],
["Line-following robot","Robotics","2025","Custom PID control for 5 to 39 mm paths.","Includes Simulink hardware-in-the-loop tuning, a dashboard, and battery and status logging to SD card and mobile app."],
["Smart medicine organizer","IoT","2025 to 2026","Helps older people take medicine on time.","Patients and guardians can monitor and manage medicine inventory."],
["Vehicle authorization gate","IoT","2025","A gate that reads number plates.","An ESP32 camera scans the plate and pneumatic controls open the gate for authorized vehicles."],
["3D object scanner","IoT","Research","Turns solid objects into CAD models.","A tri-axis time-of-flight scanner using VL53L1X and ESP32, with STL export."],
["FPGA water tank","Electronics","2024 to 2025","Automatic filling with error detection.","When the level is low, it checks that water can be drawn before running the motor."],
["Solar micro-inverter","Electronics","2024 to 2025","Getting more from solar panels.","A design using MPPT and PWM methods to improve efficiency."]];
function show(f){$('#cards').replaceChildren(...P.filter(p=>f=="All"||p[1]==f).map(p=>{const b=document.createElement('button');b.className='card';b.innerHTML=`<span>${p[2]}</span><h3>${p[0]}</h3><span>${p[3]}</span>`;b.onclick=()=>{$('#box h3').textContent=p[0];$('#box p').textContent=p[4];$('#box').showModal()};return b}));
document.querySelectorAll('.chip').forEach(c=>c.setAttribute('aria-pressed',c.textContent==f))}
["All","Robotics","IoT","Electronics"].forEach(f=>{const c=document.createElement('button');c.className='chip';c.textContent=f;c.onclick=()=>show(f);$('#chips').append(c)});show("All");
const list=(id,a)=>$(id).innerHTML=a.map(r=>`<details><summary>${r[0]}<span>${r[1]}</span></summary><ul>${r[2].split('|').map(x=>`<li>${x}</li>`).join('')}</ul></details>`).join('');
list('#papers',[
["Smart modular medication organizer","Published in Smart Health","Up to ten detachable compartments with app updates|92.8% inventory accuracy in prototype tests|1.4 Wh daily power use"],
["Low-cost sensor-based quadruped robot","Accepted and presented at IEEE INMIC 2026","8 degrees of freedom with web control and obstacle detection|92% locomotion success over 25 indoor trials|0.2 m/s average speed, 45 minute runtime"],
["Low-cost tri-axis ToF 3D scanning","Under review at Next Research","1.25 mm mean absolute error|Over 97.6% volumetric accuracy on simple convex shapes"],
["Smart badminton shuttle launcher","Final year study, in progress","Real-time player and shuttle tracking|Performance analytics from missed shots"]]);
list('#jobs',[
["CEO and marketing director, Demetronics","Sep 2025 to now (marketing director from Sep 2024)","Run business operations, campaigns and client reporting|Align R&amp;D with commercial goals"],
["Director of marketing and collaborations, Print Theory","Sep 2023 to now","Run electronics design workshops and training|Promote EDA tools and manage student engagement"],
["Embedded engineering intern, Embotics","Jun to Sep 2025","Designed PCBs for an industrial PET recycling machine|Synchronized the conveyor with the main board|Contributed to vision-based bottle detection"],
["BE Mechatronics Engineering, Air University","Sep 2023 to now","Islamabad"],
["FSc Pre-Engineering, GC University Lahore","2021 to 2023","Lahore"]]);
list('#roles',[
["Campus director, Hult Prize","2026","12+ events and 60+ startup teams|Program nominated for a world best program award"],
["Millennium Fellow","2025 to 2026","UN Academic Impact and MCN program|Led Seekhnay Do, early education for 30 children"],
["Campus ambassador, Rizq","2025 to 2026","Secured an MoU and founded the university’s first Rizq society|10+ service events and PKR 73,000 raised|Launched an internship program"],
["Outreach lead, Society Circle","2025 to 2026","Built a national database of student societies|Negotiated partnerships"],
["Vice president, Mashal (HRC Pakistan)","2025 to 2026","Led literary publishing, sessions and workshops"],
["Campus ambassador, Global Undergraduate Awards","2026","Outreach and submission guidance"],
["Society management","Air University Literary and Astronomical Societies","Event operations, logistics and budgets|Mentored the Air MUN 2025 organizing team"],
["Campus director and trainer, EasyEDA Pro","2023 to 2024","PCB design workshops and training"],
["Earlier roles","2021 to 2025","Content admin, MTS and BME Alumni Forum|Vice president, hostel sports committee|Graphic designer, GCU Computer Science Society"]]);
list('#more',[
["Awards","Business, sport and campus life","Winner: Zindigi Prize campus round, HITEC Business Idea Summit, RWU Idea Fest|Winner: volleyball and football tournaments|Cricket runner-up and best bowler"],
["Volunteering","Community organizations","Rizq|Blood Donor Society|Palestine International Forum|Kaar-e-Kamal Welfare Foundation|Insia Welfare Foundation|Naval Anchorage Islamabad"],
["Certifications","Canva, UNESCO and LinkedIn","Canva Essentials, Teacher Essentials, AI and classroom courses|2025 Glacier Preservation, UNESCO|Create a Profile and Network, LinkedIn"],
["Interests","Away from the bench","Islamic banking and CSR|Running, hiking and touring|Reading"]]);
$('#tags').innerHTML="Embedded systems,IoT,PCB design,FPGA,C++,Python,Flutter,MATLAB,SolidWorks,AutoCAD,Altium,EasyEDA,Proteus,COMSOL,Automation Studio,Arduino IDE,Cura,Project management".split(',').map(t=>`<b>${t}</b>`).join('');
/* circuit traces that light up near the pointer */
if(document.querySelector('canvas')){const c=$('canvas'),g=c.getContext('2d');let T=[],m=[-999,-999];
function draw(){g.clearRect(0,0,c.width,c.height);T.forEach(([x,y,d])=>{const near=Math.hypot(x-m[0],y-m[1])<170;g.strokeStyle=g.fillStyle=near?'#6dffc0':'#17503b';g.lineWidth=2;g.beginPath();g.moveTo(x,y);g.lineTo(x+30,y);g.lineTo(x+55,y+25*d);g.stroke();g.beginPath();g.arc(x+55,y+25*d,near?5:3,0,7);g.fill()})}
function size(){c.width=c.offsetWidth;c.height=c.offsetHeight;T=[];for(let x=10;x<c.width;x+=75)for(let y=30;y<c.height;y+=55)if(Math.random()<.6)T.push([x,y,Math.random()<.5?1:-1]);draw()}
$('#hero').onpointermove=e=>{const r=c.getBoundingClientRect();m=[e.clientX-r.left,e.clientY-r.top];draw()};
addEventListener('resize',size);size();}
if(!matchMedia('(prefers-reduced-motion: reduce)').matches){const o=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;o.unobserve(e.target);const n=+e.target.dataset.n;let i=0;const t=setInterval(()=>{i++;e.target.textContent=Math.round(n*i/30)+(e.target.dataset.s||'');if(i==30)clearInterval(t)},30)}));document.querySelectorAll('[data-n]').forEach(e=>o.observe(e))}
