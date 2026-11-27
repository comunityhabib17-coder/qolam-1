import React, {useEffect, useMemo, useRef, useState} from "react";
import {createRoot} from "react-dom/client";
import {BookOpen, PenTool, Eraser, RotateCcw, Download, Sparkles, GraduationCap, Menu, X, Check, ChevronLeft, ChevronRight, Palette, Target, PencilLine, Home, Trophy, Info} from "lucide-react";
import "./style.css";

const letters = [
 {a:"ا",n:"Alif",sound:"ā",hint:"Tarik garis tegak dari atas ke bawah.",steps:["Mulai dari bagian atas garis.","Tarik satu goresan tegak ke bawah.","Jaga garis tetap lurus dan proporsional."],forms:["ا","ـا","ـا","ا"]},
 {a:"ب",n:"Ba",sound:"b",hint:"Bentuk lengkung seperti mangkuk, lalu beri satu titik di bawah.",forms:["ب","بـ","ـبـ","ـب"]},
 {a:"ت",n:"Ta",sound:"t",hint:"Bentuk seperti Ba, lalu beri dua titik di atas.",forms:["ت","تـ","ـتـ","ـت"]},
 {a:"ث",n:"Tsa",sound:"ts",hint:"Bentuk seperti Ba, lalu beri tiga titik di atas.",forms:["ث","ثـ","ـثـ","ـث"]},
 {a:"ج",n:"Jim",sound:"j",hint:"Buat lengkung terbuka dan satu titik di dalam/bawah.",forms:["ج","جـ","ـجـ","ـج"]},
 {a:"ح",n:"Ha",sound:"ḥ",hint:"Bentuk seperti Jim tanpa titik.",forms:["ح","حـ","ـحـ","ـح"]},
 {a:"خ",n:"Kha",sound:"kh",hint:"Bentuk seperti Jim dengan satu titik di atas.",forms:["خ","خـ","ـخـ","ـخ"]},
 {a:"د",n:"Dal",sound:"d",hint:"Mulai dari kanan atas, lalu lengkung turun. Tidak menyambung ke kiri.",forms:["د","ـد","ـد","د"]},
 {a:"ذ",n:"Dzal",sound:"dz",hint:"Bentuk seperti Dal dengan satu titik di atas.",forms:["ذ","ـذ","ـذ","ذ"]},
 {a:"ر",n:"Ra",sound:"r",hint:"Tarik lengkung turun ke kiri. Tidak menyambung ke kiri.",forms:["ر","ـر","ـر","ر"]},
 {a:"ز",n:"Zai",sound:"z",hint:"Bentuk seperti Ra dengan satu titik di atas.",forms:["ز","ـز","ـز","ز"]},
 {a:"س",n:"Sin",sound:"s",hint:"Buat tiga gerigi kecil dari kanan ke kiri.",forms:["س","سـ","ـسـ","ـس"]},
 {a:"ش",n:"Syin",sound:"sy",hint:"Bentuk seperti Sin dengan tiga titik di atas.",forms:["ش","شـ","ـشـ","ـش"]},
 {a:"ص",n:"Shad",sound:"ṣ",hint:"Buat lengkung lebar dengan bagian kepala yang tegas.",forms:["ص","صـ","ـصـ","ـص"]},
 {a:"ض",n:"Dhad",sound:"ḍ",hint:"Bentuk seperti Shad dengan satu titik di atas.",forms:["ض","ضـ","ـضـ","ـض"]},
 {a:"ط",n:"Tha",sound:"ṭ",hint:"Tarik garis tegak, lalu buat lengkung kecil di bagian bawah.",forms:["ط","طـ","ـطـ","ـط"]},
 {a:"ظ",n:"Zha",sound:"ẓ",hint:"Bentuk seperti Tha dengan satu titik di atas.",forms:["ظ","ظـ","ـظـ","ـظ"]},
 {a:"ع",n:"‘Ain",sound:"‘",hint:"Perhatikan lekukan kepala dan lengkung bagian bawah.",forms:["ع","عـ","ـعـ","ـع"]},
 {a:"غ",n:"Ghain",sound:"gh",hint:"Bentuk seperti ‘Ain dengan satu titik di atas.",forms:["غ","غـ","ـغـ","ـغ"]},
 {a:"ف",n:"Fa",sound:"f",hint:"Buat kepala membulat dan satu titik di atas.",forms:["ف","فـ","ـفـ","ـف"]},
 {a:"ق",n:"Qaf",sound:"q",hint:"Bentuk kepala membulat dengan dua titik di atas.",forms:["ق","قـ","ـقـ","ـق"]},
 {a:"ك",n:"Kaf",sound:"k",hint:"Buat badan memanjang dengan ciri kepala Kaf.",forms:["ك","كـ","ـكـ","ـك"]},
 {a:"ل",n:"Lam",sound:"l",hint:"Tarik garis tinggi lalu lengkungkan ke kiri bawah.",forms:["ل","لـ","ـلـ","ـل"]},
 {a:"م",n:"Mim",sound:"m",hint:"Buat bentuk bulat kecil dan sambungan sesuai posisi.",forms:["م","مـ","ـمـ","ـم"]},
 {a:"ن",n:"Nun",sound:"n",hint:"Bentuk lengkung seperti mangkuk dengan satu titik di atas.",forms:["ن","نـ","ـنـ","ـن"]},
 {a:"ه",n:"Ha",sound:"h",hint:"Perhatikan bentuk kepala dan lingkaran kecil Ha.",forms:["ه","هـ","ـهـ","ـه"]},
 {a:"و",n:"Wau",sound:"w",hint:"Mulai dari atas, buat lengkung bulat ke bawah. Tidak menyambung ke kiri.",forms:["و","ـو","ـو","و"]},
 {a:"ي",n:"Ya",sound:"y",hint:"Buat badan memanjang dan dua titik di bawah.",forms:["ي","يـ","ـيـ","ـي"]},
];
letters.forEach(l => { if (!l.steps) l.steps = [l.hint, "Amati letak titik dan arah sambungan huruf.", "Ulangi perlahan dengan ukuran yang konsisten."]; });
const words = [
 {ar:"بَيْتٌ",latin:"Baytun",id:"Rumah",tip:"Perhatikan sambungan Ba–Ya–Ta Marbuthah."},
 {ar:"كِتَابٌ",latin:"Kitaabun",id:"Buku",tip:"Latih sambungan Kaf, Ta, Alif, dan Ba."},
 {ar:"قَلَمٌ",latin:"Qalamun",id:"Pulpen",tip:"Perhatikan bentuk Qaf dan Lam."},
 {ar:"مَدْرَسَةٌ",latin:"Madrasatun",id:"Sekolah",tip:"Tulis dari kanan ke kiri dan jaga jarak antarkata."},
 {ar:"مُعَلِّمٌ",latin:"Mu'allimun",id:"Guru laki-laki",tip:"Perhatikan tasydid pada Lam."},
 {ar:"أُسْرَةٌ",latin:"Usratun",id:"Keluarga",tip:"Perhatikan Hamzah dan Ta Marbuthah."},
 {ar:"سَلَامٌ",latin:"Salaamun",id:"Salam",tip:"Perhatikan panjang Alif setelah Lam."},
 {ar:"شُكْرًا",latin:"Syukran",id:"Terima kasih",tip:"Perhatikan tiga titik Syin."},
 {ar:"صَبَاحُ الْخَيْرِ",latin:"Shabaahul khair",id:"Selamat pagi",tip:"Latih dua kata dan jarak di antaranya."},
 {ar:"أَنَا طَالِبٌ",latin:"Ana thaalibun",id:"Saya seorang siswa",tip:"Tulis kalimat dari kanan ke kiri."},
];
const styles = [
 {id:"naskh",name:"Naskh",desc:"Jelas dan mudah dibaca",sample:"بِسْمِ اللَّهِ"},
 {id:"ruqah",name:"Ruq'ah",desc:"Ringkas untuk tulisan sehari-hari",sample:"مَرْحَبًا"},
 {id:"diwani",name:"Diwani",desc:"Dekoratif dan melengkung",sample:"السَّلَامُ"},
];
function App(){
 const [tab,setTab]=useState("practice"),[mode,setMode]=useState("letters"),[index,setIndex]=useState(0),[style,setStyle]=useState("naskh"),[showGuide,setShowGuide]=useState(true),[ink,setInk]=useState("#173b35"),[size,setSize]=useState(5),[strokes,setStrokes]=useState(0),[done,setDone]=useState(()=>Number(localStorage.getItem("qalamDone")||0)),[mobile,setMobile]=useState(false),[toast,setToast]=useState("");
 const canvasRef=useRef(null),drawing=useRef(false),last=useRef(null),history=useRef([]);
 const item=mode==="letters"?letters[index%letters.length]:words[index%words.length];
 const notify=(s)=>{setToast(s);window.setTimeout(()=>setToast(""),2300)};
 const guide=mode==="letters"?item.a:item.ar;
 const resetCanvas=()=>{const c=canvasRef.current;if(!c)return;const ctx=c.getContext("2d");ctx.clearRect(0,0,c.width,c.height);setStrokes(0);history.current=[];};
 const saveHistory=()=>{const c=canvasRef.current;if(c)history.current.push(c.getContext("2d").getImageData(0,0,c.width,c.height));if(history.current.length>20)history.current.shift();};
 const undo=()=>{const c=canvasRef.current;if(!c||!history.current.length)return;const ctx=c.getContext("2d");ctx.clearRect(0,0,c.width,c.height);ctx.putImageData(history.current.pop(),0,0);setStrokes(v=>Math.max(0,v-1));};
 const coords=(e)=>{const c=canvasRef.current, r=c.getBoundingClientRect();return {x:(e.clientX-r.left)*c.width/r.width,y:(e.clientY-r.top)*c.height/r.height};};
 const pointerDown=(e)=>{e.preventDefault();const c=canvasRef.current;c.setPointerCapture(e.pointerId);saveHistory();drawing.current=true;last.current=coords(e);setStrokes(v=>v+1);};
 const pointerMove=(e)=>{if(!drawing.current)return;e.preventDefault();const p=coords(e),ctx=canvasRef.current.getContext("2d");
   if(brush==="qalam"){
     const dx=p.x-last.current.x,dy=p.y-last.current.y;
     const angle=Math.atan2(dy,dx)+Math.PI/4;
     ctx.save();ctx.translate(p.x,p.y);ctx.rotate(angle);ctx.fillStyle=ink;ctx.beginPath();ctx.ellipse(0,0,size*1.45,Math.max(1,size*.34),0,0,Math.PI*2);ctx.fill();ctx.restore();
   } else {
     ctx.strokeStyle=ink;ctx.lineWidth=size;ctx.lineCap="round";ctx.lineJoin="round";ctx.beginPath();ctx.moveTo(last.current.x,last.current.y);ctx.lineTo(p.x,p.y);ctx.stroke();
   }
   last.current=p;};
 const pointerUp=()=>{drawing.current=false;last.current=null;};
 const download=()=>{const c=canvasRef.current;if(!c)return;const out=document.createElement("canvas");out.width=c.width;out.height=c.height;const ctx=out.getContext("2d");ctx.fillStyle="#fff";ctx.fillRect(0,0,out.width,out.height);ctx.drawImage(c,0,0);const a=document.createElement("a");a.download=`qalam-latihan-${index+1}.png`;a.href=out.toDataURL("image/png");a.click();notify("Hasil tulisan berhasil disimpan sebagai PNG.");};
 const reviewWriting=()=>{
   const c=canvasRef.current;if(!c){notify("Papan latihan belum siap.");return;}
   const ctx=c.getContext("2d"),data=ctx.getImageData(0,0,c.width,c.height).data;
   let pixels=0,minX=c.width,minY=c.height,maxX=0,maxY=0;
   for(let y=0;y<c.height;y+=3){for(let x=0;x<c.width;x+=3){const i=(y*c.width+x)*4;if(data[i+3]>30){pixels++;minX=Math.min(minX,x);minY=Math.min(minY,y);maxX=Math.max(maxX,x);maxY=Math.max(maxY,y);}}}
   if(pixels<18){notify("Belum ada goresan. Coba tulis mengikuti panduan terlebih dahulu.");return;}
   const width=maxX-minX,height=maxY-minY,ratio=height?width/height:0;
   let msg="Goresan sudah terdeteksi. Bandingkan bentuk tulisanmu dengan contoh di atas.";
   if(pixels<100) msg="Tulisan masih sangat sedikit. Tambahkan goresan sampai bentuk huruf terlihat utuh.";
   else if(width<35||height<35) msg="Area tulisan terlalu kecil. Perbesar tulisan agar bentuk dan titik lebih mudah diperiksa.";
   else if(ratio>4.5) msg="Tulisan tampak melebar. Coba jaga proporsi tinggi dan lebar sesuai contoh.";
   else if(ratio<0.12) msg="Tulisan sangat tegak atau sempit. Perhatikan lengkungan dan bagian badan huruf.";
   else msg="Bentuk tulisan sudah terdeteksi dan ukurannya cukup terlihat. Periksa lagi titik, sambungan, arah, dan proporsi dengan panduan.";
   notify(msg);
 };
 const next=()=>{setIndex(v=>(v+1)%(mode==="letters"?letters.length:words.length));resetCanvas();};
 const previous=()=>{setIndex(v=>(v-1+(mode==="letters"?letters.length:words.length))%(mode==="letters"?letters.length:words.length));resetCanvas();};
 const complete=()=>{const n=done+1;setDone(n);localStorage.setItem("qalamDone",String(n));notify("Latihan ditandai selesai. Terus berlatih!");};
 useEffect(()=>{resetCanvas();},[mode,index]);
 const nav=[["practice","Ruang Menulis",PencilLine],["alphabet","Galeri Hijaiyah",BookOpen],["words","Latihan Kosakata",GraduationCap],["styles","Mengenal Gaya Khat",Palette]];
 return <div className="app">
  <aside className={`sidebar ${mobile?"open":""}`}>
   <div className="brand"><div className="brand-icon">ق</div><div><b>QALAM</b><small>ARABIC WRITING STUDIO</small></div><button className="mobile-x" onClick={()=>setMobile(false)}><X/></button></div>
   <div className="user-card"><div className="user-avatar">✒️</div><div><b>Penulis Cilik</b><small>Calon Khat Master</small></div><Sparkles size={16}/></div>
   <div className="nav-caption">MENU BELAJAR</div>
   {nav.map(([id,label,Icon])=><button key={id} className={`nav-link ${tab===id?"active":""}`} onClick={()=>{setTab(id);setMobile(false);}}><Icon size={18}/>{label}</button>)}
   <div className="side-progress"><div className="progress-head"><span>Latihan selesai</span><b>{done}</b></div><div className="progress-bar"><span style={{width:`${Math.min(100,done*5)}%`}}/></div><small>Setiap goresan membuatmu berkembang.</small></div>
   <div className="side-bottom"><div className="arabic-quote">خَيْرُ الْخَطِّ مَا قُرِئَ</div><p>Tulisan terbaik adalah tulisan yang mudah dibaca.</p><small>QALAM © 2026</small></div>
  </aside>
  {mobile&&<div className="overlay" onClick={()=>setMobile(false)}/>}
  <main className="main">
   <header className="topbar"><button className="hamb" onClick={()=>setMobile(true)}><Menu/></button><div className="crumb">QALAM <span>/</span> <b>{nav.find(x=>x[0]===tab)?.[1]}</b></div><div className="top-right"><span className="streak">✦ {done} latihan</span><div className="top-avatar">✒️</div></div></header>
   <div className="content">
    {tab==="practice"&&<>
      <div className="welcome"><div><div className="eyebrow">بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ · BISMILLAH</div><h1>Asah tulisan Arabmu,<br/><span>goresan demi goresan.</span></h1><p>Ruang latihan Kitabah dan Khat Arab untuk belajar menulis huruf, kata, dan kalimat dengan lebih rapi.</p></div><div className="welcome-art"><div className="ink-splash">ق</div><span>✦</span><i>✒️</i></div></div>
      <div className="mode-row"><div><button className={mode==="letters"?"selected":""} onClick={()=>{setMode("letters");setIndex(0);}}>Latihan Huruf</button><button className={mode==="words"?"selected":""} onClick={()=>{setMode("words");setIndex(0);}}>Latihan Kata & Kalimat</button></div><span className="level-pill">LEVEL 01 · PEMULA</span></div>
      <div className="workspace">
       <section className="lesson-card"><div className="lesson-head"><div><span className="small-label">{mode==="letters"?"HIJAIYAH PRACTICE":"WORD & SENTENCE PRACTICE"}</span><h2>{mode==="letters"?`Huruf ${item.n}`:item.id}</h2></div><span className="counter">{index+1} / {mode==="letters"?letters.length:words.length}</span></div>
        <div className="target-area"><div className="target-label">CONTOH TULISAN</div><div className="target-ar" dir="rtl">{guide}</div><div className="target-latin">{mode==="letters"?`${item.n} · Bunyi: ${item.sound}`:`${item.latin} · ${item.id}`}</div></div>
        <div className="hint"><Info size={16}/><span>{mode==="letters"?item.hint:item.tip}</span></div>
        <div className="writing-guide"><button onClick={()=>setShowSteps(v=>!v)}><Target size={15}/> Panduan menulis yang benar <span>{showSteps?"−":"+"}</span></button>{showSteps&&<ol>{(mode==="letters"?item.steps:["Mulai menulis dari kanan ke kiri.","Perhatikan urutan huruf dan bentuk sambungnya.","Jaga ukuran huruf, jarak, harakat, dan titik agar jelas."]).map((step,i)=><li key={i}>{step}</li>)}</ol>}</div>
        {mode==="letters"&&<div className="forms"><b>Bentuk huruf dalam sambungan</b><div className="form-grid">{["Awal","Tengah","Akhir","Tunggal"].map((label,i)=><div className="form-box" key={label}><span>{label}</span><b dir="rtl">{item.forms[i]}</b></div>)}</div></div>}
        <div className="lesson-controls"><button className="outline-btn" onClick={previous}><ChevronLeft size={16}/> Sebelumnya</button><button className="solid-btn" onClick={next}>Berikutnya <ChevronRight size={16}/></button></div>
       </section>
       <section className="write-card"><div className="write-head"><div><span className="small-label">YOUR WRITING CANVAS</span><h2><PenTool size={18}/> Papan Latihan</h2></div><button className="text-btn" onClick={()=>setShowGuide(v=>!v)}>{showGuide?"Sembunyikan":"Tampilkan"} panduan</button></div>
        <div className={`paper ${showGuide?"with-guide":""}`}><div className="paper-corner">QALAM PRACTICE</div>{showGuide&&<div className="trace-guide" dir="rtl">{guide}</div>}<canvas ref={canvasRef} width={900} height={520} onPointerDown={pointerDown} onPointerMove={pointerMove} onPointerUp={pointerUp} onPointerCancel={pointerUp} onPointerLeave={pointerUp}/><div className="paper-lines"/></div>
        <div className="tool-row"><div className="tool-group"><label>Warna tinta</label><div className="swatches">{["#173b35","#202b4b","#a94442","#315caa"].map(c=><button key={c} aria-label={`Warna ${c}`} className={ink===c?"chosen":""} style={{background:c}} onClick={()=>setInk(c)}/>)}</div></div><div className="tool-group size-tool"><label>Ukuran pena <b>{size}px</b></label><input type="range" min="2" max="14" value={size} onChange={e=>setSize(Number(e.target.value))}/></div></div>
        <div className="brush-row"><span>Jenis pena</span><button className={brush==="qalam"?"on":""} onClick={()=>setBrush("qalam")}>✒️ Qalam (mata pena miring)</button><button className={brush==="round"?"on":""} onClick={()=>setBrush("round")}>● Pena bulat</button></div>
        <div className="canvas-actions"><button className="outline-btn" onClick={undo}><RotateCcw size={15}/> Urungkan</button><button className="outline-btn" onClick={resetCanvas}><Eraser size={15}/> Hapus</button><button className="outline-btn" onClick={download}><Download size={15}/> Simpan PNG</button><button className="outline-btn" onClick={reviewWriting}><Target size={15}/> Koreksi</button><button className="solid-btn" onClick={complete}><Check size={15}/> Selesai latihan</button></div>
       </section>
      </div>
      <div className="practice-note"><Sparkles size={18}/><div><b>Tips menulis Arab</b><p>Mulailah dari kanan ke kiri. Perhatikan posisi titik, proporsi huruf, jarak, dan sambungan. Mode Qalam memberi goresan mata pena miring agar hasil lebih menyerupai pena kaligrafi. Tombol Koreksi memberi pemeriksaan dasar ukuran dan keterlihatan goresan, bukan penilaian kaligrafi ahli.</p></div></div>
    </>}
    {tab==="alphabet"&&<><PageHeading eyebrow="HIJAIYAH LIBRARY" title="Galeri 28 Huruf Hijaiyah" desc="Pilih huruf untuk melihat nama, bunyi, panduan bentuk, dan posisi sambungannya."/><div className="alphabet-grid">{letters.map((l,i)=><button key={l.a} className="alphabet-tile" onClick={()=>{setIndex(i);setMode("letters");setTab("practice");}}><b>{l.a}</b><span>{l.n}</span><small>{l.sound}</small></button>)}</div></>}
    {tab==="words"&&<><PageHeading eyebrow="VOCABULARY WRITING" title="Latihan Kosakata & Kalimat" desc="Salin kosakata dan ungkapan sederhana. Pilih kartu untuk membukanya di papan tulis."/><div className="word-grid">{words.map((w,i)=><button className="word-card" key={w.ar} onClick={()=>{setIndex(i);setMode("words");setTab("practice");}}><span className="word-number">LATIHAN {String(i+1).padStart(2,"0")}</span><b dir="rtl">{w.ar}</b><strong>{w.id}</strong><small>{w.latin}</small><span className="word-action">Latih tulisan <ChevronRight size={15}/></span></button>)}</div></>}
    {tab==="styles"&&<><PageHeading eyebrow="CALLIGRAPHY INTRODUCTION" title="Mengenal Gaya Khat" desc="Kenali beberapa gaya tulisan Arab. Gunakan sebagai inspirasi, lalu berlatihlah meniru contoh dengan teliti."/><div className="style-grid">{styles.map(s=><div className="style-card" key={s.id}><div className={`style-sample ${s.id}`} dir="rtl">{s.sample}</div><h2>{s.name}</h2><p>{s.desc}</p><span className="style-tag">Pengenalan gaya</span></div>)}</div><div className="note-box"><Info/><div><b>Catatan penting</b><p>Perbedaan gaya khat tidak hanya terletak pada font. Khat yang baik juga memperhatikan proporsi, arah goresan, bentuk huruf, dan kaidah penulisan. Halaman ini merupakan pengenalan visual dasar.</p></div></div><button className="solid-btn start-style" onClick={()=>setTab("practice")}>Mulai berlatih <ChevronRight size={16}/></button></>}
   </div>
   <footer><span>QALAM · ARABIC WRITING STUDIO</span><span>اُكْتُبْ بِجَمَالٍ · Menulislah dengan indah</span></footer>
  </main>
  {toast&&<div className="toast"><Check size={16}/>{toast}</div>}
 </div>
}
function PageHeading({eyebrow,title,desc}){return <div className="page-heading"><span>{eyebrow}</span><h1>{title}</h1><p>{desc}</p></div>}
createRoot(document.getElementById("root")).render(<App/>);
